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
    await page.route(
      "**/api/v1/fe/hiring/services/service-1",
      async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify(serviceDetails),
        });
      },
    );

    await page.goto("/services/service-1");

    await expect(
      page.getByRole("link", { name: /Back to services/ }),
    ).toBeVisible();
    await expect(
      page.getByText("Braids & Locs", { exact: true }),
    ).toBeVisible();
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

    await page.route(
      "**/api/v1/fe/hiring/services/service-1",
      async (route) => {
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
      },
    );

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

	test("displays related services and navigates to another service", async ({
    page,
  }) => {
    const relatedService = {
      id: "service-2",
      name: "Classic Cornrows",
      slug: "classic-cornrows",
      price: 2500000,
      provider: {
        id: "provider-2",
        name: "Braids Studio",
      },
      imageUrls: [],
    };

    await page.route(
      "**/api/v1/fe/hiring/services/service-1",
      async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify(serviceDetails),
        });
      },
    );

    await page.route("**/api/v1/fe/hiring/services/list", async (route) => {
      const payload = route.request().postDataJSON();

      const isRelatedRequest =
        payload.filters?.categoryIds?.[0] === "category-braids";

      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          data: isRelatedRequest ? [serviceDetails, relatedService] : [],
          pagination: {
            total: 2,
            perPage: 5,
            page: 1,
            totalPages: 1,
            isFirst: true,
            isLast: true,
            nextPage: null,
            previousPage: null,
          },
        }),
      });
    });

    await page.route(
      "**/api/v1/fe/hiring/services/service-2",
      async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            ...relatedService,
            category: serviceDetails.category,
          }),
        });
      },
    );

    await page.goto("/services/service-1");

    await expect(
      page.getByRole("heading", { name: "You might also like" }),
    ).toBeVisible();

    await expect(
      page.getByRole("link", { name: /Classic Cornrows/ }),
    ).toBeVisible();

    // The current service must not appear in its own recommendations.
    await expect(
      page.getByRole("link", { name: /Knotless Box Braids/ }),
    ).toHaveCount(0);

    await page.getByRole("link", { name: /Classic Cornrows/ }).click();

    await expect(page).toHaveURL("/services/service-2");

    await expect(
      page.getByRole("heading", { name: "Classic Cornrows" }),
    ).toBeVisible();
  });

  const providerDetails = {
    id: "provider-1",
    name: "Crown & Coils",
    slug: "crown-and-coils",
    serviceCategories: [
      {
        id: "category-braids",
        name: "Braids & Locs",
        slug: "braids-locs",
        imageUrl: "https://images.pexels.com/photos/11515382/pexels.jpeg",
      },
      {
        id: "category-nails",
        name: "Nails",
        slug: "nails",
        imageUrl: "https://images.pexels.com/photos/3997384/pexels.jpeg",
      },
    ],
    availability: [{}],
  };

  test("opens the provider profile from the service details page", async ({
    page,
  }) => {
    await page.route(
      "**/api/v1/fe/hiring/services/service-1",
      async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify(serviceDetails),
        });
      },
    );

    await page.route(
      "**/api/v1/fe/hiring/providers/provider-1",
      async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify(providerDetails),
        });
      },
    );

    await page.goto("/services/service-1");

    await page.getByRole("button", { name: "Crown & Coils" }).click();

    const drawer = page.getByRole("dialog");

    await expect(drawer).toBeVisible();
    await expect(drawer).toContainText("Crown & Coils");
    await expect(drawer).toContainText("Braids & Locs");
    await expect(drawer).toContainText("Nails");
    await expect(drawer).toContainText("Knotless Box Braids");

    // Closing with Escape should leave the service page intact.
    await page.keyboard.press("Escape");

    await expect(drawer).toBeHidden();

    await expect(
      page.getByRole("heading", { name: "Knotless Box Braids" }),
    ).toBeVisible();
  });
});
