import React, { ReactNode } from "react";
import { MantineProvider } from "@mantine/core";
import { CartContextType } from "../src/context/CartContext";
import { CartContext } from "../src/context/CartContext";
import { vi } from "vitest";

export const addToCartMock = vi.fn();

const mockCartContext: CartContextType = {
  cart: [],
  addToCart: addToCartMock,
  updateCartCount: vi.fn(),
  getCartTotal: vi.fn(() => 0),
  getCartCount: vi.fn(() => 0),
};

export function TestProviders({ children }: { children: ReactNode }) {
  return (
    <MantineProvider>
      <CartContext.Provider value={mockCartContext}>
        {children}
      </CartContext.Provider>
    </MantineProvider>
  );
}
