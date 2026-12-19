"use client";

import { useEffect } from "react";

export function ConsoleEasterEgg() {
  useEffect(() => {
    console.log(
      "%cYou checked the console. I like you already.",
      "font-size: 14px; font-weight: bold; color: #0b3a8e;",
    );
    console.log("If you're hiring for sports analytics, we should probably talk.");
  }, []);

  return null;
}
