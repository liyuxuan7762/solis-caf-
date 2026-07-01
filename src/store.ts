import { Product, CartItem, Address, Order, User } from "./types";

// Simple pub/sub for state changes if needed, or just standard React state.
// We'll use a custom hook for global state management to keep it simple but effective.
import { useState, useEffect, useCallback } from "react";

interface AppState {
  cart: CartItem[];
  addresses: Address[];
  orders: Order[];
  user: User | null;
  theme: "light" | "dark";
}

const loadState = (): AppState => {
  try {
    const saved = localStorage.getItem("solis_state");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (!parsed.theme) parsed.theme = "light";
      return parsed;
    }
  } catch (e) {
    console.error("Failed to load state", e);
  }
  return {
    cart: [],
    addresses: [
      {
        id: "a1",
        buildingNumber: "123",
        level: "2",
        extraInfo: "Leave at door",
      },
      {
        id: "a2",
        buildingNumber: "456",
        level: "15",
        extraInfo: "",
      },
    ],
    orders: [],
    user: { id: "u1", name: "Alex Doe", email: "alex@example.com" },
    theme: "light",
  };
};

export const useAppState = () => {
  const [state, setState] = useState<AppState>(loadState);

  useEffect(() => {
    localStorage.setItem("solis_state", JSON.stringify(state));
    if (state.theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [state]);

  const toggleTheme = useCallback(() => {
    setState((s) => ({ ...s, theme: s.theme === "light" ? "dark" : "light" }));
  }, []);

  const addToCart = useCallback((item: Omit<CartItem, "id">) => {
    setState((s) => ({
      ...s,
      cart: [
        ...s.cart,
        { ...item, id: Math.random().toString(36).substring(2, 9) },
      ],
    }));
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      cart: s.cart.filter((item) => item.id !== id),
    }));
  }, []);

  const updateCartQuantity = useCallback((id: string, quantity: number) => {
    setState((s) => ({
      ...s,
      cart: s.cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity,
              totalPrice: (item.totalPrice / item.quantity) * quantity,
            }
          : item,
      ),
    }));
  }, []);

  const clearCart = useCallback(() => {
    setState((s) => ({ ...s, cart: [] }));
  }, []);

  const addAddress = useCallback((address: Omit<Address, "id">) => {
    setState((s) => ({
      ...s,
      addresses: [
        ...s.addresses,
        { ...address, id: Math.random().toString(36).substring(2, 9) },
      ],
    }));
  }, []);

  const updateAddress = useCallback((id: string, updates: Partial<Address>) => {
    setState((s) => ({
      ...s,
      addresses: s.addresses.map((a) =>
        a.id === id ? { ...a, ...updates } : a,
      ),
    }));
  }, []);

  const removeAddress = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      addresses: s.addresses.filter((a) => a.id !== id),
    }));
  }, []);

  const placeOrder = useCallback((items: CartItem[], address?: Address) => {
    const newOrder: Order = {
      id: `ORD-${Math.floor(Math.random() * 100000)}`,
      items,
      total: items.reduce((sum, item) => sum + item.totalPrice, 0),
      status: "Pending",
      date: new Date().toISOString(),
      address,
    };
    setState((s) => ({
      ...s,
      orders: [newOrder, ...s.orders],
      cart: [],
    }));
    return newOrder;
  }, []);

  const updateOrderStatus = useCallback(
    (orderId: string, status: Order["status"]) => {
      setState((s) => ({
        ...s,
        orders: s.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
      }));
    },
    [],
  );

  const rateOrder = useCallback(
    (orderId: string, rating: number) => {
      setState((s) => ({
        ...s,
        orders: s.orders.map((o) => (o.id === orderId ? { ...o, rating } : o)),
      }));
    },
    [],
  );

  return {
    state,
    toggleTheme,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    addAddress,
    updateAddress,
    removeAddress,
    placeOrder,
    updateOrderStatus,
    rateOrder,
  };
};
