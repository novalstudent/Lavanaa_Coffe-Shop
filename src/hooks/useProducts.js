import { useState, useEffect, useCallback, useMemo } from "react";
import { fetchProducts } from "../services/api";
import { mapToCoffeeProduct, filterProductsBySearch } from "../services/productMapper";

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch products on mount
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const dummyProducts = await fetchProducts();

        const coffeeMenu = dummyProducts.map((product, idx) => mapToCoffeeProduct(product, idx));

        setProducts(coffeeMenu);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  // Use useMemo instead of useEffect + useState for filtering
  // Ini lebih efisien karena tidak menyebabkan state update terpisah
  const filteredProducts = useMemo(() => {
    return filterProductsBySearch(products, searchQuery);
  }, [products, searchQuery]);

  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  return {
    products: filteredProducts,
    allProducts: products,
    loading,
    error,
    searchQuery,
    handleSearch,
  };
};
