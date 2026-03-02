import React, { useState, useEffect, useContext } from "react";
import { ShoppingCart, Heart, Search } from "lucide-react";
import { T, CATEGORIES } from "../../shared/utils/constants";
import { Button } from "../../shared/components/Button";
import { useDebounce, useCart } from "../../shared/hooks";
import { StoreContext } from "../../app/store";
import { Input } from "../../shared/components";

export const Navbar: React.FC = () => {
  const store = useContext(StoreContext);
  if (!store) return null;

  const { state, dispatch } = store;
  const { cartCount } = useCart();
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 350);

  useEffect(() => {
    dispatch({ type: "filters/set", payload: { search: debouncedSearch } });
  }, [debouncedSearch, dispatch]);

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(12,12,14,0.92)",
        backdropFilter: "blur(20px)",
        borderBottom: `1px solid ${T.border}`,
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          gap: "24px",
          height: "64px",
        }}
      >
        {/* Logo */}
        <div
          onClick={() =>
            dispatch({ type: "ui/set", payload: { page: "listing", selectedProduct: null } })
          }
          style={{ cursor: "pointer", flexShrink: 0 }}
        >
          <div
            className="serif"
            style={{
              fontSize: "22px",
              fontWeight: "300",
              letterSpacing: "0.15em",
              color: T.text,
              lineHeight: 1,
            }}
          >
            LUXE
          </div>
          <div
            style={{
              fontSize: "8px",
              letterSpacing: "0.4em",
              color: T.gold,
              fontWeight: "500",
              marginTop: "1px",
            }}
          >
            COMMERCE
          </div>
        </div>

        {/* Nav links - desktop */}
        <div
          className="hide-mobile"
          style={{ display: "flex", gap: "28px", marginLeft: "16px" }}
        >
          {CATEGORIES.filter((c) => c !== "All").map((cat) => (
            <button
              key={cat}
              onClick={() =>
                dispatch({ type: "filters/set", payload: { category: cat } })
              }
              style={{
                background: "none",
                border: "none",
                color: state.filters.category === cat ? T.gold : T.textMuted,
                cursor: "pointer",
                fontSize: "12px",
                letterSpacing: "0.08em",
                fontWeight: "500",
                transition: "color 0.2s",
              }}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Search */}
        <div style={{ flex: 1, maxWidth: "320px", marginLeft: "auto" }}>
          <Input
            value={search}
            onChange={setSearch}
            placeholder="Search products..."
            icon={<Search size={14} />}
          />
        </div>

        {/* Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => dispatch({ type: "ui/set", payload: { page: "wishlist" } })}
            style={{ padding: "8px", position: "relative" }}
          >
            <Heart size={18} />
            {state.wishlist.length > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "4px",
                  right: "4px",
                  width: "14px",
                  height: "14px",
                  borderRadius: "50%",
                  background: T.danger,
                  fontSize: "9px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "600",
                }}
              >
                {state.wishlist.length}
              </span>
            )}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => dispatch({ type: "ui/set", payload: { cartOpen: true } })}
            style={{ padding: "8px", position: "relative" }}
          >
            <ShoppingCart size={18} />
            {cartCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "4px",
                  right: "4px",
                  width: "16px",
                  height: "16px",
                  borderRadius: "50%",
                  background: T.gold,
                  color: "#0c0c0e",
                  fontSize: "9px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "700",
                }}
              >
                {cartCount}
              </span>
            )}
          </Button>
        </div>
      </div>
    </nav>
  );
};
