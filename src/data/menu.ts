export type Dish = {
  name: string;
  description: string;
  price: string;
  veg?: boolean;
  spicy?: 1 | 2;
  popular?: boolean;
};

export type MenuCategory = {
  id: string;
  label: string;
  dishes: Dish[];
};

export const menu: MenuCategory[] = [
  {
    id: "bbq-kebabs",
    label: "BBQ Kebabs & Tikka",
    dishes: [
      {
        name: "Angara Chicken Kebab",
        description: "Smoky coal-fired chicken kebab, charred edges, house marinade",
        price: "₹179",
        spicy: 1,
        popular: true,
      },
      {
        name: "Smoked BBQ Chicken Tikka",
        description: "Yogurt-marinated chicken chunks, fired over live charcoal",
        price: "₹199",
        popular: true,
      },
      {
        name: "Chicken Tangdi",
        description: "Charcoal-grilled chicken leg, 2 pieces, smoky rub",
        price: "₹179",
      },
      {
        name: "Afghani Malai Chicken",
        description: "Creamy malai-marinated chicken, mild & smoky",
        price: "₹219",
      },
      {
        name: "Peri Peri Wings",
        description: "Charcoal-grilled wings tossed in fiery peri peri",
        price: "₹140",
        spicy: 2,
        popular: true,
      },
      {
        name: "Angara Kebab (Full)",
        description: "Full portion of our signature angara kebab",
        price: "₹299",
        spicy: 1,
      },
    ],
  },
  {
    id: "charcoal-shawarma",
    label: "Charcoal Shawarma",
    dishes: [
      {
        name: "Peri Peri Charcoal Shawarma",
        description: "Charcoal-grilled chicken, peri peri mayo, wrapped fresh",
        price: "₹149",
        spicy: 2,
        popular: true,
      },
      {
        name: "BBQ Charcoal Shawarma",
        description: "Smoky BBQ chicken shawarma, garlic sauce, fresh veg",
        price: "₹159",
        popular: true,
      },
      {
        name: "Loaded Shawarma Bowl",
        description: "Shawarma filling over rice, loaded with toppings",
        price: "₹159",
      },
      {
        name: "Classic Chicken Shawarma",
        description: "House-style charcoal chicken shawarma, pickles & sauces",
        price: "₹139",
      },
    ],
  },
  {
    id: "charcoal-chicken",
    label: "Charcoal Chicken & Grills",
    dishes: [
      {
        name: "Charcoal Chicken (Half)",
        description: "Half chicken, slow-grilled over live charcoal, smoky rub",
        price: "₹300",
        popular: true,
      },
      {
        name: "Charcoal Chicken (Full)",
        description: "Whole bird, slow-grilled, smoked butter baste",
        price: "₹500",
        popular: true,
      },
      {
        name: "Tandoori Chicken",
        description: "Classic charcoal-fired tandoori, charred finish",
        price: "₹220",
      },
      {
        name: "Tandoori Wings",
        description: "Smoky charcoal wings, house spice marinade",
        price: "₹180",
        spicy: 1,
      },
      {
        name: "Lemon Kebab",
        description: "Charcoal-grilled chicken, zesty lemon marinade",
        price: "₹240",
      },
      {
        name: "Garlic Kebab",
        description: "Coal-fired chicken kebab, roasted garlic marinade",
        price: "₹240",
      },
    ],
  },
  {
    id: "kabsa-biryani",
    label: "Kabsa & Biryani",
    dishes: [
      {
        name: "Charcoal Chicken Kabsa",
        description: "Smoky charcoal-grilled chicken over aromatic kabsa rice",
        price: "₹200",
        popular: true,
      },
      {
        name: "Chicken Biryani",
        description: "Hyderabadi-style, charcoal-dum cooked, saffron & spice",
        price: "₹200",
      },
      {
        name: "Chicken 65 Biryani",
        description: "Fusion of biryani rice with fiery chicken 65",
        price: "₹220",
        spicy: 1,
      },
    ],
  },
  {
    id: "sides",
    label: "Sides & Sauces",
    dishes: [
      { name: "Loaded Fries", description: "Crispy fries topped with chicken & sauces", price: "₹149", veg: false },
      { name: "French Fries", description: "Golden-fried, seasoned", price: "₹99", veg: true },
      { name: "Pickled Onions & Lemon", description: "Street-style accompaniment", price: "₹30", veg: true },
      { name: "Smoked Mint Chutney", description: "House-made, charcoal-infused", price: "₹30", veg: true },
      { name: "Garlic Mayo Dip", description: "Creamy house dip", price: "₹30", veg: true },
    ],
  },
];