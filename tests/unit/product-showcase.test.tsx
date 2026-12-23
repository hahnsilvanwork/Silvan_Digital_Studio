import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { NfcProduct } from "../../src/content/types";

import { ProductCatalog } from "../../src/components/products/ProductCatalog";

const products: readonly NfcProduct[] = [
  {
    id: "review",
    category: "reviews",
    title: "Round review card",
    price: "CHF 49.–",
    description: "Review description",
    image: { src: "/review.webp", alt: "Review card photo" },
    details: ["Round", "80 × 80 mm"],
  },
  {
    id: "review-white",
    category: "reviews",
    title: "White review card",
    price: "CHF 49.–",
    description: "White review description",
    image: { src: "/review-white.webp", alt: "White review card photo" },
    details: ["Round", "100 × 100 mm"],
  },
  {
    id: "review-blue",
    category: "reviews",
    title: "Blue review card",
    price: "CHF 49.–",
    description: "Blue review description",
    image: { src: "/review-blue.webp", alt: "Blue review card photo" },
    details: ["Square", "80 × 80 mm"],
  },
  {
    id: "menu",
    category: "menu",
    title: "Menu card",
    price: "CHF 49.–",
    description: "Menu description",
    image: { src: "/menu.webp", alt: "Menu card photo" },
    details: ["Square", "100 × 100 mm"],
  },
  {
    id: "custom",
    category: "custom",
    title: "Booking card",
    price: "CHF 99.–",
    description: "Custom description",
    image: { src: "/custom.webp", alt: "Booking card photo" },
    details: ["Custom"],
  },
];

const props = {
  products,
  categories: [
    { id: "reviews", label: "Google Reviews" },
    { id: "menu", label: "Menu" },
    { id: "custom", label: "Custom" },
  ] as const,
  labels: {
    category: "Choose category",
    categoryPrompt: "Choose an application",
    productSingular: "product",
    productPlural: "products",
    previousProduct: "Previous product",
    nextProduct: "Next product",
    productPosition: "Product",
    productPositionOf: "of",
  },
};

beforeEach(() => {
  window.history.replaceState(null, "", "/reviews");
  Object.defineProperty(HTMLElement.prototype, "scrollTo", {
    configurable: true,
    value: vi.fn(),
  });
});

describe("ProductCatalog", () => {
  it('filters with the compact native category selector and resets the rail', async () => {
    const user=userEvent.setup();
    render(<ProductCatalog {...props} />);
    await user.click(screen.getByRole('button',{name:'Next product'}));
    await user.selectOptions(screen.getByRole('combobox',{name:'Choose an application'}),'menu');
    expect(screen.getByRole('img',{name:'Menu card photo'})).toBeVisible();
    expect(screen.getByText('Product 1 of 1')).toBeVisible();
    expect(window.location.search).toBe('?category=menu');
  });
  it("makes every product family and its inventory visible before filtering", () => {
    render(<ProductCatalog {...props} />);

    expect(screen.getByRole('combobox', {name:'Choose an application'})).toHaveValue('reviews');
    for (const category of props.categories) {
      expect(
        screen.getByRole("option", {
          name: category.label,
        }),
      ).toBeVisible();
    }
    expect(
      screen.getByRole("heading", { name: "Google Reviews · 3 products" }),
    ).toBeVisible();
  });

  it("navigates the product rail and resets its position per category", async () => {
    const user = userEvent.setup();
    render(<ProductCatalog {...props} />);

    const previous = screen.getByRole("button", { name: "Previous product" });
    const next = screen.getByRole("button", { name: "Next product" });
    expect(screen.getByText("Product 1 of 3")).toBeVisible();
    expect(previous).toBeDisabled();

    await user.click(next);
    expect(screen.getByText("Product 2 of 3")).toBeVisible();
    expect(previous).toBeEnabled();

    await user.click(next);
    expect(screen.getByText("Product 3 of 3")).toBeVisible();
    expect(next).toBeDisabled();

    await user.selectOptions(screen.getByRole('combobox',{name:'Choose an application'}),'menu');
    expect(screen.getByText("Product 1 of 1")).toBeVisible();
    expect(screen.queryByRole("button", { name: "Previous product" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Next product" })).toBeNull();
  });

  it("filters image-first cards with semantic category controls", async () => {
    const user = userEvent.setup();
    render(<ProductCatalog {...props} />);

    const categories = screen.getByRole("combobox", { name: "Choose an application" });
    expect(categories).toHaveValue('reviews');
    expect(screen.getByRole("img", { name: "Review card photo" })).toBeVisible();
    expect(screen.getAllByText("CHF 49.–")[0]).toBeVisible();
    expect(screen.getAllByText("80 × 80 mm")[0]).not.toBeVisible();
    await user.click(screen.getAllByText("Ausführung und Masse")[0]);
    expect(screen.getAllByText("80 × 80 mm")[0]).toBeVisible();

    await user.selectOptions(categories,'menu');

    expect(screen.getByRole("img", { name: "Menu card photo" })).toBeVisible();
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
