import React, { useContext } from "react";
import { ArrowLeft, Heart } from "lucide-react";
import { T, MOCK_PRODUCTS } from "../../shared/utils/constants";
import { Button } from "../../shared/components/Button";
import { ProductCard } from "../../features/sections/ProductCard";
import { StoreContext } from "../../app/store";

export const WishlistPage: React.FC = () => {
  const store = useContext(StoreContext);
  if (!store) return null;

  const { state, dispatch } = store;
  const wishlistProducts = MOCK_PRODUCTS.filter((p) =>
    state.wishlist.includes(p.id)
  );

  return (
    <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "32px 24px" }}>
      <button
        onClick={() =>
          dispatch({ type: "ui/set", payload: { page: "listing" } })
        }
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          background: "none",
          border: "none",
          color: T.textMuted,
          cursor: "pointer",
          marginBottom: "24px",
          fontSize: "13px",
        }}
      >
        <ArrowLeft size={14} /> Back to shop
      </button>
      <h1
        className="serif"
        style={{
          fontSize: "40px",
          fontWeight: "300",
          marginBottom: "8px",
        }}
      >
        Your <em>Wishlist</em>
      </h1>
      <p style={{ color: T.textMuted, marginBottom: "32px" }}>
        {wishlistProducts.length} saved item
        {wishlistProducts.length !== 1 ? "s" : ""}
      </p>
      {wishlistProducts.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px" }}>
          <Heart size={48} color={T.textFaint} style={{ margin: "0 auto 16px" }} />
          <div
            className="serif"
            style={{ fontSize: "24px", color: T.textMuted }}
          >
            Nothing saved yet
          </div>
          <Button
            onClick={() =>
              dispatch({ type: "ui/set", payload: { page: "listing" } })
            }
            style={{ marginTop: "20px" }}
          >
            Explore Collection
          </Button>
        </div>
      ) : (
        <div
          className="stagger"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))",
            gap: "20px",
          }}
        >
          {wishlistProducts.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onSelectProduct={(product) =>
                dispatch({
                  type: "ui/set",
                  payload: { page: "detail", selectedProduct: product },
                })
              }
            />
          ))}
        </div>
      )}
    </div>
  );
};
