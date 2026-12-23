/* False for visitors who turn motion off in their system. */
export const motion = () => !matchMedia("(prefers-reduced-motion: reduce)").matches;
