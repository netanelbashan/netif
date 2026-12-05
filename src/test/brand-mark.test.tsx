import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BrandMark } from "@/components/site/BrandMark";

describe("BrandMark", () => {
  it("falls back to the public logo when the hosted logo is unavailable", () => {
    const { container } = render(<BrandMark />);
    const image = container.querySelector("img");
    if (!image) throw new Error("Brand mark image was not rendered");

    fireEvent.error(image);

    expect(image.getAttribute("src")).toBe("/favicon.png");
  });
});
