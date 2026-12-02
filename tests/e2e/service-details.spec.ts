import { test, expect } from "@playwright/test";

const service = {
  id: "service-123",
  name: "Knotless Box Braids",
  slug: "knotless-box-braids",
  price: 4500000,
  provider: {
    id: "provider-123",
    name: "Crown & Coils",
  },
  category: {
    id: "category-braids",
    name: "Braids & Locs",
    slug: "braids-and-locs",
    imageUrl: "https://example.com/category.jpg",
  },
  imageUrls: [
    "https://example.com/braids-front.jpg",
    "https://example.com/braids-side.jpg",
  ],
};

test.beforeEach(async ({ page }) => {
  await page.route(
    "**/api/v1/fe/hiring/services/service-123",
    async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ data: service }),
      });
    },
  );
});

test("displays the service details", async ({ page }) => {
  await page.goto("/services/service-123");

  await expect(
    page.getByRole("heading", { name: "Knotless Box Braids" }),
  ).toBeVisible();

  await expect(page.getByText("Braids & Locs")).toBeVisible();
  await expect(page.getByText("Provided by Crown & Coils")).toBeVisible();
  await expect(page.getByText("₦4,500,000")).toBeVisible();

  await expect(
    page.getByText(
      "Explore this service and choose an appointment that works for you.",
    ),
  ).toBeVisible();
});

test("allows users to switch between service images", async ({ page }) => {
  await page.goto("/services/service-123");

  const firstImage = page.getByRole("img", {
    name: "Knotless Box Braids - Image 1",
  });

  const secondImage = page.getByRole("img", {
    name: "Knotless Box Braids - Image 2",
  });

  await expect(firstImage).toBeVisible();
  await expect(secondImage).toHaveCount(0);

  await page.getByRole("button", { name: "View image 2" }).click();

  await expect(secondImage).toBeVisible();

  await expect(
    page.getByRole("button", { name: "View image 2" }),
  ).toHaveAttribute("aria-pressed", "true");
});

test("provides navigation back to the services page", async ({ page }) => {
  await page.goto("/services/service-123");

  await page.getByRole("link", { name: /Back to services/ }).click();

  await expect(page).toHaveURL("/");
});
