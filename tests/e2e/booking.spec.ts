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
  imageUrls: ["https://images.pexels.com/photos/braids-1.jpg"],
};

const transparentPng = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",
  "base64",
);

function getCurrentMonthDate(day: number) {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}-${String(day).padStart(2, "0")}`;
}

test.describe("Booking flow", () => {
  const availableDate = getCurrentMonthDate(15);

  test.beforeEach(async ({ page }) => {
    await page.route("**/_next/image**", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "image/png",
        body: transparentPng,
      });
    });

    await page.route("**/api/v1/fe/hiring/services/service-1", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(serviceDetails),
      });
    });

    await page.route(
      "**/api/v1/fe/hiring/providers/provider-1/availability-calendar**",
      async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            calendar: [{ date: availableDate, status: "available" }],
          }),
        });
      },
    );
  });

  test("completes a booking from date selection to confirmation", async ({
    page,
  }) => {
    const bookingPayloads: Array<Record<string, unknown>> = [];

    await page.route(
      "**/api/v1/fe/hiring/providers/provider-1/available-slots**",
      async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            slots: [
              { start: "09:00", end: "10:30" },
              { start: "13:00", end: "14:30" },
            ],
          }),
        });
      },
    );

    await page.route(
      "**/api/v1/fe/hiring/providers/provider-1/bookings**",
      async (route) => {
        const payload = route.request().postDataJSON() as Record<
          string,
          unknown
        >;
        bookingPayloads.push(payload);

        await route.fulfill({
          status: 201,
          contentType: "application/json",
          body: JSON.stringify({
            providerId: "provider-1",
            id: "booking-123",
            serviceId: "service-1",
            startsAt: payload.startsAt,
          }),
        });
      },
    );

    await page.goto("/services/service-1");

    const dateCell = page.locator(`td[title="${availableDate}"]`);
    await expect(dateCell).not.toHaveClass(/ant-picker-cell-disabled/);
    await dateCell.click();

    const morningSlot = page.getByRole("button", { name: "09:00 – 10:30" });
    await expect(morningSlot).toBeVisible();
    await morningSlot.click();

    await page.getByRole("button", { name: "Continue to booking" }).click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole("heading", { name: "Complete your booking" }),
    ).toBeVisible();

    await dialog.getByLabel("Email address").fill("ada@example.com");
    await dialog.getByRole("button", { name: "Confirm booking" }).click();

    await expect(
      dialog.getByRole("heading", { name: "Your appointment is confirmed!" }),
    ).toBeVisible();
    await expect(
      dialog.getByRole("img", { name: "Congratulations" }),
    ).toBeVisible();
    await expect(
      dialog.getByText("Booking reference: booking-123"),
    ).toBeVisible();

    expect(bookingPayloads).toHaveLength(1);
    expect(bookingPayloads[0]).toMatchObject({
      serviceId: "service-1",
      email: "ada@example.com",
    });
    expect(typeof bookingPayloads[0].idempotencyKey).toBe("string");
    expect(typeof bookingPayloads[0].startsAt).toBe("string");
  });

  test("validates email and handles 409 slot conflict by refreshing slots", async ({
    page,
  }) => {
    let slotCalls = 0;

    await page.route(
      "**/api/v1/fe/hiring/providers/provider-1/available-slots**",
      async (route) => {
        slotCalls += 1;

        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            slots:
              slotCalls === 1
                ? [
                    { start: "09:00", end: "10:30" },
                    { start: "13:00", end: "14:30" },
                  ]
                : [{ start: "13:00", end: "14:30" }],
          }),
        });
      },
    );

    await page.route(
      "**/api/v1/fe/hiring/providers/provider-1/bookings**",
      async (route) => {
        await route.fulfill({
          status: 409,
          contentType: "application/json",
          body: JSON.stringify({
            message: "This slot was just booked.",
          }),
        });
      },
    );

    await page.goto("/services/service-1");

    const dateCell = page.locator(`td[title="${availableDate}"]`);
    await expect(dateCell).not.toHaveClass(/ant-picker-cell-disabled/);
    await dateCell.click();

    await page.getByRole("button", { name: "09:00 – 10:30" }).click();
    await page.getByRole("button", { name: "Continue to booking" }).click();

    const dialog = page.getByRole("dialog");
    await dialog.getByRole("button", { name: "Confirm booking" }).click();
    await expect(dialog.getByText("Email address is required")).toBeVisible();

    await dialog.getByLabel("Email address").fill("invalid-email");
    await dialog.getByRole("button", { name: "Confirm booking" }).click();
    await expect(dialog.getByText("Enter a valid email address")).toBeVisible();

    await dialog.getByLabel("Email address").fill("ada@example.com");
    await dialog.getByRole("button", { name: "Confirm booking" }).click();

    await expect(dialog.getByRole("alert")).toContainText(
      "This slot was just booked.",
    );

    await dialog.getByRole("button", { name: "Close booking dialog" }).click();

    await expect(
      page.getByRole("button", { name: "09:00 – 10:30" }),
    ).toHaveCount(0);
    await expect(
      page.getByRole("button", { name: "13:00 – 14:30" }),
    ).toBeVisible();
  });

  test("reuses idempotency key when retrying after an uncertain response", async ({
    page,
  }) => {
    const sentKeys: string[] = [];

    await page.route(
      "**/api/v1/fe/hiring/providers/provider-1/available-slots**",
      async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            slots: [{ start: "09:00", end: "10:30" }],
          }),
        });
      },
    );

    await page.route(
      "**/api/v1/fe/hiring/providers/provider-1/bookings**",
      async (route) => {
        const payload = route.request().postDataJSON();
        sentKeys.push(payload.idempotencyKey);

        if (sentKeys.length === 1) {
          await route.fulfill({
            status: 500,
            contentType: "application/json",
            body: JSON.stringify({ message: "Server timeout" }),
          });
          return;
        }

        await route.fulfill({
          status: 201,
          contentType: "application/json",
          body: JSON.stringify({
            providerId: "provider-1",
            id: "booking-456",
            serviceId: "service-1",
            startsAt: payload.startsAt,
          }),
        });
      },
    );

    await page.goto("/services/service-1");

    const dateCell = page.locator(`td[title="${availableDate}"]`);
    await expect(dateCell).not.toHaveClass(/ant-picker-cell-disabled/);
    await dateCell.click();

    await page.getByRole("button", { name: "09:00 – 10:30" }).click();
    await page.getByRole("button", { name: "Continue to booking" }).click();

    const dialog = page.getByRole("dialog");
    await dialog.getByLabel("Email address").fill("ada@example.com");
    await dialog.getByRole("button", { name: "Confirm booking" }).click();

    await expect(dialog.getByRole("alert")).toContainText(
      "We couldn't confirm the booking response.",
    );

    await dialog.getByRole("button", { name: "Confirm booking" }).click();

    await expect(
      dialog.getByRole("heading", { name: "Your appointment is confirmed!" }),
    ).toBeVisible();
    expect(sentKeys).toHaveLength(2);
    expect(sentKeys[0]).toBe(sentKeys[1]);
  });
});
