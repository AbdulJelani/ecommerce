import React, { useContext } from "react";
import {
  ShoppingCart,
  X,
  Plus,
  Minus,
  Trash2,
  CreditCard,
} from "lucide-react";
import { T } from "../../shared/utils/constants";
import { Button } from "../../shared/components/Button";
import { Divider } from "../../shared/components";
import { useCart } from "../../shared/hooks";
import { fmt } from "../../shared/utils/helpers";
import { StoreContext } from "../../app/store";

export const CartDrawer: React.FC = () => {
  const store = useContext(StoreContext);
  if (!store) return null;

  const { state, dispatch } = store;
  const { cart, cartTotal, removeFromCart, updateQty } = useCart();
  const shipping = cartTotal > 200 ? 0 : 18;
  const tax = cartTotal * 0.08;

  if (!state.ui.cartOpen) return null;

  return (
    <>
      <div
        className="overlay"
        onClick={() =>
          dispatch({ type: "ui/set", payload: { cartOpen: false } })
        }
      />
      <div
        className="slide-right"
        style={{
          position: "fixed",
          right: 0,
          top: 0,
          bottom: 0,
          width: "420px",
          background: T.bg,
          borderLeft: `1px solid ${T.border}`,
          zIndex: 51,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "24px",
            borderBottom: `1px solid ${T.border}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <h2
              className="serif"
              style={{ fontSize: "22px", fontWeight: "400" }}
            >
              Your Cart
            </h2>
            <div style={{ fontSize: "12px", color: T.textMuted }}>
              {cart.length} item{cart.length !== 1 ? "s" : ""}
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() =>
              dispatch({ type: "ui/set", payload: { cartOpen: false } })
            }
            style={{ padding: "8px" }}
          >
            <X size={18} />
          </Button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflow: "auto", padding: "16px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 20px" }}>
              <ShoppingCart
                size={48}
                color={T.textFaint}
                style={{ margin: "0 auto 16px" }}
              />
              <div
                className="serif"
                style={{ fontSize: "20px", color: T.textMuted }}
              >
                Your cart is empty
              </div>
              <Button
                onClick={() =>
                  dispatch({ type: "ui/set", payload: { cartOpen: false } })
                }
                style={{ marginTop: "20px" }}
              >
                Start Shopping
              </Button>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {cart.map((item, idx) => (
                <div
                  key={`${item.id}-${item.selectedSize}-${idx}`}
                  style={{
                    display: "flex",
                    gap: "12px",
                    padding: "16px",
                    background: T.surface,
                    borderRadius: T.radiusLg,
                    border: `1px solid ${T.border}`,
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: "80px",
                      height: "80px",
                      objectFit: "cover",
                      borderRadius: T.radius,
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontWeight: "500",
                        fontSize: "13px",
                        marginBottom: "2px",
                      }}
                    >
                      {item.name}
                    </div>
                    {item.selectedSize && (
                      <div style={{ fontSize: "11px", color: T.textMuted }}>
                        Size: {item.selectedSize}
                      </div>
                    )}
                    <div
                      style={{
                        color: T.gold,
                        fontWeight: "600",
                        fontSize: "14px",
                        margin: "6px 0",
                      }}
                    >
                      {fmt(item.price)}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          border: `1px solid ${T.border}`,
                          borderRadius: T.radius,
                          overflow: "hidden",
                        }}
                      >
                        <button
                          onClick={() =>
                            item.quantity === 1
                              ? removeFromCart(item.id, item.selectedSize)
                              : updateQty(
                                  item.id,
                                  item.selectedSize,
                                  item.quantity - 1
                                )
                          }
                          style={{
                            padding: "4px 8px",
                            background: "none",
                            border: "none",
                            color: T.text,
                            cursor: "pointer",
                          }}
                        >
                          {item.quantity === 1 ? (
                            <Trash2 size={12} color={T.danger} />
                          ) : (
                            <Minus size={12} />
                          )}
                        </button>
                        <span style={{ padding: "0 10px", fontSize: "13px" }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQty(
                              item.id,
                              item.selectedSize,
                              item.quantity + 1
                            )
                          }
                          style={{
                            padding: "4px 8px",
                            background: "none",
                            border: "none",
                            color: T.text,
                            cursor: "pointer",
                          }}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span style={{ fontSize: "12px", color: T.textMuted }}>
                        = {fmt(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      removeFromCart(item.id, item.selectedSize)
                    }
                    style={{
                      background: "none",
                      border: "none",
                      color: T.textFaint,
                      cursor: "pointer",
                      alignSelf: "flex-start",
                      padding: "4px",
                    }}
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Summary + checkout */}
        {cart.length > 0 && (
          <div style={{ padding: "20px", borderTop: `1px solid ${T.border}` }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                marginBottom: "16px",
                fontSize: "13px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <span style={{ color: T.textMuted }}>Subtotal</span>
                <span>{fmt(cartTotal)}</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <span style={{ color: T.textMuted }}>Shipping</span>
                <span
                  style={{
                    color: shipping === 0 ? T.success : T.text,
                  }}
                >
                  {shipping === 0 ? "FREE" : fmt(shipping)}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <span style={{ color: T.textMuted }}>Tax (8%)</span>
                <span>{fmt(tax)}</span>
              </div>
              {shipping > 0 && (
                <div
                  style={{
                    fontSize: "11px",
                    color: T.textMuted,
                    padding: "8px",
                    background: T.surface,
                    borderRadius: T.radius,
                  }}
                >
                  Add {fmt(200 - cartTotal)} more for free shipping!
                </div>
              )}
              <Divider />
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontWeight: "600",
                  fontSize: "16px",
                }}
              >
                <span>Total</span>
                <span style={{ color: T.gold }}>
                  {fmt(cartTotal + shipping + tax)}
                </span>
              </div>
            </div>
            <Button
              fullWidth
              size="lg"
              onClick={() => {
                dispatch({
                  type: "ui/set",
                  payload: { cartOpen: false, page: "checkout" },
                });
              }}
            >
              <CreditCard size={16} /> Proceed to Checkout
            </Button>
            <button
              onClick={() => dispatch({ type: "cart/clear" })}
              style={{
                display: "block",
                margin: "12px auto 0",
                background: "none",
                border: "none",
                color: T.textFaint,
                cursor: "pointer",
                fontSize: "12px",
              }}
            >
              Clear cart
            </button>
          </div>
        )}
      </div>
    </>
  );
};
