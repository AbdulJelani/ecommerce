import React, { useState, useContext } from "react";
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Shield,
  CreditCard,
} from "lucide-react";
import { T, CHECKOUT_STEPS } from "../../shared/utils/constants";
import { Button } from "../../shared/components/Button";
import { Divider } from "../../shared/components";
import { useCart } from "../../shared/hooks";
import { fmt } from "../../shared/utils/helpers";
import { StoreContext } from "../../app/store";

interface CheckoutForm {
  name: string;
  email: string;
  address: string;
  city: string;
  zip: string;
  country: string;
  card: string;
  expiry: string;
  cvv: string;
  cardName: string;
}

export const CheckoutPage: React.FC = () => {
  const store = useContext(StoreContext);
  if (!store) return null;

  const { dispatch } = store;
  const { cart, cartTotal } = useCart();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<CheckoutForm>({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    country: "US",
    card: "",
    expiry: "",
    cvv: "",
    cardName: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [orderPlaced, setOrderPlaced] = useState(false);
  const shipping = cartTotal > 200 ? 0 : 18;
  const tax = cartTotal * 0.08;
  const total = cartTotal + shipping + tax;

  const update = (field: keyof CheckoutForm, value: string) =>
    setForm((f) => ({ ...f, [field]: value }));

  const validateStep = (): boolean => {
    const e: Record<string, string> = {};
    if (step === 0) {
      if (!form.name) e.name = "Required";
      if (!form.email || !form.email.includes("@"))
        e.email = "Valid email required";
      if (!form.address) e.address = "Required";
      if (!form.city) e.city = "Required";
      if (!form.zip) e.zip = "Required";
    }
    if (step === 1) {
      if (!form.card || form.card.replace(/\s/g, "").length < 16)
        e.card = "Valid card number required";
      if (!form.expiry) e.expiry = "Required";
      if (!form.cvv || form.cvv.length < 3) e.cvv = "3 digits required";
      if (!form.cardName) e.cardName = "Required";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (!validateStep()) return;
    if (step < 2) setStep((s) => s + 1);
    else {
      setOrderPlaced(true);
      dispatch({ type: "cart/clear" });
    }
  };

  const Field = ({
    label,
    field,
    placeholder,
    type = "text",
    half = false,
  }: {
    label: string;
    field: keyof CheckoutForm;
    placeholder: string;
    type?: string;
    half?: boolean;
  }) => (
    <div style={{ flex: half ? "0 0 calc(50% - 6px)" : "1 0 100%" }}>
      <label
        style={{
          display: "block",
          fontSize: "11px",
          color: T.textMuted,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginBottom: "6px",
        }}
      >
        {label}
      </label>
      <input
        value={form[field]}
        onChange={(e) => update(field, e.target.value)}
        placeholder={placeholder}
        type={type}
        style={{
          width: "100%",
          background: T.surface,
          border: `1.5px solid ${errors[field] ? T.danger : T.border}`,
          borderRadius: T.radius,
          padding: "11px 14px",
          color: T.text,
          fontSize: "13px",
          outline: "none",
        }}
        onFocus={(e) => (e.target.style.borderColor = T.gold)}
        onBlur={(e) =>
          (e.target.style.borderColor = errors[field] ? T.danger : T.border)
        }
      />
      {errors[field] && (
        <div style={{ fontSize: "11px", color: T.danger, marginTop: "4px" }}>
          {errors[field]}
        </div>
      )}
    </div>
  );

  if (orderPlaced) {
    return (
      <div
        style={{
          maxWidth: "600px",
          margin: "80px auto",
          textAlign: "center",
          padding: "40px",
        }}
      >
        <div
          className="scale-in"
          style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            background: `linear-gradient(135deg,${T.success},#15803d)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 24px",
          }}
        >
          <Check size={40} color="#fff" />
        </div>
        <h1
          className="serif"
          style={{
            fontSize: "40px",
            fontWeight: "300",
            marginBottom: "12px",
          }}
        >
          Order Confirmed!
        </h1>
        <p
          style={{
            color: T.textMuted,
            lineHeight: 1.7,
            marginBottom: "32px",
          }}
        >
          Thank you for your order. We've sent a confirmation to {form.email}.
          Your order will be dispatched within 24 hours.
        </p>
        <div
          style={{
            background: T.surface,
            borderRadius: T.radiusLg,
            padding: "24px",
            border: `1px solid ${T.border}`,
            marginBottom: "32px",
          }}
        >
          <div
            className="mono"
            style={{
              fontSize: "14px",
              color: T.gold,
              letterSpacing: "0.1em",
            }}
          >
            ORDER #LX-{Math.random().toString(36).substr(2, 8).toUpperCase()}
          </div>
          <div
            style={{
              marginTop: "12px",
              fontSize: "13px",
              color: T.textMuted,
            }}
          >
            Estimated delivery:{" "}
            {new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString(
              "en-US",
              {
                weekday: "long",
                month: "long",
                day: "numeric",
              }
            )}
          </div>
        </div>
        <Button
          onClick={() =>
            dispatch({ type: "ui/set", payload: { page: "listing" } })
          }
        >
          Continue Shopping
        </Button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "32px 24px" }}>
      <button
        onClick={() =>
          dispatch({
            type: "ui/set",
            payload: { page: "listing", cartOpen: false },
          })
        }
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          background: "none",
          border: "none",
          color: T.textMuted,
          cursor: "pointer",
          marginBottom: "32px",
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
          marginBottom: "32px",
        }}
      >
        Checkout
      </h1>

      {/* Step indicator */}
      <div style={{ display: "flex", gap: "0", marginBottom: "40px" }}>
        {CHECKOUT_STEPS.map((s, i) => (
          <div key={s} style={{ flex: 1, display: "flex", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                  fontWeight: "600",
                  background: i < step ? T.success : i === step ? T.gold : T.surface,
                  color: i <= step ? "#0c0c0e" : T.textMuted,
                  border: `2px solid ${
                    i < step ? T.success : i === step ? T.gold : T.border
                  }`,
                }}
              >
                {i < step ? <Check size={14} /> : i + 1}
              </div>
              <span
                style={{
                  fontSize: "11px",
                  color: i === step ? T.text : T.textMuted,
                  fontWeight: i === step ? "500" : "400",
                }}
              >
                {s}
              </span>
            </div>
            {i < 2 && (
              <div
                style={{
                  flex: 1,
                  height: "2px",
                  background: i < step ? T.gold : T.border,
                  margin: "0 8px",
                  marginBottom: "20px",
                }}
              />
            )}
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "40px" }}>
        {/* Form */}
        <div>
          {step === 0 && (
            <div className="fade-up">
              <h2
                className="serif"
                style={{
                  fontSize: "24px",
                  fontWeight: "400",
                  marginBottom: "24px",
                }}
              >
                Shipping Information
              </h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <Field
                  label="Full Name"
                  field="name"
                  placeholder="John Doe"
                />
                <Field
                  label="Email"
                  field="email"
                  placeholder="john@example.com"
                  type="email"
                />
                <Field
                  label="Address"
                  field="address"
                  placeholder="123 Main Street"
                />
                <Field
                  label="City"
                  field="city"
                  placeholder="New York"
                  half
                />
                <Field
                  label="ZIP Code"
                  field="zip"
                  placeholder="10001"
                  half
                />
              </div>
            </div>
          )}
          {step === 1 && (
            <div className="fade-up">
              <h2
                className="serif"
                style={{
                  fontSize: "24px",
                  fontWeight: "400",
                  marginBottom: "24px",
                }}
              >
                Payment Details
              </h2>
              <div
                style={{
                  padding: "16px",
                  background: T.surface,
                  borderRadius: T.radius,
                  border: `1px solid ${T.border}`,
                  marginBottom: "20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <Shield size={14} color={T.success} />
                <span style={{ fontSize: "12px", color: T.textMuted }}>
                  Your payment info is encrypted with 256-bit SSL
                </span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <Field
                  label="Card Number"
                  field="card"
                  placeholder="4242 4242 4242 4242"
                />
                <Field
                  label="Cardholder Name"
                  field="cardName"
                  placeholder="John Doe"
                />
                <Field
                  label="Expiry Date"
                  field="expiry"
                  placeholder="MM/YY"
                  half
                />
                <Field
                  label="CVV"
                  field="cvv"
                  placeholder="123"
                  half
                  type="password"
                />
              </div>
              <div style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
                {["visa", "mastercard", "amex", "paypal"].map((c) => (
                  <div
                    key={c}
                    style={{
                      padding: "6px 10px",
                      background: T.surface,
                      borderRadius: T.radius,
                      border: `1px solid ${T.border}`,
                      fontSize: "11px",
                      color: T.textMuted,
                    }}
                  >
                    {c.toUpperCase()}
                  </div>
                ))}
              </div>
            </div>
          )}
          {step === 2 && (
            <div className="fade-up">
              <h2
                className="serif"
                style={{
                  fontSize: "24px",
                  fontWeight: "400",
                  marginBottom: "24px",
                }}
              >
                Review Order
              </h2>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                {cart.map((item, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      gap: "12px",
                      padding: "16px",
                      background: T.surface,
                      borderRadius: T.radius,
                      border: `1px solid ${T.border}`,
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: "60px",
                        height: "60px",
                        objectFit: "cover",
                        borderRadius: T.radius,
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: "500", fontSize: "13px" }}>
                        {item.name}
                      </div>
                      {item.selectedSize && (
                        <div style={{ fontSize: "11px", color: T.textMuted }}>
                          Size: {item.selectedSize}
                        </div>
                      )}
                      <div style={{ fontSize: "12px", color: T.textMuted }}>
                        Qty: {item.quantity}
                      </div>
                    </div>
                    <div
                      style={{
                        fontWeight: "600",
                        color: T.gold,
                      }}
                    >
                      {fmt(item.price * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>
              <div
                style={{
                  marginTop: "20px",
                  padding: "16px",
                  background: T.surface,
                  borderRadius: T.radius,
                  border: `1px solid ${T.border}`,
                  fontSize: "13px",
                }}
              >
                <div style={{ color: T.textMuted, marginBottom: "4px" }}>
                  Shipping to:
                </div>
                <div>
                  {form.name} · {form.address}, {form.city} {form.zip}
                </div>
                <div
                  style={{
                    color: T.textMuted,
                    marginTop: "8px",
                    marginBottom: "4px",
                  }}
                >
                  Payment:
                </div>
                <div>
                  Card ending in{" "}
                  {form.card.replace(/\s/g, "").slice(-4) || "****"}
                </div>
              </div>
            </div>
          )}
          <div style={{ display: "flex", gap: "12px", marginTop: "32px" }}>
            {step > 0 && (
              <Button variant="outline" onClick={() => setStep((s) => s - 1)}>
                <ArrowLeft size={14} /> Back
              </Button>
            )}
            <Button onClick={handleNext} size="lg" style={{ flex: 1 }}>
              {step === 2 ? (
                <>
                  <Check size={16} /> Place Order
                </>
              ) : (
                <>
                  Continue <ChevronRight size={14} />
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Order summary */}
        <div
          style={{
            position: "sticky",
            top: "80px",
            alignSelf: "flex-start",
          }}
        >
          <div
            style={{
              background: T.surface,
              borderRadius: T.radiusLg,
              border: `1px solid ${T.border}`,
              padding: "24px",
            }}
          >
            <h3
              className="serif"
              style={{
                fontSize: "20px",
                fontWeight: "400",
                marginBottom: "20px",
              }}
            >
              Order Summary
            </h3>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                marginBottom: "16px",
              }}
            >
              {cart.slice(0, 3).map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                  }}
                >
                  <div style={{ position: "relative" }}>
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: "48px",
                        height: "48px",
                        objectFit: "cover",
                        borderRadius: T.radius,
                      }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        top: "-6px",
                        right: "-6px",
                        width: "18px",
                        height: "18px",
                        borderRadius: "50%",
                        background: T.gold,
                        color: "#0c0c0e",
                        fontSize: "10px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: "700",
                      }}
                    >
                      {item.quantity}
                    </span>
                  </div>
                  <div style={{ flex: 1, fontSize: "12px" }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: "13px", fontWeight: "500" }}>
                    {fmt(item.price * item.quantity)}
                  </div>
                </div>
              ))}
              {cart.length > 3 && (
                <div style={{ fontSize: "12px", color: T.textMuted }}>
                  +{cart.length - 3} more items
                </div>
              )}
            </div>
            <Divider style={{ margin: "16px 0" }} />
            {[
              ["Subtotal", fmt(cartTotal)],
              [
                "Shipping",
                shipping === 0 ? "FREE" : fmt(shipping),
              ],
              ["Tax", fmt(tax)],
            ].map(([k, v]) => (
              <div
                key={k}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "13px",
                  marginBottom: "8px",
                }}
              >
                <span style={{ color: T.textMuted }}>{k}</span>
                <span
                  style={{
                    color: k === "Shipping" && shipping === 0 ? T.success : T.text,
                  }}
                >
                  {v}
                </span>
              </div>
            ))}
            <Divider style={{ margin: "16px 0" }} />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontWeight: "600",
                fontSize: "16px",
              }}
            >
              <span>Total</span>
              <span style={{ color: T.gold }}>{fmt(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
