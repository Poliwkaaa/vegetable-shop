import React from "react";
import "@testing-library/jest-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ProductCard } from "../src/components/ProductCard";
import { fireEvent, render, screen } from "@testing-library/react";
import { addToCartMock, TestProviders } from "./TestProviders";

describe("ProductCard component", function () {
  beforeEach(() => {
    vi.clearAllMocks();
    render(
      <TestProviders>
        <ProductCard
          name="Brocolli - 1 Kg"
          price={120}
          image="https://res.cloudinary.com/sivadass/image/upload/v1493620046/dummy-products/broccoli.jpg"
          id={1}
        />
      </TestProviders>
    );
  });

  it("renders product title", () => {
    expect(screen.getByText(/Brocolli/i)).toBeInTheDocument();
  });

  it("renders addButton with 'Add to cart' text", () => {
    expect(screen.getByText(/Add to cart/i)).toBeInTheDocument();
  });

  it("addButton becomes disabled after click", () => {
    const addToCartBtn = screen.getByRole("button", { name: /Add to cart/i });
    fireEvent.click(addToCartBtn);

    expect(addToCartBtn).toBeDisabled();
  });

  it("the addButton becomes enable when stepper is clicked", () => {
    const addToCartBtn = screen.getByRole("button", { name: /Add to cart/i });
    const plusBtn = screen.getByTestId("plus-btn");
    fireEvent.click(addToCartBtn);
    fireEvent.click(plusBtn);

    expect(addToCartBtn).toBeEnabled();
  });

  it("calls addToCart with correct product and count", () => {
    const addToCartBtn = screen.getByRole("button", { name: /Add to cart/i });
    const plusBtn = screen.getByTestId("plus-btn");
    fireEvent.click(plusBtn);
    fireEvent.click(addToCartBtn);

    expect(addToCartMock).toHaveBeenCalledTimes(1);
    expect(addToCartMock).toHaveBeenCalledWith(
      {
        id: 1,
        name: "Brocolli - 1 Kg",
        price: 120,
        image:
          "https://res.cloudinary.com/sivadass/image/upload/v1493620046/dummy-products/broccoli.jpg",
        weight: "1 Kg",
      },
      2
    );
  });
});
