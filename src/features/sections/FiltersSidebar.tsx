import React, { useState, useEffect, useContext } from "react";
import { X, Check } from "lucide-react";
import { T, CATEGORIES, SORT_OPTIONS } from "../../shared/utils/constants";
import { Button } from "../../shared/components/Button";
import { StoreContext } from "../../app/store";
import { fmt } from "../../shared/utils/helpers";

interface FiltersSidebarProps {
  onClose?: () => void;
}

export const FiltersSidebar: React.FC<FiltersSidebarProps> = ({ onClose }) => {
  const store = useContext(StoreContext);
  if (!store) return null;

  const { state, dispatch } = store;
  const { filters } = state;
  const [localPrice, setLocalPrice] = useState(filters.priceRange[1]);

  const setCategory = (cat: string) =>
    dispatch({ type: "filters/set", payload: { category: cat } });
  const setSort = (sortBy: string) =>
    dispatch({ type: "filters/set", payload: { sortBy } });

  useEffect(() => {
    const t = setTimeout(
      () =>
        dispatch({
          type: "filters/set",
          payload: { priceRange: [0, localPrice] },
        }),
      200
    );
    return () => clearTimeout(t);
  }, [localPrice, dispatch]);

  return (
    <div
      style={{
        background: T.surface,
        borderRadius: T.radiusLg,
        border: `1px solid ${T.border}`,
        padding: "24px",
        position: "sticky",
        top: "80px",
        minWidth: "220px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "24px",
        }}
      >
        <div
          className="serif"
          style={{
            fontSize: "18px",
            fontWeight: "400",
            letterSpacing: "0.05em",
          }}
        >
          Filters
        </div>
        {onClose && (
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              color: T.textMuted,
              cursor: "pointer",
            }}
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Category */}
      <div style={{ marginBottom: "28px" }}>
        <div
          style={{
            fontSize: "11px",
            letterSpacing: "0.1em",
            color: T.textMuted,
            marginBottom: "12px",
            textTransform: "uppercase",
            fontWeight: "500",
          }}
        >
          Category
        </div>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              padding: "8px 0",
              background: "none",
              border: "none",
              color: filters.category === cat ? T.gold : T.text,
              cursor: "pointer",
              fontSize: "13px",
              borderBottom: `1px solid ${T.border}`,
              transition: "color 0.2s",
            }}
          >
            <span>{cat}</span>
            {filters.category === cat && <Check size={12} color={T.gold} />}
          </button>
        ))}
      </div>

      {/* Price Range */}
      <div style={{ marginBottom: "28px" }}>
        <div
          style={{
            fontSize: "11px",
            letterSpacing: "0.1em",
            color: T.textMuted,
            marginBottom: "12px",
            textTransform: "uppercase",
            fontWeight: "500",
          }}
        >
          Price Range
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
          <span style={{ fontSize: "13px", color: T.textMuted }}>{fmt(0)}</span>
          <span style={{ fontSize: "13px", color: T.gold, fontWeight: "600" }}>
            {fmt(localPrice)}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={1200}
          value={localPrice}
          onChange={(e) => setLocalPrice(Number(e.target.value))}
          style={{ width: "100%" }}
        />
      </div>

      {/* Sort */}
      <div style={{ marginBottom: "16px" }}>
        <div
          style={{
            fontSize: "11px",
            letterSpacing: "0.1em",
            color: T.textMuted,
            marginBottom: "12px",
            textTransform: "uppercase",
            fontWeight: "500",
          }}
        >
          Sort By
        </div>
        {SORT_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setSort(opt.value)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              padding: "8px 0",
              background: "none",
              border: "none",
              color: filters.sortBy === opt.value ? T.gold : T.text,
              cursor: "pointer",
              fontSize: "13px",
              borderBottom: `1px solid ${T.border}`,
              transition: "color 0.2s",
            }}
          >
            <span>{opt.label}</span>
            {filters.sortBy === opt.value && <Check size={12} color={T.gold} />}
          </button>
        ))}
      </div>

      <Button
        variant="outline"
        size="sm"
        fullWidth
        onClick={() => {
          dispatch({
            type: "filters/set",
            payload: {
              category: "All",
              priceRange: [0, 1200],
              sortBy: "featured",
              search: "",
            },
          });
          setLocalPrice(1200);
        }}
      >
        Reset Filters
      </Button>
    </div>
  );
};
