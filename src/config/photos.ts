/**
 * Library photographs used as stand-ins until Corbin supplies real photos of local clients' work.
 * Each is CC0, public domain, CC BY or CC BY-SA from Wikimedia Commons, picked by Hallmark's photo library.
 * Every photo used must be credited on the page (the footer's Photographs line reads this list).
 */
import tradesFormwork from "@/assets/photos/trades-formwork.jpg";
import kitchenPlating from "@/assets/photos/kitchen-plating.jpg";
import floristBouquet from "@/assets/photos/florist-bouquet.jpg";
import facadeWashing from "@/assets/photos/facade-washing.jpg";

export type LibraryPhoto = {
  src: ImageMetadata;
  alt: string;
  position: string;
  author: string;
  license: string;
  page: string;
  /** What Corbin's own photo in this slot should show. */
  replaceWith: string;
};

export const photos = {
  trades: {
    src: tradesFormwork,
    alt: "A carpenter in a hard hat nailing timber formwork, seen from above",
    position: "50% 45%",
    author: "Reinhold Möller Ermell",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Zimmermann_nagelt_Verschalung-20160531-RM-110839.jpg",
    replaceWith: "A local trades client on the job",
  },
  restaurants: {
    src: kitchenPlating,
    alt: "A cook's hands plating omelettes at a steel kitchen counter",
    position: "55% 35%",
    author: "U.S. Army photo by Cpl. Hyung Ju Lee",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Eighth_Army_Chef_of_the_Year_competition_(9182185).jpg",
    replaceWith: "A local restaurant's kitchen or dining room",
  },
  retail: {
    src: floristBouquet,
    alt: "A florist holding a wrapped bouquet of lilies and orchids",
    position: "40% 50%",
    author: "direct2Florist",
    license: "CC BY 2.0",
    page: "https://commons.wikimedia.org/wiki/File:Florist_working_on_a_bouquet_of_flowers.jpg",
    replaceWith: "A local shop's counter or shelves",
  },
  services: {
    src: facadeWashing,
    alt: "A cleaner on a lift pressure washing a building, his shadow on the wall",
    position: "70% 30%",
    author: "Krr005",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Shadow_of_man_pressure_washing_a_building.jpg",
    replaceWith: "A local service business at work",
  },
} satisfies Record<string, LibraryPhoto>;

export const photoCredits = Object.values(photos);
