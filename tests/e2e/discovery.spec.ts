import { expect, test } from "@playwright/test";

const categories = [
  {
    id: "category-braids",
    name: "Braids & Locs",
    slug: "braids-locs",
    imageUrl: "https://images.pexels.com/photos/braids.jpg",
  },
  {
    id: "category-nails",
    name: "Nails",
    slug: "nails",
    imageUrl: "https://images.pexels.com/photos/nails.jpg",
  },
];

const services = [
  {
    id: "service-1",
    name: "Knotless Box Braids",
    slug: "knotless-box-braids",
    price: 4500000,
    provider: { id: "provider-1", name: "Crown & Coils" },
    imageUrls: ["https://images.pexels.com/photos/braids.jpg"],
  },
  {
    id: "service-2",
    name: "Gel Manicure",
    slug: "gel-manicure",
    price: 2500000,
    provider: { id: "provider-2", name: "Nail Studio" },
    imageUrls: ["https://images.pexels.com/photos/nails.jpg"],
  },
];

test.describe("Service discovery", () => {
  test.beforeEach(async ({ page }) => {
    await page.route("**/_next/image**", async (route) => {
      const transparentPng = Buffer.from(
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",
        "base64",
      );
      await route.fulfill({
        status: 200,
        contentType: "image/png",
        body: transparentPng,
      });
    });

    await page.route("**/service-categories/list**", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          data: categories,
          pagination: {
            total: 2,
            perPage: 50,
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

    await page.route("**/services/list**", async (route) => {
      const payload = route.request().postDataJSON();

      let filteredServices = services;

      if (payload.filters?.categoryIds?.length) {
        filteredServices =
          payload.filters.categoryIds[0] === "category-braids"
            ? [services[0]]
            : [services[1]];
      }

      const isSecondPage = payload.pagination?.page === 2;

      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          data: isSecondPage ? [services[1]] : filteredServices,
          pagination: {
            total: 13,
            perPage: 12,
            page: isSecondPage ? 2 : 1,
            totalPages: 2,
            isFirst: !isSecondPage,
            isLast: isSecondPage,
            nextPage: isSecondPage ? null : 2,
            previousPage: isSecondPage ? 1 : null,
          },
        }),
      });
    });
  });

  test("displays services and categories", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: "Find your perfect beauty service." }),
    ).toBeVisible();

    await expect(
      page.getByRole("button", { name: "Braids & Locs" }),
    ).toBeVisible();

    await expect(
      page.getByRole("link", { name: /Knotless Box Braids/ }),
    ).toBeVisible();

    await expect(
      page.getByRole("link", { name: /Gel Manicure/ }),
    ).toBeVisible();
  });

  test("filters services by category", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "Braids & Locs" }).click();

    await expect(page).toHaveURL(/category=category-braids/);

    await expect(
      page.getByRole("link", { name: /Knotless Box Braids/ }),
    ).toBeVisible();

    await expect(page.getByRole("link", { name: /Gel Manicure/ })).toHaveCount(
      0,
    );

    await expect(
      page.getByRole("button", { name: "Braids & Locs" }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  test("preserves filters when moving between pages", async ({ page }) => {
    await page.goto("/?category=category-braids");

    await page
      .getByRole("navigation", { name: "Service pagination" })
      .getByRole("button", { name: "Next" })
      .click();

    await expect(page).toHaveURL(/page=2/);
    await expect(page).toHaveURL(/category=category-braids/);

    await expect(page.getByText("Page 2 of 2")).toBeVisible();
  });

  test("filters services by minimum and maximum price", async ({ page }) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let capturedPayload: any;

    await page.route("**/services/list**", async (route) => {
      capturedPayload = route.request().postDataJSON();

      const filteredServices = services.filter(
        (service) =>
          service.price >= (capturedPayload.filters.price?.min ?? 0) &&
          service.price <= (capturedPayload.filters.price?.max ?? Infinity),
      );

      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          data: filteredServices,
          pagination: {
            total: filteredServices.length,
            perPage: 12,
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

    await page.goto("/");

    await expect(
      page.getByRole("button", { name: "Braids & Locs" }),
    ).toBeVisible();

    await page.getByLabel("Minimum price").fill("3000000");
    await page.getByLabel("Maximum price").fill("5000000");

    await page.getByRole("button", { name: "Apply filters" }).click();

    await expect(page).toHaveURL(/minPrice=3000000/);
    await expect(page).toHaveURL(/maxPrice=5000000/);

    await expect
      .poll(() => capturedPayload?.filters?.price)
      .toEqual({
        min: 3000000,
        max: 5000000,
      });

    await expect(
      page.getByRole("link", { name: /Knotless Box Braids/ }),
    ).toBeVisible();

    await expect(page.getByRole("link", { name: /Gel Manicure/ })).toHaveCount(
      0,
    );
  });

  test("rejects a minimum price greater than the maximum price", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(
      page.getByRole("button", { name: "Braids & Locs" }),
    ).toBeVisible();

    await page.getByLabel("Minimum price").fill("5000000");
    await page.getByLabel("Maximum price").fill("2000000");

    await page.getByRole("button", { name: "Apply filters" }).click();

    await expect(
      page.getByText("Minimum price cannot exceed maximum price."),
    ).toBeVisible();

    await expect(page).not.toHaveURL(/minPrice=5000000/);
  });

	test("sorts services by price from low to high", async ({ page }) => {
    await page.goto("/");

    await page
      .getByLabel("Sort services on this page")
      .selectOption("price-asc");

    await expect(page).toHaveURL(/sort=price-asc/);

    const serviceLinks = page.locator('a[href^="/services/"]');

    await expect(serviceLinks).toHaveCount(2);

    await expect(serviceLinks.nth(0)).toHaveAttribute(
      "href",
      "/services/service-2",
    );

    await expect(serviceLinks.nth(1)).toHaveAttribute(
      "href",
      "/services/service-1",
    );
  });

  test("sorts services by price from high to low", async ({ page }) => {
    await page.goto("/");

    await page
      .getByLabel("Sort services on this page")
      .selectOption("price-desc");

    const serviceLinks = page.locator('a[href^="/services/"]');

    await expect(serviceLinks.nth(0)).toHaveAttribute(
      "href",
      "/services/service-1",
    );

    await expect(serviceLinks.nth(1)).toHaveAttribute(
      "href",
      "/services/service-2",
    );
  });

	test("preserves active filters when sorting services", async ({ page }) => {
    await page.goto(
      "/?category=category-braids&minPrice=3000000&maxPrice=5000000",
    );

    await page
      .getByLabel("Sort services on this page")
      .selectOption("price-asc");

    await expect(page).toHaveURL(/category=category-braids/);
    await expect(page).toHaveURL(/minPrice=3000000/);
    await expect(page).toHaveURL(/maxPrice=5000000/);
    await expect(page).toHaveURL(/sort=price-asc/);
  });

	test("displays category skeletons while categories are loading", async ({
    page,
  }) => {
    await page.route("**/service-categories/list**", async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 400));

      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          data: categories,
          pagination: {
            total: 2,
            perPage: 50,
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

    await page.goto("/");

    const loadingStatus = page.getByRole("status", {
      name: "Loading categories",
    });
    await expect(loadingStatus).toBeVisible();
    await expect(loadingStatus.locator("canvas")).toBeVisible();

    await expect(
      page.getByRole("button", { name: "Braids & Locs" }),
    ).toBeVisible();

    await expect(
      page.getByRole("status", { name: "Loading categories" }),
    ).toHaveCount(0);
  });
});
