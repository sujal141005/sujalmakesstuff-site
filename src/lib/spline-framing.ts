// Shared width→progress curve so the robot's world-space offset (splite.tsx)
// and the glow's CSS center position (custom-3d-printing.tsx) move in sync
// instead of drifting apart at any given screen width.
export const FRAMING_MIN_WIDTH = 350;
export const FRAMING_MAX_WIDTH = 1152;

// Progress never actually reaches 0: a fully-centered robot at the narrowest
// widths sits directly behind the heading text with no separation. Flooring
// progress at 0.6 (offset ~108 of 180 at 350px) shifts the robot as far
// right as it safely can at that width — empirically, the head starts
// clipping the opposite edge above ~130, so this leaves real margin. Note
// this reduces but does not eliminate overlap: the scene has an idle
// animation that swings the arm well past the torso's own silhouette, so no
// static body offset clears it in every pose without cropping. The dark
// scrim behind the text (custom-3d-printing.tsx) is the actual legibility
// guarantee — verified text stays fully readable even where the arm
// crosses behind it.
const FLOOR = 0.6;

export function framingProgress(width: number) {
  const t = (width - FRAMING_MIN_WIDTH) / (FRAMING_MAX_WIDTH - FRAMING_MIN_WIDTH);
  const clamped = Math.min(1, Math.max(0, t));
  return FLOOR + clamped * (1 - FLOOR);
}
