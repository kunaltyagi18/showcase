import type { Target } from "framer-motion";

export const entranceMotion = {
  duration: 1,
  ease: [.22, .61, .36, 1],
  stagger: .24,
  viewport: { once: true, amount: .16 },
} as const;

export const entranceLift = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0 },
} as const;

export function entranceTransition(reduced: boolean | null, step = 0) {
  return {
    duration: reduced ? 0 : entranceMotion.duration,
    delay: reduced ? 0 : step * entranceMotion.stagger,
    ease: entranceMotion.ease,
  };
}

export function entranceOnView(
  reduced: boolean | null,
  step = 0,
  hidden: Target = entranceLift.hidden,
  visible: Target = entranceLift.visible,
  amount: number = entranceMotion.viewport.amount,
) {
  return {
    initial: reduced ? false as const : hidden,
    whileInView: visible,
    viewport: { once: true, amount },
    transition: entranceTransition(reduced, step),
    "data-entrance-reveal": true,
  };
}
