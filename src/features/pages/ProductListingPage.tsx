import React, { useState, useContext } from "react";
import { Filter, Grid3X3, List } from "lucide-react";
import { T } from "../../shared/utils/constants";
import { Button } from "../../shared/components/Button";
import { FiltersSidebar } from "../../features/sections/FiltersSidebar";
import { ProductGrid } from "../../features/sections/ProductGrid";
import { useDebounce, useFilteredProducts } from "../../shared/hooks";
import { StoreContext } from "../../app/store";

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number | null;
  category: string;
  rating: number;
  reviews: number;
  image: string;
  badge?: string | null;
  description: string;
  sizes?: string[];
  colors?: string[];
  stock: number;
}

export const ProductListingPage: React.FC = () => {
  const store = useContext(StoreContext);
  if (!store) return null;

  const { state, dispatch } = store;
  const debouncedSearch = useDebounce(state.filters.search, 0);
  const filteredProducts = useFilteredProducts(debouncedSearch);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const handleSelectProduct = (product: Product) => {
    dispatch({
      type: "ui/set",
      payload: { page: "detail", selectedProduct: product },
    });
  };

  return (
    <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "32px 24px" }}>
      {/* Hero header */}
      <div className="fade-up" style={{ marginBottom: "40px" }}>
        <div
          style={{
            fontSize: "11px",
            letterSpacing: "0.2em",
            color: T.gold,
            marginBottom: "8px",
            textTransform: "uppercase",
            fontWeight: "500",
          }}
        >
          Collection 2025
        </div>
        <h1
          className="serif"
          style={{
            fontSize: "clamp(32px,5vw,56px)",
            fontWeight: "300",
            lineHeight: 1.1,
            letterSpacing: "0.02em",
          }}
        >
          Curated <em style={{ fontStyle: "italic" }}>Excellence</em>
        </h1>
        <p
          style={{
            color: T.textMuted,
            marginTop: "12px",
            fontSize: "15px",
            maxWidth: "500px",
            lineHeight: 1.7,
          }}
        >
          Premium products selected for those who refuse to compromise on quality.
        </p>
      </div>

      <div style={{ display: "flex", gap: "32px" }}>
        {/* Sidebar — desktop */}
        <div className="hide-mobile" style={{ width: "240px", flexShrink: 0 }}>
          <FiltersSidebar />
        </div>

        {/* Main content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Toolbar */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
              gap: "12px",
            }}
          >
            <div style={{ color: T.textMuted, fontSize: "13px" }}>
              <span style={{ color: T.text, fontWeight: "500" }}>
                {filteredProducts.length}
              </span>{" "}
              products
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Button
                variant="ghost"
                size="sm"
                className="show-mobile"
                onClick={() => setShowMobileFilters(true)}
                style={{ padding: "8px" }}
              >
                <Filter size={14} /> Filters
              </Button>
              <Button
                variant={viewMode === "grid" ? "outline" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                style={{ padding: "8px" }}
              >
                <Grid3X3 size={14} />
              </Button>
              <Button
                variant={viewMode === "list" ? "outline" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                style={{ padding: "8px" }}
              >
                <List size={14} />
              </Button>
            </div>
          </div>

          <ProductGrid
            products={filteredProducts}
            viewMode={viewMode}
            onSelectProduct={handleSelectProduct}
          />
        </div>
      </div>

      {/* Mobile filters overlay */}
      {showMobileFilters && (
        <>
          <div
            className="overlay"
            onClick={() => setShowMobileFilters(false)}
          />
          <div
            className="slide-right"
            style={{
              position: "fixed",
              right: 0,
              top: 0,
              bottom: 0,
              width: "300px",
              zIndex: 50,
              overflow: "auto",
              padding: "24px",
              background: T.bg,
              borderLeft: `1px solid ${T.border}`,
            }}
          >
            <FiltersSidebar onClose={() => setShowMobileFilters(false)} />
          </div>
        </>
      )}
    </div>
  );
};
