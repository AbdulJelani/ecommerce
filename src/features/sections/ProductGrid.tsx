import React, { useState, useEffect } from "react";
import { Package } from "lucide-react";
import { T, ITEMS_PER_PAGE } from "../../shared/utils/constants";
import { ProductCard } from "./ProductCard";
import { useIntersectionObserver } from "../../shared/hooks";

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

interface ProductGridProps {
  products: Product[];
  viewMode: "grid" | "list";
  onSelectProduct?: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  viewMode,
  onSelectProduct,
}) => {
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [sentinelRef, isSentinelVisible] = useIntersectionObserver();
  const hasMore = visibleCount < products.length;

  // Infinite scroll effect
  useEffect(() => {
    if (isSentinelVisible && hasMore) {
      setTimeout(
        () => setVisibleCount((c) => Math.min(c + ITEMS_PER_PAGE, products.length)),
        400
      );
    }
  }, [isSentinelVisible, hasMore]);

  // Reset when products change
  useEffect(() => setVisibleCount(ITEMS_PER_PAGE), [products]);

  const visible = products.slice(0, visibleCount);

  if (products.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "80px 20px" }}>
        <Package size={48} color={T.textFaint} style={{ margin: "0 auto 16px" }} />
        <div className="serif" style={{ fontSize: "24px", color: T.textMuted }}>
          No products found
        </div>
        <div style={{ color: T.textFaint, marginTop: "8px" }}>
          Try adjusting your filters
        </div>
      </div>
    );
  }

  return (
    <>
      <div
        className="stagger"
        style={{
          display: viewMode === "grid" ? "grid" : "flex",
          gridTemplateColumns:
            viewMode === "grid"
              ? "repeat(auto-fill,minmax(260px,1fr))"
              : undefined,
          flexDirection: viewMode === "list" ? "column" : undefined,
          gap: "20px",
        }}
      >
        {visible.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            viewMode={viewMode}
            onSelectProduct={onSelectProduct}
          />
        ))}
      </div>

      {/* Sentinel / loader */}
      <div
        ref={sentinelRef as any}
        style={{ padding: "40px", textAlign: "center" }}
      >
        {hasMore ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              color: T.textMuted,
            }}
          >
            <div
              style={{
                width: "20px",
                height: "20px",
                borderRadius: "50%",
                border: `2px solid ${T.border}`,
                borderTopColor: T.gold,
                animation: "spin 0.8s linear infinite",
              }}
            />
            <span style={{ fontSize: "13px" }}>Loading more products...</span>
          </div>
        ) : (
          <div style={{ fontSize: "13px", color: T.textFaint }}>
            — {products.length} products shown —
          </div>
        )}
      </div>
    </>
  );
};
