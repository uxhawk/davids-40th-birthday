import type { StaticImageData } from "next/image";
import p01 from "@/assets/stay/stay-01.webp";
import p02 from "@/assets/stay/stay-02.webp";
import p04 from "@/assets/stay/stay-04.webp";
import p06 from "@/assets/stay/stay-06.webp";
import p08 from "@/assets/stay/stay-08.webp";
import p10 from "@/assets/stay/stay-10.webp";
import p11 from "@/assets/stay/stay-11.webp";
import p13 from "@/assets/stay/stay-13.webp";
import p15 from "@/assets/stay/stay-15.webp";
import p18 from "@/assets/stay/stay-18.webp";
import p19 from "@/assets/stay/stay-19.webp";
import p20 from "@/assets/stay/stay-20.webp";
import p21 from "@/assets/stay/stay-21.webp";
import p24 from "@/assets/stay/stay-24.webp";
import p25 from "@/assets/stay/stay-25.webp";
import p27 from "@/assets/stay/stay-27.webp";

// Photos for the "Where We'll Stay" gallery, in display order. To add one, drop
// the file in src/assets/stay and add a line here; to remove one, delete its line.
export const stayPhotos: { src: StaticImageData; alt: string }[] = [
  { src: p01, alt: "Rooftop daybed under a wooden pergola with an ocean view" },
  { src: p13, alt: "Dining room with woven chairs and pampas grass" },
  { src: p02, alt: "Long, bright lounge with floor cushions and patterned tile" },
  { src: p24, alt: "Ocean view from the shaded terrace" },
  { src: p06, alt: "Long dining table set with Moroccan ceramics" },
  { src: p19, alt: "Cushioned corner seat beside a silver tagine on patterned tile" },
  { src: p25, alt: "Terrace tables and cacti overlooking the sea" },
  { src: p18, alt: "Ceramic bowls of food on an outdoor table" },
  { src: p08, alt: "Bedroom with a sea-view window" },
  { src: p15, alt: "Fire pit on the terrace at night" },
  { src: p04, alt: "Lounge seating with striped cushions and a guitar" },
  { src: p20, alt: "Bowls of salads on a long table" },
  { src: p27, alt: "Small cactus pots on a wooden shelf" },
  { src: p21, alt: "Candle and incense at sunset" },
  { src: p10, alt: "Framed surf photos beside a washroom door" },
  { src: p11, alt: "Bathroom with blue patterned tile" },
];
