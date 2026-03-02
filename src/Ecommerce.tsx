/**
 * LUXE E-COMMERCE APP
 * ===================
 * Root component with Redux-pattern state management
 * Architecture: Feature-based with shared utilities, custom hooks, reusable components
 * Stack: React 18 + TypeScript + Context API + useReducer
 */

import { useEffect, useReducer } from "react";
import { GlobalStyles } from "./shared/components/GlobalStyles";
import { Navbar } from "./features/sections/Navbar";
import { Footer } from "./features/sections/Footer";
import { CartDrawer } from "./features/sections/CartDrawer";
import { ProductListingPage } from "./features/pages/ProductListingPage";
import { ProductDetailPage } from "./features/pages/ProductDetailPage";
import { WishlistPage } from "./features/pages/WishlistPage";
import { CheckoutPage } from "./features/pages/CheckoutPage";
import { StoreContext, appReducer, initialState } from "./app/store";

/**
 * Root Ecommerce Component
 * Provides:
 * - Redux store with useReducer + Context
 * - localStorage persistence (cart + wishlist)
 * - Page routing via state.ui.page
 * - Global layout: Navbar + Page + Footer + CartDrawer
 */
export default function Ecommerce() {
  const [state, dispatch] = useReducer(appReducer, initialState);

  /**
   * INITIALIZATION: Load cart + wishlist from localStorage on mount
   * This simulates Redux Persist behavior without the library
   */
  useEffect(() => {
    try {
      const saved = localStorage.getItem("luxe_store");
      if (saved) {
        const { cart, wishlist } = JSON.parse(saved);
        // Restore cart items
        if (Array.isArray(cart) && cart.length > 0) {
          cart.forEach((item) => {
            dispatch({ type: "cart/add", payload: item });
          });
        }
        // Restore wishlist
        if (Array.isArray(wishlist) && wishlist.length > 0) {
          wishlist.forEach((id) => {
            dispatch({ type: "wishlist/toggle", payload: id });
          });
        }
      }
    } catch (error) {
      console.warn("Failed to load persisted store:", error);
    }
  }, []);

  /**
   * PERSISTENCE: Save cart + wishlist to localStorage whenever they change
   * Triggered on every cart/wishlist mutation
   */
  useEffect(() => {
    try {
      localStorage.setItem(
        "luxe_store",
        JSON.stringify({
          cart: state.cart,
          wishlist: state.wishlist,
        })
      );
    } catch (error) {
      console.warn("Failed to persist store:", error);
    }
  }, [state.cart, state.wishlist]);

  // Current active page
  const currentPage = state.ui.page;

  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {/* Global styles (fonts, animations, reset CSS) */}
      <GlobalStyles />

      {/* Layout container */}
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        {/* Sticky navigation header */}
        <Navbar />

        {/* Main content area - conditionally render current page */}
        <main style={{ flex: 1 }}>
          {currentPage === "listing" && <ProductListingPage />}
          {currentPage === "detail" && state.ui.selectedProduct && (
            <ProductDetailPage product={state.ui.selectedProduct} />
          )}
          {currentPage === "wishlist" && <WishlistPage />}
          {currentPage === "checkout" && <CheckoutPage />}
        </main>

        {/* Footer (always visible) */}
        <Footer />

        {/* Shopping cart drawer (overlay when open) */}
        <CartDrawer />
      </div>
    </StoreContext.Provider>
  );
}
