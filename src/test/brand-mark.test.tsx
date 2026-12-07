import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BrandMark } from "@/components/site/BrandMark";
import logo from "@/assets/brand/bashan-digital-logo-mark.png.asset.json";

describe("BrandMark", () => {
  it("shows the uploaded Bashan Digital logo", () => {
    const { container } = render(<BrandMark />);
    const image = container.querySelector("img");
    if (!image) throw new Error("Brand mark image was not rendered");

    expect(image.getAttribute("src")).toBe(logo.url);
  });

  it("falls back to the public logo when the hosted logo is unavailable", () => {
    const { container } = render(<BrandMark />);
    const image = container.querySelector("img");
    if (!image) throw new Error("Brand mark image was not rendered");

    fireEvent.error(image);

    expect(image.getAttribute("src")).toBe("/favicon.png");
  });
});
