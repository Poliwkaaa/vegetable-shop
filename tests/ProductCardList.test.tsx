import React from "react";
import "@testing-library/jest-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ProductCardList } from "../src/components/ProductCardList";
import { render, screen, waitFor } from "@testing-library/react";
import { TestProviders } from "./TestProviders";

const mockProducts = [
  {
    id: 1,
    name: "Brocolli - 1 Kg",
    price: 120,
    image:
      "https://res.cloudinary.com/sivadass/image/upload/v1493620046/dummy-products/broccoli.jpg",
  },
  {
    id: 2,
    name: "Cauliflower - 1 Kg",
    price: 60,
    image:
      "https://res.cloudinary.com/sivadass/image/upload/v1493620046/dummy-products/cauliflower.jpg",
  },
];

describe("ProductCardList component", function () {
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve({
          json: () => Promise.resolve(mockProducts),
        })
      )
    );
    render(
      <TestProviders>
        <ProductCardList />
      </TestProviders>
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders loader when loading", () => {
    expect(screen.getByTestId("product-list-loading")).toBeInTheDocument();
  });

  it("renders product cards after loading", async () => {
    await waitFor(() => {
      expect(screen.getByTestId("product-list")).toBeInTheDocument();
    });

    expect(screen.getByText("Brocolli")).toBeInTheDocument();
    expect(screen.getByText("Cauliflower")).toBeInTheDocument();
  });
});
