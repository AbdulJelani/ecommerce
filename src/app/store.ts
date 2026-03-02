import { createContext } from "react";
import { MOCK_PRODUCTS } from "../shared/utils/constants";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  selectedSize?: string | null;
  originalPrice?: number | null;
  category: string;
  rating: number;
  reviews: number;
  badge?: string | null;
  description: string;
  sizes?: string[];
  colors?: string[];
  stock: number;
}

export interface FilterState {
  category: string;
  priceRange: [number, number];
  sortBy: string;
  search: string;
}

export interface UIState {
  cartOpen: boolean;
  mobileMenuOpen: boolean;
  page: "listing" | "detail" | "wishlist" | "checkout";
  selectedProduct: any | null;
  checkoutStep: number;
}

export interface AppState {
  products: any[];
  filters: FilterState;
  cart: CartItem[];
  wishlist: string[];
  ui: UIState;
}

export const initialState: AppState = {
  products: MOCK_PRODUCTS,
  filters: {
    category: "All",
    priceRange: [0, 1200],
    sortBy: "featured",
    search: "",
  },
  cart: [],
  wishlist: [],
  ui: {
    cartOpen: false,
    mobileMenuOpen: false,
    page: "listing",
    selectedProduct: null,
    checkoutStep: 0,
  },
};

export type AppAction =
  | { type: "cart/add"; payload: CartItem }
  | { type: "cart/remove"; payload: { id: string; selectedSize?: string | null } }
  | {
      type: "cart/updateQty";
      payload: { id: string; selectedSize?: string | null; qty: number };
    }
  | { type: "cart/clear" }
  | { type: "wishlist/toggle"; payload: string }
  | { type: "filters/set"; payload: Partial<FilterState> }
  | { type: "ui/set"; payload: Partial<UIState> };

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "cart/add": {
      const existing = state.cart.find(
        (i) =>
          i.id === action.payload.id &&
          i.selectedSize === action.payload.selectedSize
      );
      return {
        ...state,
        cart: existing
          ? state.cart.map((i) =>
              i.id === action.payload.id &&
              i.selectedSize === action.payload.selectedSize
                ? { ...i, quantity: i.quantity + 1 }
                : i
            )
          : [...state.cart, { ...action.payload, quantity: 1 }],
      };
    }

    case "cart/remove":
      return {
        ...state,
        cart: state.cart.filter(
          (i) =>
            !(
              i.id === action.payload.id &&
              i.selectedSize === action.payload.selectedSize
            )
        ),
      };

    case "cart/updateQty":
      return {
        ...state,
        cart: state.cart.map((i) =>
          i.id === action.payload.id &&
          i.selectedSize === action.payload.selectedSize
            ? { ...i, quantity: Math.max(1, action.payload.qty) }
            : i
        ),
      };

    case "cart/clear":
      return { ...state, cart: [] };

    case "wishlist/toggle":
      return {
        ...state,
        wishlist: state.wishlist.includes(action.payload)
          ? state.wishlist.filter((id) => id !== action.payload)
          : [...state.wishlist, action.payload],
      };

    case "filters/set":
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
      };

    case "ui/set":
      return {
        ...state,
        ui: { ...state.ui, ...action.payload },
      };

    default:
      return state;
  }
}

export const StoreContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);
