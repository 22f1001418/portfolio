/** The 18 easter egg has two independent ways in — typing "18" anywhere, or finding the hidden 18 in the… */
export const EIGHTEEN_EVENT = "cricket:eighteen";

export function celebrateEighteen() {
  window.dispatchEvent(new CustomEvent(EIGHTEEN_EVENT));
}
