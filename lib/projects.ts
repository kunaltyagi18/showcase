export const projects = [
  { slug: "hotel-taj-the-trees", title: "Hotel Taj The Trees", meta: "Space styling · Vikhroli, Mumbai", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=88" },
  { slug: "bkc-landmark-sculpture-fountain", title: "BKC landmark sculpture fountain", meta: "Anamorphic art · Bandra Kurla Complex, Mumbai", image: "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=1200&q=88" },
  { slug: "lexus-the-spirit-of-india", title: "Lexus: the spirit of India", meta: "Anamorphic art · India", image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200&q=88" },
  { slug: "orris-experience-centre", title: "Orris Experience Centre", meta: "In progress · Space styling, Gurgaon", image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=88" },
  { slug: "plastic-sea-monster", title: "Plastic sea monster", meta: "Art from waste · Bandra Reclamation, Mumbai", image: "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=1200&q=88" },
] as const;

export type Project = (typeof projects)[number];
