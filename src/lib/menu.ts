import burgerImg from "@/assets/burger-classic.jpg";
import chickenSandwichImg from "@/assets/chicken-sandwich.jpg";
import chickenBucketImg from "@/assets/chicken-bucket.jpg";
import friesImg from "@/assets/fries.jpg";
import colaImg from "@/assets/drink-cola.jpg";
import sundaeImg from "@/assets/dessert-sundae.jpg";
import wrapImg from "@/assets/wrap.jpg";
import comboImg from "@/assets/meal-combo.jpg";
import nuggetsImg from "@/assets/nuggets.jpg";

export type ModifierOption = {
  id: string;
  label: string;
  priceDelta?: number;
};

export type ModifierGroup = {
  id: string;
  title: string;
  type: "single" | "multi";
  required?: boolean;
  options: ModifierOption[];
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  badge?: "Best Seller" | "New" | "Offer" | "Spicy";
  modifiers?: ModifierGroup[];
};

export type Category = {
  id: string;
  name: string;
  icon: string;
};

export const CATEGORIES: Category[] = [
  { id: "offers", name: "Offers", icon: "🔥" },
  { id: "meals", name: "Meals", icon: "🍱" },
  { id: "burgers", name: "Burgers", icon: "🍔" },
  { id: "chicken", name: "Chicken", icon: "🍗" },
  { id: "sandwiches", name: "Sandwiches", icon: "🥪" },
  { id: "sides", name: "Sides", icon: "🍟" },
  { id: "drinks", name: "Drinks", icon: "🥤" },
  { id: "desserts", name: "Desserts", icon: "🍦" },
];

const sizeGroup: ModifierGroup = {
  id: "size",
  title: "Choose Size",
  type: "single",
  required: true,
  options: [
    { id: "regular", label: "Regular", priceDelta: 0 },
    { id: "medium", label: "Medium", priceDelta: 1.5 },
    { id: "large", label: "Large", priceDelta: 2.5 },
  ],
};

const drinkGroup: ModifierGroup = {
  id: "drink",
  title: "Choose Drink",
  type: "single",
  required: true,
  options: [
    { id: "cola", label: "Cola" },
    { id: "diet-cola", label: "Diet Cola" },
    { id: "lemon", label: "Lemonade" },
    { id: "water", label: "Water" },
  ],
};

const extrasGroup: ModifierGroup = {
  id: "extras",
  title: "Add Extras",
  type: "multi",
  options: [
    { id: "cheese", label: "Extra Cheese", priceDelta: 1.0 },
    { id: "bacon", label: "Crispy Bacon", priceDelta: 1.5 },
    { id: "jalapenos", label: "Jalapeños", priceDelta: 0.5 },
    { id: "onion", label: "Caramelised Onion", priceDelta: 0.75 },
  ],
};

const sauceGroup: ModifierGroup = {
  id: "sauce",
  title: "Choose Sauce",
  type: "single",
  options: [
    { id: "house", label: "House Sauce" },
    { id: "bbq", label: "Smoky BBQ" },
    { id: "ranch", label: "Ranch" },
    { id: "spicy", label: "Spicy Mayo" },
  ],
};

const removeGroup: ModifierGroup = {
  id: "remove",
  title: "Remove Ingredients",
  type: "multi",
  options: [
    { id: "no-onion", label: "No Onion" },
    { id: "no-pickle", label: "No Pickles" },
    { id: "no-tomato", label: "No Tomato" },
    { id: "no-lettuce", label: "No Lettuce" },
  ],
};

