import { Product } from "./types";

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Solis Signature Latte",
    description:
      "Our house espresso blend with silky steamed milk and a hint of vanilla bean.",
    price: 5.5,
    category: "Coffee",
    imageUrl:
      "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800",
    options: {
      size: ["Small", "Medium", "Large"],
      milk: ["Whole", "Oat", "Almond", "Soy"],
      temperature: ["Hot", "Iced"],
    },
  },
  {
    id: "p2",
    name: "Emerald Matcha",
    description:
      "Ceremonial grade matcha whisked with your choice of milk, lightly sweetened.",
    price: 6.0,
    category: "Tea",
    imageUrl:
      "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?auto=format&fit=crop&q=80&w=800",
    options: {
      size: ["Medium", "Large"],
      milk: ["Whole", "Oat", "Almond", "Soy"],
      temperature: ["Hot", "Iced"],
    },
  },
  {
    id: "p3",
    name: "Pour Over (Single Origin)",
    description:
      "Rotating single-origin beans, hand-poured for a clean and complex cup.",
    price: 4.5,
    category: "Coffee",
    imageUrl:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800",
    options: {
      size: ["Small", "Medium"],
      temperature: ["Hot"],
    },
  },
  {
    id: "p4",
    name: "Almond Croissant",
    description:
      "Flaky, buttery croissant filled with almond frangipane and topped with sliced almonds.",
    price: 4.0,
    category: "Pastries",
    imageUrl:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800",
    options: {},
  },
  {
    id: "p5",
    name: "Sunrise Cold Brew",
    description: "Slow-steeped cold brew coffee with a splash of sweet cream.",
    price: 5.0,
    category: "Coffee",
    imageUrl:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=800",
    options: {
      size: ["Medium", "Large"],
      milk: ["None", "Sweet Cream", "Oat Milk", "Whole Milk"],
    },
  },
  {
    id: "p6",
    name: "Earl Grey Lavender",
    description:
      "Classic Earl Grey tea infused with subtle lavender syrup and steamed milk.",
    price: 5.25,
    category: "Tea",
    imageUrl:
      "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?auto=format&fit=crop&q=80&w=800",
    options: {
      size: ["Small", "Medium", "Large"],
      milk: ["Whole", "Oat", "Almond", "Soy"],
      temperature: ["Hot", "Iced"],
    },
  },
];

export const CATEGORIES = ["Coffee", "Tea", "Pastries", "Specials"];
