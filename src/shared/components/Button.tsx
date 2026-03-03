import React, { memo } from "react";
import { T } from "../../shared/utils/constants";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: "primary" | "ghost" | "outline" | "danger";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  fullWidth?: boolean;
  style?: React.CSSProperties;
  className?: string;
}

export const Button = memo(
  ({
    children,
    onClick,
    variant = "primary",
    size = "md",
    disabled = false,
    fullWidth = false,
    style = {},
    className = "",
  }: ButtonProps) => {
    const base: React.CSSProperties = {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "8px",
      borderRadius: T.radius,
      fontFamily: "'DM Sans',sans-serif",
      fontWeight: "500",
      cursor: disabled ? "not-allowed" : "pointer",
      border: "none",
      transition: "all 0.2s ease",
      width: fullWidth ? "100%" : "auto",
      opacity: disabled ? 0.5 : 1,
      letterSpacing: "0.03em",
      padding:
        size === "sm"
          ? "8px 16px"
          : size === "lg"
            ? "16px 32px"
            : "12px 24px",
      fontSize:
        size === "sm"
          ? "12px"
          : size === "lg"
            ? "15px"
            : "13px",
    };

    const variants: Record<string, React.CSSProperties> = {
      primary: {
        background: `linear-gradient(135deg,${T.gold},${T.accent})`,
        color: "#0c0c0e",
      },
      ghost: { background: "transparent", color: T.text },
      outline: {
        background: "transparent",
        color: T.text,
        border: `1.5px solid ${T.borderLight}`,
      },
      danger: {
        background: "transparent",
        color: T.danger,
        border: `1.5px solid ${T.danger}`,
      },
    };

    return (
      <button
        onClick={onClick}
        disabled={disabled}
        className={`btn-primary ${className}`}
        style={{ ...base, ...variants[variant], ...style }}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
