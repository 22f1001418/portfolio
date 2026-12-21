/**
 * How everything that opens over the page moves: 0.3s, easing in as well as out, so it neither snaps nor drags.
 * Moves are whole `transform` strings: the graphics chip runs those, so they stay even while the page is busy.
 */
export const OPEN = { duration: 0.3, ease: [0.4, 0, 0.2, 1] as const };
export const CLOSE = { duration: 0.3, ease: [0.4, 0, 0.2, 1] as const };
