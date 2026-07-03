export type GalleryImage = {
  src: string;
  alt: string;
  label: string;
  span?: "tall" | "wide" | "default";
};

export const gallery: GalleryImage[] = [
  {
    src: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_1600,h_640,c_fill/RX_THUMBNAIL/IMAGES/VENDOR/2026/6/16/d2ce976d-1f9a-45aa-94cf-62ef0fe93d25_1392656.jpg",
    alt: "Karva — The Charcoal Fusion storefront",
    label: "Karva",
    span: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=80",
    alt: "Live charcoal grill firing up",
    label: "Live Charcoal",
    span: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80",
    alt: "Charcoal-grilled kebabs on skewers",
    label: "Kebabs",
  },
  {
    src: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80",
    alt: "Smoky chicken tikka with char",
    label: "Chicken Tikka",
    span: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
    alt: "Charcoal-grilled chicken and shawarma spread",
    label: "Charcoal Chicken",
    span: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1625937329935-2841c8b9d9d8?w=600&q=80",
    alt: "Fresh tandoor naan and bread",
    label: "Sides",
  },
];