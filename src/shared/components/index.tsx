import React, { memo } from "react";
import { T, BADGE_COLORS } from "../utils/constants";
import { Star } from "lucide-react";
import { useIntersectionObserver } from "../hooks";

interface BadgeProps {
  children: React.ReactNode;
  color?: string;
}

export const Badge = memo(({ children, color }: BadgeProps) => (
  <span
    style={{
      display: "inline-block",
      padding: "3px 10px",
      borderRadius: "2px",
      background: color || T.gold,
      color: color ? "#fff" : "#0c0c0e",
      fontSize: "10px",
      fontWeight: "600",
      letterSpacing: "0.08em",
    }}
  >
    {children}
  </span>
));

Badge.displayName = "Badge";

interface StarRatingProps {
  rating: number;
  reviews: number;
}

export const StarRating = memo(({ rating, reviews }: StarRatingProps) => (
  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
    <div style={{ display: "flex", gap: "2px" }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={12}
          fill={i <= Math.round(rating) ? T.gold : "none"}
          color={i <= Math.round(rating) ? T.gold : T.textFaint}
        />
      ))}
    </div>
    <span style={{ fontSize: "12px", color: T.textMuted }}>
      {rating} ({reviews.toLocaleString()})
    </span>
  </div>
));

StarRating.displayName = "StarRating";

interface SkeletonProps {
  width?: string;
  height?: string;
  radius?: string;
}

export const Skeleton = ({
  width = "100%",
  height = "20px",
  radius = "4px",
}: SkeletonProps) => (
  <div
    style={{
      width,
      height,
      borderRadius: radius,
      background: `linear-gradient(90deg,${T.surface} 25%,${T.surfaceHover} 50%,${T.surface} 75%)`,
      backgroundSize: "200% 100%",
      animation: "shimmer 1.5s infinite",
    }}
  />
);

interface LazyImageProps {
  src: string;
  alt: string;
  style?: React.CSSProperties;
}

export const LazyImage = memo(({ src, alt, style = {} }: LazyImageProps) => {
  const [ref, isIntersecting] = useIntersectionObserver();
  const [loaded, setLoaded] = React.useState(false);

  return (
    <div
      ref={ref as any}
      style={{ position: "relative", overflow: "hidden", ...style }}
    >
      {!loaded && (
        <div style={{ position: "absolute", inset: 0 }}>
          <Skeleton width="100%" height="100%" radius="0" />
        </div>
      )}
      {isIntersecting && (
        <img
          src={src}
          alt={alt}
          onLoad={() => setLoaded(true)}
          className="img-lazy"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: loaded ? 1 : 0,
          }}
        />
      )}
    </div>
  );
});

LazyImage.displayName = "LazyImage";

interface DividerProps {
  style?: React.CSSProperties;
}

export const Divider = ({ style = {} }: DividerProps) => (
  <div style={{ height: "1px", background: T.border, ...style }} />
);

interface InputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  icon?: React.ReactNode;
  style?: React.CSSProperties;
}

export const Input = ({
  value,
  onChange,
  placeholder,
  icon,
  style = {},
}: InputProps) => (
  <div style={{ position: "relative", ...style }}>
    {icon && (
      <div
        style={{
          position: "absolute",
          left: "12px",
          top: "50%",
          transform: "translateY(-50%)",
          color: T.textMuted,
        }}
      >
        {icon}
      </div>
    )}
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        width: "100%",
        background: T.surface,
        border: `1.5px solid ${T.border}`,
        borderRadius: T.radius,
        padding: `10px ${icon ? "36px" : "14px"} 10px ${icon ? "36px" : "14px"}`,
        color: T.text,
        fontSize: "13px",
        outline: "none",
        transition: "border 0.2s",
      }}
      onFocus={(e) => (e.target.style.borderColor = T.gold)}
      onBlur={(e) => (e.target.style.borderColor = T.border)}
    />
  </div>
);
