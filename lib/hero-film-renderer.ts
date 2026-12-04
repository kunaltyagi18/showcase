import { filmImageCrop, filmImageSource, filmSceneAspect, filmScenes } from "./hero-film-scenes";

const vertexSource = `#version 300 es
out vec2 screenUv;

void main() {
  vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  screenUv = vec2(corner.x, 1.0 - corner.y);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}
`;

const fragmentSource = `#version 300 es
precision highp float;

in vec2 screenUv;
out vec4 color;
uniform sampler2D scene0;
uniform sampler2D scene1;
uniform sampler2D scene2;
uniform sampler2D scene3;
uniform vec4 camera;
uniform vec4 portals[3];
uniform vec3 visibility;
uniform float imageCrop;

vec2 intoPortal(vec2 point, vec4 portal) {
  return (point - portal.xy) / portal.z + 0.5;
}

vec3 sampleScene(sampler2D scene, vec2 point, float softEdge) {
  vec2 sourceUv = 0.5 + (point - 0.5) * imageCrop;
  return texture(scene, sourceUv, softEdge).rgb;
}

vec3 compositePortal(vec3 surrounding, sampler2D scene, vec2 point, float radius, float shown) {
  // The opaque contour encloses the full next camera frame, even around the sculpture opening.
  vec2 edge = abs(point - 0.5) - (0.507 - radius * 0.707107);
  float distance = length(max(edge, 0.0)) + min(max(edge.x, edge.y), 0.0) - radius;
  float coverage = (1.0 - smoothstep(0.0, 0.21, distance)) * shown;
  if (coverage <= 0.0) return surrounding;

  vec3 inner = sampleScene(scene, point, (1.0 - coverage) * 2.7);
  // Blend in approximate linear light to avoid a dark halo at the join.
  return sqrt(mix(surrounding * surrounding, inner * inner, coverage));
}

void main() {
  vec2 first = camera.xy + (screenUv - 0.5) * camera.zw;
  vec2 second = intoPortal(first, portals[0]);
  vec2 third = intoPortal(second, portals[1]);
  vec2 fourth = intoPortal(third, portals[2]);

  vec3 composed = sampleScene(scene0, first, 0.0);
  composed = compositePortal(composed, scene1, second, portals[0].w, visibility.x);
  composed = compositePortal(composed, scene2, third, portals[1].w, visibility.y);
  composed = compositePortal(composed, scene3, fourth, portals[2].w, visibility.z);
  color = vec4(composed, 1.0);
}
`;

const stages = filmScenes.map(({ center, width, radius }) => ({
  x: .5 + (center[0] - .5) / filmImageCrop,
  y: .5 + (center[1] - .5) / filmImageCrop,
  scale: width / filmImageCrop,
  radius,
  distance: -Math.log(width / filmImageCrop),
}));
const stageStarts = stages.reduce((starts, stage) => {
  starts.push(starts[starts.length - 1] + stage.distance);
  return starts;
}, [0]);
// Give the last room some camera travel before releasing the hero to the next section.
const finalDistance = stageStarts[stages.length - 1] - Math.log(.74);
const scrollDampingMs = 82;
const settleThreshold = .00015;

export type HeroFilmRenderer = {
  seek: (progress: number, immediate?: boolean) => void;
  pause: () => void;
  dispose: () => void;
};

function createProgram(gl: WebGL2RenderingContext) {
  function compile(type: number, source: string) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("Could not create a Film shader");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
    const message = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(message || "Could not compile a Film shader");
  }

  const vertex = compile(gl.VERTEX_SHADER, vertexSource);
  let fragment: WebGLShader | undefined;
  const program = gl.createProgram();
  try {
    if (!program) throw new Error("Could not create the Film program");
    fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program) || "Could not link the Film program");
    }
    return program;
  } catch (error) {
    gl.deleteProgram(program);
    throw error;
  } finally {
    gl.deleteShader(vertex);
    if (fragment) gl.deleteShader(fragment);
  }
}

function loadImage(url: string, signal: AbortSignal): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const abort = () => {
      image.onload = null;
      image.onerror = null;
      image.removeAttribute("src");
      reject(signal.reason);
    };
    signal.addEventListener("abort", abort, { once: true });
    image.onload = () => {
      signal.removeEventListener("abort", abort);
      resolve(image);
    };
    image.onerror = () => {
      signal.removeEventListener("abort", abort);
      reject(new Error(`Could not load Film image ${url}`));
    };
    image.src = url;
  });
}

function smoothstep(from: number, to: number, value: number) {
  const progress = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return progress * progress * (3 - 2 * progress);
}

