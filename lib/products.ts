export interface Product {
  name: string;
  category: string;
  description: string;
  size: string;
  price: string;
  image: string;
  featured: boolean;
}

export const products: Product[] = [
  {
    name: "Curry Powder",
    category: "Spice blend",
    description: "A balanced ground spice blend for curries, sauces and savoury home cooking.",
    size: "500 g",
    price: "Ask for price",
    image: "/product-cutouts/curry-powder.webp",
    featured: false,
  },
  {
    name: "Chilli Powder",
    category: "Ground spice",
    description: "Vibrant red chilli powder that brings colour and lively heat to everyday dishes.",
    size: "500 g",
    price: "Ask for price",
    image: "/product-cutouts/chilli-powder.webp",
    featured: false,
  },
  {
    name: "Turmeric Powder",
    category: "Ground spice",
    description: "Golden ground turmeric with earthy warmth for curries, rice and marinades.",
    size: "500 g",
    price: "Ask for price",
    image: "/product-cutouts/turmeric-powder.webp",
    featured: true,
  },
  {
    name: "Chilli Pieces",
    category: "Chilli",
    description: "Dried chilli pieces for a bold kick and extra texture in sambols and curries.",
    size: "500 g",
    price: "Ask for price",
    image: "/product-cutouts/chilli-pieces.webp",
    featured: false,
  },
  {
    name: "Cinnamon",
    category: "Warm spice",
    description: "Sweet, woody cinnamon for warming drinks, baking, rice and slow-cooked curries.",
    size: "500 g",
    price: "Ask for price",
    image: "/product-cutouts/cinnamon.webp",
    featured: true,
  },
  {
    name: "Black Pepper",
    category: "Ground spice",
    description: "A savoury, aromatic pepper for seasoning vegetables, soups and marinades.",
    size: "500 g",
    price: "Ask for price",
    image: "/product-cutouts/black-pepper.webp",
    featured: false,
  },
  {
    name: "Cardamom",
    category: "Whole spice",
    description: "Fragrant green cardamom pods for tea, desserts, rice and homemade spice blends.",
    size: "500 g",
    price: "Ask for price",
    image: "/product-cutouts/cardamom.webp",
    featured: true,
  },
  {
    name: "Cloves",
    category: "Whole spice",
    description: "Bold, aromatic whole cloves to add depth to rice dishes, curries and spiced drinks.",
    size: "500 g",
    price: "Ask for price",
    image: "/product-cutouts/cloves.webp",
    featured: false,
  },
];
