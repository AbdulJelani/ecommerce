import React from "react";
import { T } from "../../shared/utils/constants";
import { Divider } from "../../shared/components";

export const Footer: React.FC = () => (
  <footer
    style={{
      borderTop: `1px solid ${T.border}`,
      padding: "48px 24px 32px",
      marginTop: "60px",
    }}
  >
    <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))",
          gap: "32px",
          marginBottom: "40px",
        }}
      >
        <div>
          <div
            className="serif"
            style={{
              fontSize: "22px",
              fontWeight: "300",
              letterSpacing: "0.15em",
              marginBottom: "8px",
            }}
          >
            LUXE
          </div>
          <p style={{ fontSize: "12px", color: T.textMuted, lineHeight: 1.7 }}>
            Curating premium products for the discerning customer since 2020.
          </p>
        </div>
        {[
          ["Shop", ["New Arrivals", "Best Sellers", "Sale", "All Products"]],
          ["Support", ["Contact Us", "FAQ", "Shipping", "Returns"]],
          ["Company", ["About", "Blog", "Careers", "Press"]],
        ].map(([heading, links]) => (
          <div key={heading as string}>
            <div
              style={{
                fontSize: "11px",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: T.textMuted,
                marginBottom: "12px",
                fontWeight: "500",
              }}
            >
              {heading}
            </div>
            {(links as string[]).map((l) => (
              <div
                key={l}
                style={{
                  fontSize: "13px",
                  color: T.textFaint,
                  marginBottom: "8px",
                  cursor: "pointer",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = T.text)}
                onMouseLeave={(e) => (e.currentTarget.style.color = T.textFaint)}
              >
                {l}
              </div>
            ))}
          </div>
        ))}
      </div>
      <Divider />
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingTop: "24px",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div style={{ fontSize: "12px", color: T.textFaint }}>
          © 2025 LUXE Commerce. All rights reserved.
        </div>
        <div style={{ display: "flex", gap: "16px" }}>
          {["Privacy", "Terms", "Cookies"].map((l) => (
            <span
              key={l}
              style={{ fontSize: "12px", color: T.textFaint, cursor: "pointer" }}
            >
              {l}
            </span>
          ))}
        </div>
      </div>
    </div>
  </footer>
);
