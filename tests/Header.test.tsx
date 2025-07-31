import React from "react";
import "@testing-library/jest-dom";
import { beforeEach, describe, expect, it } from "vitest";
import { Header } from "../src/components/Header";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { TestProviders } from "./TestProviders";

describe("Header component", function () {
  beforeEach(() => {
    render(
      <TestProviders>
        <Header />
      </TestProviders>
    );
  });
  it("renders the page title", () => {
    expect(screen.getByText(/vegetable/i)).toBeInTheDocument();
    expect(screen.getByText(/shop/i)).toBeInTheDocument();
  });

  it("renders cart button", () => {
    expect(screen.getByRole("button", { name: /cart/i })).toBeInTheDocument();
  });

  it("renders without badge when the cart is empty", async () => {
    expect(
      document.querySelector("mantine-Badge-label")
    ).not.toBeInTheDocument();
  });

  it("opens popup with empty cart when cart button is clicked", async () => {
    const cartBtn = screen.getByRole("button", { name: /cart/i });
    fireEvent.click(cartBtn);

    await waitFor(() => {
      expect(screen.getByText(/you cart is empty!/i)).toBeInTheDocument();
    });
  });
});
