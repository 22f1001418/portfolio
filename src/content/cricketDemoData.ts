export interface CricketShot {
  angle: number; // degrees, 0 = straight down the ground, clockwise
  runs: 0 | 1 | 2 | 3 | 4 | 6;
  zone: string;
  note: string;
}

// Explicitly illustrative — not a real innings or real match data.

export const cricketShots: CricketShot[] = [
  { angle: 8, runs: 4, zone: "Long-on", note: "Straight and along the ground." },
  { angle: 42, runs: 1, zone: "Mid-wicket", note: "Nudged for a single." },
  { angle: 78, runs: 6, zone: "Square leg", note: "Picked the length early, cleared the rope." },
  { angle: 112, runs: 2, zone: "Fine leg", note: "Fine glance, quick two." },
  { angle: 145, runs: 1, zone: "Third man", note: "Ran the ball down for one." },
  { angle: 172, runs: 4, zone: "Point", note: "Cut hard through a gap in the field." },
  { angle: 202, runs: 0, zone: "Cover", note: "Straight to the fielder — no run." },
  { angle: 235, runs: 6, zone: "Extra cover", note: "Stepped out and drove it flat, over the top." },
  { angle: 262, runs: 2, zone: "Mid-off", note: "Placed it into the gap for two." },
  { angle: 292, runs: 4, zone: "Long-off", note: "Lofted straight, just cleared the infield." },
  { angle: 322, runs: 1, zone: "Straight", note: "Worked back down the ground." },
  { angle: 352, runs: 3, zone: "Long-on", note: "Good running between the wickets." },
];
