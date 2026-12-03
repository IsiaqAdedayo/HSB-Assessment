import { expect, test } from "@playwright/test";

const serviceDetails = {
  id: "service-1",
  name: "Knotless Box Braids",
  slug: "knotless-box-braids",
  price: 4500000,
  provider: { id: "provider-1", name: "Crown & Coils" },
  category: {
    id: "category-braids",
    name: "Braids & Locs",
    slug: "braids-locs",
    imageUrl: "https://images.pexels.com/photos/braids.jpg",
  },
  imageUrls: [
    "https://images.pexels.com/photos/braids-1.jpg",
    "https://images.pexels.com/photos/braids-2.jpg",
  ],
};

const transparentPng = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",
  "base64",
);

test.describe("Service details", () => {
  test.beforeEach(async ({ page }) => {
    await page.route("**/_next/image**", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "image/png",
        body: transparentPng,
      });
    });

    await page.route(
      "**/api/v1/fe/hiring/providers/*/availability-calendar**",
      async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({ calendar: [] }),
        });
      },
    );
  });

  test("displays service details and switches gallery images", async ({
    page,
  }) => {
    await page.route("**/api/v1/fe/hiring/services/service-1", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(serviceDetails),
      });
    });

    await page.goto("/services/service-1");

    await expect(
      page.getByRole("link", { name: /Back to services/ }),
    ).toBeVisible();
    await expect(page.getByText("Braids & Locs")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Knotless Box Braids" }),
    ).toBeVisible();
    await expect(page.getByText("Provided by Crown & Coils")).toBeVisible();
    await expect(page.getByText("₦4,500,000")).toBeVisible();

    await expect(
      page.getByRole("img", { name: "Knotless Box Braids - Image 1" }),
    ).toBeVisible();

    const secondThumb = page.getByRole("button", { name: "View image 2" });
    await secondThumb.click();

    await expect(secondThumb).toHaveAttribute("aria-pressed", "true");
    await expect(
      page.getByRole("img", { name: "Knotless Box Braids - Image 2" }),
    ).toBeVisible();
  });

  test("shows error state and retries loading service details", async ({
    page,
  }) => {
    let attempts = 0;

    await page.route("**/api/v1/fe/hiring/services/service-1", async (route) => {
      attempts += 1;

      if (attempts <= 3) {
        await route.fulfill({
          status: 500,
          contentType: "application/json",
          body: JSON.stringify({ message: "Internal server error" }),
        });
        return;
      }

      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(serviceDetails),
      });
    });

    await page.goto("/services/service-1");

    const errorAlert = page.locator("main").getByRole("alert");
    await expect(errorAlert).toContainText(
      "Something went wrong on our end. Please try again.",
      { timeout: 15_000 },
    );

    await page.getByRole("button", { name: "Try again" }).click();

    await expect(
      page.getByRole("heading", { name: "Knotless Box Braids" }),
    ).toBeVisible();
  });
});