export const PRODUCTS: Product[] = [
  {
    id: "combo-classic",
    name: "Classic Combo Meal",
    description: "Signature burger, golden fries & a soft drink.",
    price: 12.9,
    image: comboImg,
    category: "meals",
    badge: "Best Seller",
    modifiers: [sizeGroup, drinkGroup, sauceGroup],
  },
  {
    id: "combo-chicken",
    name: "Chicken Lover Meal",
    description: "Crispy chicken sandwich, fries, drink.",
    price: 13.5,
    image: comboImg,
    category: "meals",
    modifiers: [sizeGroup, drinkGroup, sauceGroup],
  },
  {
    id: "combo-family",
    name: "Family Bucket Deal",
    description: "8 pieces of chicken, large fries, 2 drinks.",
    price: 28.0,
    image: chickenBucketImg,
    category: "offers",
    badge: "Offer",
    modifiers: [drinkGroup, sauceGroup],
  },

  {
    id: "burger-classic",
    name: "Double Cheese Burger",
    description: "Two beef patties, melted cheddar, fresh veg.",
    price: 7.5,
    image: burgerImg,
    category: "burgers",
    badge: "Best Seller",
    modifiers: [extrasGroup, sauceGroup, removeGroup],
  },
  {
    id: "burger-spicy",
    name: "Spicy Smash Burger",
    description: "Flame-grilled patty with jalapeños & spicy mayo.",
    price: 8.5,
    image: burgerImg,
    category: "burgers",
    badge: "Spicy",
    modifiers: [extrasGroup, sauceGroup, removeGroup],
  },
  {
    id: "burger-veggie",
    name: "Garden Veggie Burger",
    description: "Crispy plant patty, lettuce, tomato, vegan mayo.",
    price: 6.9,
    image: burgerImg,
    category: "burgers",
    modifiers: [extrasGroup, sauceGroup, removeGroup],
  },

  {
    id: "chicken-bucket",
    name: "Crispy Chicken Bucket",
    description: "8 pieces of golden, crunchy fried chicken.",
    price: 17.9,
    image: chickenBucketImg,
    category: "chicken",
    modifiers: [sauceGroup],
  },
  {
    id: "nuggets",
    name: "Chicken Nuggets (10pc)",
    description: "Tender bite-sized nuggets with dip.",
    price: 6.5,
    image: nuggetsImg,
    category: "chicken",
    badge: "Best Seller",
    modifiers: [sauceGroup],
  },

  {
    id: "sandwich-chicken",
    name: "Crispy Chicken Sandwich",
    description: "Hand-breaded fillet, pickles, brioche bun.",
    price: 6.5,
    image: chickenSandwichImg,
    category: "sandwiches",
    badge: "New",
    modifiers: [extrasGroup, sauceGroup, removeGroup],
  },
  {
    id: "wrap-grilled",
    name: "Grilled Chicken Wrap",
    description: "Grilled chicken, lettuce, ranch in soft tortilla.",
    price: 5.9,
    image: wrapImg,
    category: "sandwiches",
    modifiers: [sauceGroup, removeGroup],
  },

  {
    id: "fries",
    name: "Golden Fries",
    description: "Crispy outside, fluffy inside. Lightly salted.",
    price: 3.5,
    image: friesImg,
    category: "sides",
    badge: "Best Seller",
    modifiers: [sizeGroup],
  },
  {
    id: "fries-loaded",
    name: "Loaded Cheese Fries",
    description: "Fries smothered in cheese sauce & bacon bits.",
    price: 5.5,
    image: friesImg,
    category: "sides",
  },

  {
    id: "drink-cola",
    name: "Cola",
    description: "Ice-cold classic cola.",
    price: 2.5,
    image: colaImg,
    category: "drinks",
    modifiers: [sizeGroup],
  },
  {
    id: "drink-lemon",
    name: "Lemonade",
    description: "Fresh squeezed, lightly fizzy.",
    price: 2.7,
    image: colaImg,
    category: "drinks",
    modifiers: [sizeGroup],
  },

  {
    id: "dessert-sundae",
    name: "Chocolate Sundae",
    description: "Soft serve with rich chocolate sauce.",
    price: 3.2,
    image: sundaeImg,
    category: "desserts",
    badge: "New",
  },
  {
    id: "dessert-vanilla",
    name: "Vanilla Cone",
    description: "Classic swirl on a crispy cone.",
    price: 1.9,
    image: sundaeImg,
    category: "desserts",
  },
];

export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);
