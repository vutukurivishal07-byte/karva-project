export const business = {
  name: "Karva — The Charcoal Fusion",
  nameTelugu: "కర్వా ద చర్కాల్ ఫ్యూజన్",
  shortName: "Karva",
  tagline: "Where the smoke hits different.",
  concept:
    "Live-charcoal-fired grill & kebabs in Kondapur. Smoky shawarma, charred chicken, kebabs and kabsa — honest charcoal craft where the smoke hits different.",
  cuisine: ["Charcoal Grill", "Kebabs", "Shawarma", "Tikka", "Biryani", "Kabsa"],
  priceRange: "₹₹",
  rating: 4.8,
  ratingSource: "Google",
  reviewCount: 50,
  phoneDisplay: "+91 91770 63458",
  phoneHref: "+919177063458",
  whatsapp: "https://wa.me/919177063458",
  instagram: "https://www.instagram.com/karva.in/",
  mapsShare: "https://maps.app.goo.gl/MXECYL1GL5P9qG4T7",
  stallPhoto:
    "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGnHiooL1XzitgZq6q0XYtCwmXOxxo42EmF-gZLhtf9Kp_Tb4myFtwPSESGsvDVL8f3Xz9y-c8B-bTXui3FGD8VuFrJCKKEfMsBv12aWFqnOmKgS1YN8TtDlZXgMv3nP1pyXpqY2CWsDpE7=w408-h306-k-no",
  ogImage: "/og-image.png",
  address: {
    street: "190, Kondapur, Hanuman Nagar",
    line2: "Prashanth Nagar Colony, Gachibowli",
    city: "Hyderabad",
    region: "Telangana",
    postalCode: "500084",
    country: "India",
    full: "190, Kondapur, Hanuman Nagar, Prashanth Nagar Colony, Gachibowli, Hyderabad, Telangana 500084, India",
  },
  hours: [
    { day: "Monday", open: "5 PM", close: "12 AM", dow: 1 },
    { day: "Tuesday", open: "5 PM", close: "12 AM", dow: 2 },
    { day: "Wednesday", open: "5 PM", close: "12 AM", dow: 3 },
    { day: "Thursday", open: "5 PM", close: "12 AM", dow: 4 },
    { day: "Friday", open: "5 PM", close: "12 AM", dow: 5 },
    { day: "Saturday", open: "5 PM", close: "1 AM", dow: 6 },
    { day: "Sunday", open: "5 PM", close: "1 AM", dow: 0 },
  ],
  mapEmbedQuery:
    "Karva The Charcoal Fusion, 190, Kondapur, Hanuman Nagar, Hyderabad, Telangana 500084",
} as const;

export type Business = typeof business;