export async function createHeroFilm(canvas: HTMLCanvasElement, signal: AbortSignal): Promise<HeroFilmRenderer> {
  signal.throwIfAborted();
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
  });
  if (!gl) throw new Error("WebGL 2 is unavailable");

  const compact = Math.max(canvas.clientWidth, canvas.clientHeight * filmSceneAspect) <= 1120 ||
    window.matchMedia("(max-width: 640px)").matches;
  const images = await Promise.all(filmScenes.map(({ name }) => loadImage(filmImageSource(name, compact), signal)));
  signal.throwIfAborted();

  const program = createProgram(gl);
  const textures: WebGLTexture[] = [];
  let frame = 0;
  let previousTime = 0;
  let scene = -1;
  let progress = 0;
  let target = 0;
  let fieldWidth = 1;
  let fieldHeight = 1;
  const portalData = new Float32Array(12);
  const camera = gl.getUniformLocation(program, "camera");
  const portals = gl.getUniformLocation(program, "portals[0]");
  const visibility = gl.getUniformLocation(program, "visibility");

  function pause() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function dispose() {
    pause();
    resizeObserver.disconnect();
    textures.forEach(texture => gl!.deleteTexture(texture));
    gl!.deleteProgram(program);
  }

  function bindScenes() {
    const context = gl!;
    canvas.dataset.scene = filmScenes[scene].name;
    for (let layer = 0; layer < 4; layer++) {
      const index = (scene + layer) % stages.length;
      context.activeTexture(context.TEXTURE0 + layer);
      context.bindTexture(context.TEXTURE_2D, textures[index]);
      if (layer < 3) {
        const stage = stages[index];
        portalData.set([stage.x, stage.y, stage.scale, stage.radius], layer * 4);
      }
    }
    context.uniform4fv(portals, portalData);
  }

  function draw() {
    const distance = progress * finalDistance;
    let index = stages.length - 1;
    while (distance < stageStarts[index]) index--;
    if (scene !== index) {
      scene = index;
      bindScenes();
    }

    const stage = stages[scene];
    const depth = distance - stageStarts[scene];
    const width = Math.exp(-depth);
    const pan = smoothstep(0, stage.distance, depth);
    const x = .5 + (stage.x - .5) * pan;
    const y = .5 + (stage.y - .5) * pan;
    const nearScale = stage.scale;
    const midScale = nearScale * stages[(scene + 1) % stages.length].scale;
    const farScale = midScale * stages[(scene + 2) % stages.length].scale;

    gl!.uniform4f(camera, x, y, width * fieldWidth, width * fieldHeight);
    // Do not introduce a newly recycled layer until it can actually be seen.
    gl!.uniform3f(visibility, ...([nearScale, midScale, farScale].map(scale => smoothstep(.016, .033, scale / width)) as [number, number, number]));
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
  }

  function resize() {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;

    const density = Math.min(window.devicePixelRatio, 1.5, Math.sqrt(2_100_000 / (clientWidth * clientHeight)));
    canvas.width = Math.round(clientWidth * density);
    canvas.height = Math.round(clientHeight * density);
    const aspect = clientWidth / clientHeight;
    fieldWidth = Math.min(1, aspect / filmSceneAspect);
    fieldHeight = Math.min(1, filmSceneAspect / aspect);
    gl!.viewport(0, 0, canvas.width, canvas.height);
    draw();
  }

  function tick(time: number) {
    const elapsed = Math.max(0, Math.min(time - previousTime, 64));
    previousTime = time;
    progress += (target - progress) * (1 - Math.exp(-elapsed / scrollDampingMs));
    const settled = Math.abs(target - progress) < settleThreshold;
    if (settled) progress = target;
    draw();
    frame = settled ? 0 : requestAnimationFrame(tick);
  }

  function seek(value: number, immediate = false) {
    target = Math.min(1, Math.max(0, value));
    if (immediate) {
      pause();
      if (progress === target) return;
      progress = target;
      draw();
    } else if (!frame && progress !== target) {
      previousTime = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  const resizeObserver = new ResizeObserver(resize);
  try {
    gl.useProgram(program);
    images.forEach((image, index) => {
      const texture = gl.createTexture();
      if (!texture) throw new Error("Could not create a Film texture");
      textures.push(texture);
      gl.activeTexture(gl.TEXTURE0 + index);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.generateMipmap(gl.TEXTURE_2D);
    });
    for (let i = 0; i < 4; i++) gl.uniform1i(gl.getUniformLocation(program, `scene${i}`), i);
    gl.uniform1f(gl.getUniformLocation(program, "imageCrop"), filmImageCrop);
    if (gl.getError() !== gl.NO_ERROR) throw new Error("Could not upload the Film textures");

    resize();
    resizeObserver.observe(canvas);
  } catch (error) {
    dispose();
    throw error;
  }

  return { seek, pause, dispose };
}
