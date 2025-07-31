import React from "react";
import "@testing-library/jest-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { TestProviders } from "./TestProviders";
import { Stepper } from "../src/components/Stepper";

const onChange = vi.fn();

describe("Stepper component", function () {
  beforeEach(() => {
    vi.clearAllMocks();
    render(
      <TestProviders>
        <Stepper value={1} onChange={onChange} min={1} />
      </TestProviders>
    );
  });
  it("renders with default value 1", () => {
    expect(screen.getByText("1")).toBeInTheDocument();
  });

  it("increases the value by 1 when plus-button is clicked", () => {
    const plusBtn = screen.getByTestId("plus-btn");
    fireEvent.click(plusBtn);

    expect(onChange).toHaveBeenCalledWith(2);
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("does not decrease below min value", () => {
    const minusBtn = screen.getByTestId("minus-btn");
    fireEvent.click(minusBtn);

    expect(onChange).toHaveBeenCalledTimes(0);
  });
});

it("decrease the value by 1 when minus-button is clicked", () => {
  render(
    <TestProviders>
      <Stepper value={2} onChange={onChange} min={1} />
    </TestProviders>
  );
  const minusBtn = screen.getByTestId("minus-btn");
  fireEvent.click(minusBtn);

  expect(onChange).toHaveBeenCalledWith(1);
  expect(onChange).toHaveBeenCalledTimes(1);
});
