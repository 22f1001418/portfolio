import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// The custom sizes from globals.css, so "text-lede" isn't mistaken for a text colour.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["meta", "lede", "sub"],
      spacing: ["f13", "f21", "f34", "f55", "f89"],
      aspect: ["golden"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
