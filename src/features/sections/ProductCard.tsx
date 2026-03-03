import React, { memo, useState } from "react";
import { ShoppingCart, Heart, Check, Plus } from "lucide-react";
import { T, BADGE_COLORS } from "../../shared/utils/constants";
import { Badge, StarRating, LazyImage } from "../../shared/components";
import { Button } from "../../shared/components/Button";
import { useCart, useWishlist } from "../../shared/hooks";
import { fmt, calculateDiscount } from "../../shared/utils/helpers";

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

interface ProductCardProps {
  product: Product;
  viewMode?: "grid" | "list";
  onSelectProduct?: (product: Product) => void;
}

export const ProductCard = memo(
  ({
    product,
    viewMode = "grid",
    onSelectProduct,
  }: ProductCardProps) => {
    const { addToCart } = useCart();
    const { isWishlisted, toggle } = useWishlist();
    const [addedFeedback, setAddedFeedback] = useState(false);
    const wishlisted = isWishlisted(product.id);
    const discount = calculateDiscount(product.price, product.originalPrice);

    const handleAddToCart = (e: React.MouseEvent) => {
      e.stopPropagation();
      addToCart(product, product.sizes?.[0] || null);
      setAddedFeedback(true);
      setTimeout(() => setAddedFeedback(false), 1800);
    };

    const handleWishlist = (e: React.MouseEvent) => {
      e.stopPropagation();
      toggle(product.id);
    };

    if (viewMode === "list") {
      return (
        <div
          className="product-card fade-up"
          onClick={() => onSelectProduct?.(product)}
          style={{
            display: "flex",
            gap: "20px",
            background: T.surface,
            borderRadius: T.radiusLg,
            border: `1px solid ${T.border}`,
            overflow: "hidden",
            cursor: "pointer",
            padding: "0",
          }}
        >
          <LazyImage
            src={product.image}
            alt={product.name}
            style={{ width: "160px", height: "140px", flexShrink: 0 }}
          />
          <div
            style={{
              flex: 1,
              padding: "20px 20px 20px 0",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <div>
                  {product.badge && (
                    <Badge color={BADGE_COLORS[product.badge as keyof typeof BADGE_COLORS]}>
                      {product.badge}
                    </Badge>
                  )}
                  <div style={{ fontSize: "16px", fontWeight: "500", marginTop: "6px" }}>
                    {product.name}
                  </div>
                  <div style={{ fontSize: "12px", color: T.textMuted, marginTop: "2px" }}>
                    {product.category}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "20px", fontWeight: "600", color: T.gold }}>
                    {fmt(product.price)}
                  </div>
                  {product.originalPrice && (
                    <div
                      style={{
                        fontSize: "13px",
                        color: T.textFaint,
                        textDecoration: "line-through",
                      }}
                    >
                      {fmt(product.originalPrice)}
                    </div>
                  )}
                </div>
              </div>
              <StarRating rating={product.rating} reviews={product.reviews} />
              <p
                style={{
                  color: T.textMuted,
                  fontSize: "13px",
                  marginTop: "8px",
                  lineHeight: 1.5,
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {product.description}
              </p>
            </div>
            <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
              <Button onClick={handleAddToCart} size="sm" style={{ minWidth: "120px" }}>
                {addedFeedback ? (
                  <>
                    <Check size={14} /> Added!
                  </>
                ) : (
                  <>
                    <Plus size={14} /> Add to Cart
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleWishlist}
                style={{
                  padding: "8px",
                  borderColor: wishlisted ? T.danger : undefined,
                }}
              >
                <Heart
                  size={14}
                  fill={wishlisted ? "#dc2626" : "none"}
                  color={wishlisted ? T.danger : T.text}
                />
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div
        className="product-card fade-up"
        onClick={() => onSelectProduct?.(product)}
        style={{
          background: T.surface,
          borderRadius: T.radiusLg,
          border: `1px solid ${T.border}`,
          overflow: "hidden",
          cursor: "pointer",
          position: "relative",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Badges */}
        <div
          style={{
            position: "absolute",
            top: "12px",
            left: "12px",
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
            gap: "4px",
          }}
        >
          {product.badge && (
            <Badge color={BADGE_COLORS[product.badge as keyof typeof BADGE_COLORS]}>{product.badge}</Badge>
          )}
          {discount > 0 && <Badge color={T.danger}>-{discount}%</Badge>}
        </div>

        {/* Wishlist btn */}
        <button
          onClick={handleWishlist}
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            zIndex: 2,
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            background: "rgba(12,12,14,0.7)",
            backdropFilter: "blur(8px)",
            border: `1px solid ${T.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            transition: "all 0.2s",
          }}
        >
          <Heart
            size={14}
            fill={wishlisted ? "#dc2626" : "none"}
            color={wishlisted ? T.danger : T.text}
          />
        </button>

        {/* Image */}
        <LazyImage
          src={product.image}
          alt={product.name}
          style={{ height: "240px" }}
        />

        {/* Info */}
        <div
          style={{
            padding: "16px",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: "8px",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: "11px",
                  color: T.textMuted,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  marginBottom: "4px",
                }}
              >
                {product.category}
              </div>
              <div style={{ fontWeight: "500", fontSize: "14px", lineHeight: 1.3 }}>
                {product.name}
              </div>
            </div>
            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <div style={{ fontSize: "16px", fontWeight: "600", color: T.gold }}>
                {fmt(product.price)}
              </div>
              {product.originalPrice && (
                <div
                  style={{
                    fontSize: "11px",
                    color: T.textFaint,
                    textDecoration: "line-through",
                  }}
                >
                  {fmt(product.originalPrice)}
                </div>
              )}
            </div>
          </div>
          <StarRating rating={product.rating} reviews={product.reviews} />
          <div style={{ marginTop: "auto", paddingTop: "12px" }}>
            <Button
              onClick={handleAddToCart}
              fullWidth
              style={{
                background: addedFeedback
                  ? `linear-gradient(135deg,${T.success},#15803d)`
                  : undefined,
              }}
            >
              {addedFeedback ? (
                <>
                  <Check size={14} /> Added to Cart
                </>
              ) : (
                <>
                  <ShoppingCart size={14} /> Add to Cart
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    );
  }
);

ProductCard.displayName = "ProductCard";
