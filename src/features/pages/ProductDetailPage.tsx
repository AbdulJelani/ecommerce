import React, { useState, useContext } from "react";
import {
  Truck,
  Shield,
  Zap,
  ChevronRight,
  Minus,
  Plus,
  ShoppingCart,
  Check,
  Heart,
  ArrowLeft,
  Star,
} from "lucide-react";
import { T, BADGE_COLORS, MOCK_PRODUCTS } from "../../shared/utils/constants";
import { Button } from "../../shared/components/Button";
import { Badge, StarRating, LazyImage, Divider } from "../../shared/components";
import { useCart, useWishlist } from "../../shared/hooks";
import { fmt, calculateDiscount } from "../../shared/utils/helpers";
import { StoreContext } from "../../app/store";
import { ProductCard } from "../../features/sections/ProductCard";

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

interface ProductDetailPageProps {
  product: Product;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
}) => {
  const store = useContext(StoreContext);
  if (!store) return null;

  const { dispatch } = store;
  const { addToCart } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || null);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState("description");
  const wishlisted = isWishlisted(product.id);
  const discount = calculateDiscount(product.price, product.originalPrice);
  const related = MOCK_PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addToCart(product, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "32px 24px" }}>
      {/* Breadcrumb */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginBottom: "32px",
          fontSize: "12px",
          color: T.textMuted,
        }}
      >
        <button
          onClick={() =>
            dispatch({
              type: "ui/set",
              payload: { page: "listing", selectedProduct: null },
            })
          }
          style={{
            background: "none",
            border: "none",
            color: T.textMuted,
            cursor: "pointer",
          }}
        >
          Shop
        </button>
        <ChevronRight size={12} />
        <span>{product.category}</span>
        <ChevronRight size={12} />
        <span style={{ color: T.text }}>{product.name}</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px" }}>
        {/* Image */}
        <div className="fade-in" style={{ position: "relative" }}>
          <div
            style={{
              borderRadius: T.radiusLg,
              overflow: "hidden",
              border: `1px solid ${T.border}`,
              aspectRatio: "4/3",
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          {product.badge && (
            <div style={{ position: "absolute", top: "16px", left: "16px" }}>
              <Badge color={BADGE_COLORS[product.badge as keyof typeof BADGE_COLORS]}>
                {product.badge}
              </Badge>
            </div>
          )}
          {discount > 0 && (
            <div style={{ position: "absolute", top: "16px", right: "16px" }}>
              <Badge color={T.danger}>-{discount}% OFF</Badge>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="fade-up">
          <div
            style={{
              fontSize: "12px",
              letterSpacing: "0.1em",
              color: T.textMuted,
              textTransform: "uppercase",
              marginBottom: "8px",
            }}
          >
            {product.category}
          </div>
          <h1
            className="serif"
            style={{
              fontSize: "clamp(24px,3vw,40px)",
              fontWeight: "400",
              lineHeight: 1.2,
              marginBottom: "16px",
            }}
          >
            {product.name}
          </h1>
          <StarRating rating={product.rating} reviews={product.reviews} />

          {/* Price */}
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "12px",
              margin: "20px 0",
            }}
          >
            <span style={{ fontSize: "32px", fontWeight: "600", color: T.gold }}>
              {fmt(product.price)}
            </span>
            {product.originalPrice && (
              <span
                style={{
                  fontSize: "18px",
                  color: T.textFaint,
                  textDecoration: "line-through",
                }}
              >
                {fmt(product.originalPrice)}
              </span>
            )}
          </div>

          <Divider style={{ margin: "20px 0" }} />

          {/* Colors */}
          {product.colors && product.colors.length > 0 && (
            <div style={{ marginBottom: "20px" }}>
              <div
                style={{
                  fontSize: "11px",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: T.textMuted,
                  marginBottom: "10px",
                }}
              >
                Color
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                {product.colors!.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      background: c,
                      border: `2px solid ${
                        selectedColor === c ? T.gold : T.border
                      }`,
                      cursor: "pointer",
                      transition: "border 0.2s",
                      boxShadow:
                        selectedColor === c
                          ? `0 0 0 2px ${T.bg},0 0 0 4px ${T.gold}`
                          : undefined,
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Sizes */}
          {product.sizes && product.sizes.length > 0 &&
            product.sizes[0] !== "ONE SIZE" && (
              <div style={{ marginBottom: "24px" }}>
                <div
                  style={{
                    fontSize: "11px",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: T.textMuted,
                    marginBottom: "10px",
                  }}
                >
                  Size
                </div>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                  }}
                >
                  {product.sizes!.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      style={{
                        minWidth: "44px",
                        padding: "8px 12px",
                        borderRadius: T.radius,
                        background:
                          selectedSize === s ? T.gold : T.surface,
                        color: selectedSize === s ? "#0c0c0e" : T.text,
                        border: `1.5px solid ${
                          selectedSize === s ? T.gold : T.border
                        }`,
                        cursor: "pointer",
                        fontSize: "12px",
                        fontWeight: "500",
                        transition: "all 0.2s",
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

          {/* Qty + Add */}
          <div style={{ display: "flex", gap: "12px", marginBottom: "20px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                border: `1.5px solid ${T.border}`,
                borderRadius: T.radius,
                overflow: "hidden",
              }}
            >
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                style={{
                  padding: "12px 16px",
                  background: "none",
                  border: "none",
                  color: T.text,
                  cursor: "pointer",
                }}
              >
                <Minus size={14} />
              </button>
              <span
                style={{
                  padding: "0 16px",
                  fontSize: "14px",
                  fontWeight: "500",
                  minWidth: "40px",
                  textAlign: "center",
                }}
              >
                {qty}
              </span>
              <button
                onClick={() =>
                  setQty((q) => Math.min(product.stock, q + 1))
                }
                style={{
                  padding: "12px 16px",
                  background: "none",
                  border: "none",
                  color: T.text,
                  cursor: "pointer",
                }}
              >
                <Plus size={14} />
              </button>
            </div>
            <Button
              onClick={handleAdd}
              size="lg"
              style={{
                flex: 1,
                background: added
                  ? `linear-gradient(135deg,${T.success},#15803d)`
                  : undefined,
              }}
            >
              {added ? (
                <>
                  <Check size={16} /> Added to Cart!
                </>
              ) : (
                <>
                  <ShoppingCart size={16} /> Add to Cart
                </>
              )}
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => toggle(product.id)}
              style={{
                padding: "16px",
                borderColor: wishlisted ? T.danger : undefined,
              }}
            >
              <Heart
                size={18}
                fill={wishlisted ? "#dc2626" : "none"}
                color={wishlisted ? T.danger : T.text}
              />
            </Button>
          </div>

          {/* Trust signals */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "12px",
              marginBottom: "24px",
            }}
          >
            {[
              { icon: <Truck size={16} />, label: "Free shipping" },
              { icon: <Shield size={16} />, label: "2-year warranty" },
              { icon: <Zap size={16} />, label: "Same-day dispatch" },
            ].map(({ icon, label }) => (
              <div
                key={label}
                style={{
                  padding: "12px",
                  background: T.surface,
                  borderRadius: T.radius,
                  border: `1px solid ${T.border}`,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    color: T.gold,
                    display: "flex",
                    justifyContent: "center",
                    marginBottom: "4px",
                  }}
                >
                  {icon}
                </div>
                <div style={{ fontSize: "11px", color: T.textMuted }}>
                  {label}
                </div>
              </div>
            ))}
          </div>

          {/* Stock indicator */}
          <div
            style={{
              fontSize: "12px",
              color: product.stock < 15 ? T.danger : T.success,
            }}
          >
            {product.stock < 15
              ? `⚡ Only ${product.stock} left in stock!`
              : `✓ In stock (${product.stock} available)`}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ marginTop: "60px" }}>
        <div
          style={{
            display: "flex",
            borderBottom: `1px solid ${T.border}`,
            gap: "32px",
            marginBottom: "32px",
          }}
        >
          {["description", "specs", "reviews"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: "none",
                border: "none",
                padding: "12px 0",
                borderBottom: `2px solid ${
                  activeTab === tab ? T.gold : "transparent"
                }`,
                color: activeTab === tab ? T.text : T.textMuted,
                cursor: "pointer",
                fontSize: "13px",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                fontWeight: "500",
                transition: "all 0.2s",
                marginBottom: "-1px",
              }}
            >
              {tab}
            </button>
          ))}
        </div>
        {activeTab === "description" && (
          <p
            style={{
              color: T.textMuted,
              lineHeight: 1.8,
              maxWidth: "700px",
              fontSize: "15px",
            }}
          >
            {product.description}
          </p>
        )}
        {activeTab === "specs" && (
          <div style={{ maxWidth: "500px" }}>
            {[
              ["Category", product.category],
              ["Rating", `${product.rating}/5`],
              ["Stock", `${product.stock} units`],
              ["Colors", product.colors?.length || "N/A"],
              ["Sizes", product.sizes?.join(", ") || "N/A"],
            ].map(([k, v]) => (
              <div
                key={k}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "12px 0",
                  borderBottom: `1px solid ${T.border}`,
                  fontSize: "14px",
                }}
              >
                <span style={{ color: T.textMuted }}>{k}</span>
                <span>{v}</span>
              </div>
            ))}
          </div>
        )}
        {activeTab === "reviews" && (
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "24px",
                marginBottom: "32px",
              }}
            >
              <div style={{ textAlign: "center" }}>
                <div
                  className="serif"
                  style={{
                    fontSize: "64px",
                    color: T.gold,
                    lineHeight: 1,
                  }}
                >
                  {product.rating}
                </div>
                <StarRating
                  rating={product.rating}
                  reviews={product.reviews}
                />
                <div
                  style={{
                    fontSize: "12px",
                    color: T.textMuted,
                    marginTop: "4px",
                  }}
                >
                  Based on {product.reviews.toLocaleString()} reviews
                </div>
              </div>
              <div style={{ flex: 1 }}>
                {[5, 4, 3, 2, 1].map((n) => {
                  const pct =
                    n === 5 ? 65 : n === 4 ? 22 : n === 3 ? 8 : n === 2 ? 3 : 2;
                  return (
                    <div
                      key={n}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        marginBottom: "6px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "12px",
                          color: T.textMuted,
                          width: "12px",
                        }}
                      >
                        {n}
                      </span>
                      <Star size={10} fill={T.gold} color={T.gold} />
                      <div
                        style={{
                          flex: 1,
                          height: "6px",
                          background: T.border,
                          borderRadius: "3px",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: `${pct}%`,
                            height: "100%",
                            background: `linear-gradient(90deg,${T.gold},${T.accent})`,
                            borderRadius: "3px",
                          }}
                        />
                      </div>
                      <span
                        style={{
                          fontSize: "11px",
                          color: T.textMuted,
                          width: "32px",
                        }}
                      >
                        {pct}%
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div style={{ marginTop: "60px" }}>
          <h2
            className="serif"
            style={{
              fontSize: "28px",
              fontWeight: "400",
              marginBottom: "24px",
            }}
          >
            You may also like
          </h2>
          <div
            className="stagger"
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill,minmax(260px,1fr))",
              gap: "20px",
            }}
          >
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
