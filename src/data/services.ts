import type { MediaId } from "./media";

// Ashton's services. Descriptions are plain statements of what the service
// is, with no claims beyond what the owner gave us. Updated from CJ's Dec 2026
// notes: exterior painting added; trim carpentry removed (Ashton paints trim
// but doesn't build it); epoxy now shows a real Ashton floor.

export type ServiceVisual =
  | { kind: "photo"; photoId: string }
  | { kind: "swatch"; src: string; alt: string }
  | { kind: "media"; mediaId: MediaId };

export type Service = {
  id: string;
  name: string;
  description: string;
  isNew?: boolean;
  /** visible {{CONFIRM}} note shown under the description */
  confirm?: string;
  visual: ServiceVisual;
};

export const services: Service[] = [
  {
    id: "drywall",
    name: "Drywall Installation & Finishing",
    description: "Board hung, taped, mudded and sanded smooth, ready for paint.",
    visual: { kind: "photo", photoId: "drywall2" },
  },
  {
    id: "decorative",
    name: "Decorative Ceiling & Wall Design",
    description: "Trays, tracks, medallions, arches and panels, designed for your room.",
    visual: { kind: "photo", photoId: "dbloct2" },
  },
  {
    id: "painting",
    name: "Interior & Exterior Painting",
    description:
      "Inside: walls, ceilings, trim, chair rail and wainscoting, with windows and tubs covered before the first coat. Outside: foundations, columns, handrails and more.",
    visual: { kind: "photo", photoId: "paint3" },
  },
  {
    id: "texture",
    name: "Textured Finishes",
    description: "Knock-down and the other textured finishes we offer for walls and ceilings.",
    confirm: "The full list of textured finishes Ashton offers",
    visual: {
      kind: "swatch",
      src: "/textures/e5-knockdown.webp",
      alt: "Illustrative render of a white knock-down drywall texture.",
    },
  },
  {
    id: "epoxy",
    name: "Epoxy Floor Coatings",
    description:
      "Metallic and flake floors, plus epoxy countertops for kitchens and baths, finished with the same care as the ceiling above.",
    isNew: true,
    visual: { kind: "media", mediaId: "epoxy-flake-garage-floor-square" },
  },
];
