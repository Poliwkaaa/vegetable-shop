import { createContext, useContext, useState } from "react";
import { ProductProps } from "../components/ProductCard";

export type CartItem = {
  id: number;
  name: string;
  price: number;
  image: string;
  count: number;
};
export type CartContextType = {
  cart: CartItem[];
  addToCart: (product: ProductProps, count: number) => void;
  updateCartCount: (id: number, count: number) => void;
  getCartTotal: () => number;
  getCartCount: () => number;
};

export const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: ProductProps, count: number) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);

      if (existing) {
        return prevCart.map((item) => {
          if (item.id === product.id) {
            return { ...item, count: item.count + count };
          } else {
            return item;
          }
        });
      }

      return [...prevCart, { ...product, count }];
    });
  };

  const updateCartCount = (id: number, count: number) => {
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === id ? { ...item, count } : item))
    );
  };

  const getCartTotal = () => {
    return cart.reduce((sum, item) => sum + item.price * item.count, 0);
  };

  const getCartCount = () => {
    return cart.reduce((sum, item) => sum + item.count, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateCartCount,
        getCartTotal,
        getCartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart должен использоваться внутри CartProvider");
  }
  return context;
}
