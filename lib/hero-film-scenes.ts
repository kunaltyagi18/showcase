export const filmSceneAspect = 1672 / 941;

// The artwork extends beyond the camera frame so the portal edges can be blended.
export const filmImageCrop = .84;

export const filmScenes = [
  { name: "entrance", center: [.500, .534], width: .196, radius: .07 },
  { name: "hotel-lobby", center: [.500, .511], width: .167, radius: .06 },
  { name: "art-gallery", center: [.503, .486], width: .125, radius: .09 },
  { name: "sculpture-exhibition", center: [.518, .507], width: .124, radius: .34 },
  { name: "luxury-interior", center: [.507, .378], width: .148, radius: .10 },
] as const;

export function filmImageSource(name: (typeof filmScenes)[number]["name"], compact = false) {
  return `/hero/film/${name}${compact ? "-960" : ""}.webp`;
}
