/** Calls `update` once per frame while the page scrolls or resizes, and once at the start. Returns a cleanup function. */
export function onScrollFrame(update: () => void) {
  let frame = requestAnimationFrame(run);
  function run() {
    frame = 0;
    update();
  }
  const schedule = () => {
    frame ||= requestAnimationFrame(run);
  };
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule);
  return () => {
    removeEventListener("scroll", schedule);
    removeEventListener("resize", schedule);
    cancelAnimationFrame(frame);
  };
}

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
