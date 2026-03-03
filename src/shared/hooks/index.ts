import {
  useState,
  useEffect,
  useRef,
  useContext,
  useCallback,
  useMemo,
} from "react";
import { StoreContext } from "../../app/store";

// useDebounce — debounces a value
export function useDebounce(value: string, delay = 300): string {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

// useIntersectionObserver — for infinite scroll & lazy loading
export function useIntersectionObserver(options = {}) {
  const ref = useRef(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting);
    }, { threshold: 0.1, ...options });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, isIntersecting];
}

// useCart — cart selectors & actions
export function useCart() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useCart must be used within StoreProvider");
  
  const { state, dispatch } = store;
  
  const cartCount = state.cart.reduce((acc, i) => acc + i.quantity, 0);
  const cartTotal = state.cart.reduce((acc, i) => acc + i.price * i.quantity, 0);

  const addToCart = useCallback(
    (product: any, selectedSize: string | null = null) => {
      dispatch({ type: "cart/add", payload: { ...product, selectedSize } });
    },
    [dispatch]
  );

  const removeFromCart = useCallback(
    (id: string, selectedSize: string | null | undefined) => {
      dispatch({ type: "cart/remove", payload: { id, selectedSize } });
    },
    [dispatch]
  );

  const updateQty = useCallback(
    (id: string, selectedSize: string | null | undefined, qty: number) => {
      dispatch({
        type: "cart/updateQty",
        payload: { id, selectedSize, qty },
      });
    },
    [dispatch]
  );

  return {
    cart: state.cart,
    cartCount,
    cartTotal,
    addToCart,
    removeFromCart,
    updateQty,
  };
}

// useWishlist — wishlist selectors & actions
export function useWishlist() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useWishlist must be used within StoreProvider");
  
  const { state, dispatch } = store;

  const toggle = useCallback(
    (id: string) => dispatch({ type: "wishlist/toggle", payload: id }),
    [dispatch]
  );

  const isWishlisted = useCallback(
    (id: string) => state.wishlist.includes(id),
    [state.wishlist]
  );

  return { wishlist: state.wishlist, toggle, isWishlisted };
}

// useFilteredProducts — memoized filtering & sorting
export function useFilteredProducts(debouncedSearch: string) {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useFilteredProducts must be used within StoreProvider");
  
  const { state } = store;
  const { products, filters } = state;

  return useMemo(() => {
    let result = [...products];

    if (filters.category !== "All") {
      result = result.filter((p) => p.category === filters.category);
    }

    result = result.filter(
      (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );

    if (debouncedSearch) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          p.category.toLowerCase().includes(debouncedSearch.toLowerCase())
      );
    }

    switch (filters.sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return result;
  }, [products, filters, debouncedSearch]);
}
