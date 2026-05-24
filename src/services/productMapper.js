import { COFFEE_MENU_MAPPING, COFFEE_IMAGES } from "../constants/coffeeData";

// Daftar harga hardcoded untuk setiap menu
const MENU_PRICES = {
  "Lavanaa Signature Espresso": 25000,
  "Caramel Macchiato": 38000,
  "Vanilla Latte": 35000,
  "Mocha Frappuccino": 48000,
  "Hazelnut Cappuccino": 37000,
  Affogato: 42000,
  "Irish Coffee": 75000,
  "Coconut Cold Brew": 42000,
  "Matcha Latte": 38000,
  "Tiramisu Latte": 45000,
};

export const mapToCoffeeProduct = (dummyProduct, index) => {
  const keywordMatch = COFFEE_MENU_MAPPING.find((item) => dummyProduct.title.toLowerCase().includes(item.originalKeyword));

  const coffeeMenu = keywordMatch || COFFEE_MENU_MAPPING[index % COFFEE_MENU_MAPPING.length];

  // Ambil harga dari daftar harga
  const originalPrice = MENU_PRICES[coffeeMenu.coffeeName] || 35000;

  return {
    id: dummyProduct.id,
    name: coffeeMenu.coffeeName,
    category: coffeeMenu.category,
    price: `Rp ${originalPrice.toLocaleString("id-ID")}`,
    originalPrice: originalPrice,
    description: `Nikmati kelezatan ${coffeeMenu.coffeeName} yang dibuat dari biji kopi pilihan terbaik dari dataran tinggi Gayo, dipadukan dengan teknik brewing modern khas Lavanaa.`,
    imageUrl: COFFEE_IMAGES[index % COFFEE_IMAGES.length],
    rating: (3.5 + (dummyProduct.rating?.rate || 4.2)) / 2,
    isAvailable: true,
  };
};

export const filterProductsBySearch = (products, searchQuery) => {
  if (!searchQuery.trim()) return products;

  const query = searchQuery.toLowerCase();
  return products.filter((product) => product.name.toLowerCase().includes(query) || product.category.toLowerCase().includes(query) || product.description.toLowerCase().includes(query));
};
