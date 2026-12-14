// The homepage hero's entrance (HeroEntrance.module.css) runs on the same
// clock as the strip's opening (StripCurtain). When a visitor cuts the opening
// short, the strip jumps ahead by some milliseconds; this moves the hero's
// entrance on by the same amount, so it still starts as the strip goes up.
export function advanceHeroEntrance(ms) {
  if (!(ms > 0)) return;
  document.querySelectorAll("[data-hero-entrance]").forEach((stage) => {
    (stage.getAnimations?.({ subtree: true }) ?? []).forEach((animation) => {
      if (animation.animationName?.includes("heroIn") && animation.playState !== "finished") {
        animation.currentTime = (animation.currentTime ?? 0) + ms;
      }
    });
  });
}
