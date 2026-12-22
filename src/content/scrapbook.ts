import type { StaticImageData } from "next/image";
import scrap1V2 from "../../public/scrapbook/scrap-1-v2.jpg";
import scrap9 from "../../public/scrapbook/scrap-9.jpg";
import scrap6 from "../../public/scrapbook/scrap-6.jpg";
import scrap8 from "../../public/scrapbook/scrap-8.jpg";
import scrap7V2 from "../../public/scrapbook/scrap-7-v2.jpg";
import scrap10 from "../../public/scrapbook/scrap-10.jpg";
import scrap2 from "../../public/scrapbook/scrap-2.jpg";
import scrap3 from "../../public/scrapbook/scrap-3.jpg";

export interface ScrapbookItem {
  src: StaticImageData;
  caption: string;
  rotate: number;
}

export const scrapbook: ScrapbookItem[] = [
  {
    src: scrap1V2,
    caption: "IIT Madras, main gate",
    rotate: -2,
  },
  {
    src: scrap9,
    caption: "Friends, hands, and a bit of light",
    rotate: 2,
  },
  {
    src: scrap6,
    caption: "M. Chinnaswamy Stadium, Bengaluru",
    rotate: -3,
  },
  {
    src: scrap8,
    caption: "A lotus, mid-walk",
    rotate: 1.5,
  },
  {
    src: scrap7V2,
    caption: "Adiyogi, Coimbatore",
    rotate: -1.5,
  },
  {
    src: scrap10,
    caption: "Mid-over, mid-air",
    rotate: 2.5,
  },
  {
    src: scrap2,
    caption: "Radha-Krishna, on a temple wall",
    rotate: -2.5,
  },
  {
    src: scrap3,
    caption: "IIT Madras, from the roof",
    rotate: 3,
  },
];
