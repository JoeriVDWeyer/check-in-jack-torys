export type Dish = {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
};

export const dishes: Dish[] = [
  {
    id: 1,
    name: "Pollo alla Cacciatora",
    description: "Slow-braised chicken, tomato, herbs & red wine.",
    price: 19.5,
    category: "Signature",
    image: "/images/chicken-cacciatore.png",
  },
  {
    id: 2,
    name: "Lasagna della Casa",
    description: "Homemade lasagna, slow-cooked ragù & béchamel.",
    price: 17.5,
    category: "Pasta",
    image: "/images/lasagna.png",
  },
  {
    id: 3,
    name: "Pasta al Pesto",
    description: "Fresh basil pesto, parmesan & toasted pine nuts.",
    price: 15.5,
    category: "Pasta",
    image: "/images/pesto.png",
  },
];
