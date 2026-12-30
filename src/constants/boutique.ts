import { stories } from "./journal";
export const collections = ["Women", "Men", "Accessories"];
export const initialBoutique = {
  brand: "Fashila",
  tagline: "Fashion Boutique",
  description:
    "Explore clothing, accessories and styling advice from our boutique.",
  footer: "Cash on delivery · Free shipping from $200",
  bannerLabel: "Style journal",
  journalLabel: "Notes on dressing",
  showStyling: true,
  showEdit: true,
  collections: collections.map((name, i) => ({
    _key: "collection" + i,
    _type: "collectionTile",
    name,
    label: name,
  })),
  stories: stories.map((s, i) => ({
    ...s,
    _key: "story" + i,
    _type: "journalEntry",
    cover: true,
    sections: s.sections.map(([title, body], j) => ({
      _key: "section" + j,
      _type: "journalSection",
      title,
      body,
    })),
  })),
};
export type Story = (typeof initialBoutique.stories)[number] & {
  photo?: string;
  panel?: number;
};
export type Boutique = Omit<
  typeof initialBoutique,
  "collections" | "stories"
> & {
  collections: ((typeof initialBoutique.collections)[number] & {
    photo?: string;
    panel?: number;
  })[];
  stories: Story[];
  featured: string[];
};
