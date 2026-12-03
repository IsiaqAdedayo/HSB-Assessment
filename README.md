# HotSpots Beauty

A responsive beauty-service discovery and appointment-booking experience built with Next.js and TypeScript. Customers can browse services, narrow results by category and price, view a service and its provider, check appointment availability, and submit a booking.

## Features

- **Service discovery:** browse a paginated catalogue of services.
- **Filtering:** filter by category and minimum/maximum price.
- **Shareable discovery state:** applied filters and pagination are represented in URL query parameters.
- **Service details:** view the service category, provider, price and image gallery.
- **Provider profile:** open a provider details drawer from the service name to view the provider identity and specialties.
- **Related services:** discover other services in the same category without leaving the service details page.
- **Appointment availability:** view available dates and time slots for the selected provider and service.
- **Booking:** review the selected appointment, enter an email address, submit the booking and view the confirmation state.
- **Failure handling:** distinguish loading, empty, API-error and booking-conflict states, and provide recovery actions where appropriate.
- **End-to-end testing:** Playwright is configured to exercise the main customer journeys against mocked API responses.

## Technology

| Area | Technology | Responsibility |
|---|---|---|
| Application framework | Next.js App Router | Routing, layouts and application rendering |
| Language | TypeScript | Typed API contracts, component props and application logic |
| UI styling | styled-components | Component-scoped styling and responsive presentation |
| Server state | TanStack Query | Query caching, loading/error states, refetching and mutation lifecycle |
| HTTP | Axios | HTTP requests through a shared configured client (`HSBApi`) |
| Forms | Formik and Yup | Booking form state and validation |
| Date handling | Day.js | Date parsing and formatting |
| Calendar UI | Ant Design Calendar | Calendar interaction for appointment-date selection |
| Browser testing | Playwright | End-to-end tests in Chromium |

## Getting started

### Prerequisites

- Node.js version compatible with the project's installed Next.js version. Check `package.json` and the project's deployment/CI configuration for the required version.
- Yarn.
- Access to the HotSpots Beauty hiring API.

### Install dependencies

```bash
yarn install
```

### Configure the API

The application uses `HSBApi` in `lib/api/api.ts`, which reads `process.env.NEXT_PUBLIC_API_BASE_URL` and sends requests to endpoints under:

```text
/api/v1/fe/hiring
```

Create a `.env.local` file in the project root with the API base URL:

```bash
NEXT_PUBLIC_API_BASE_URL=https://staging-api.hotspotsbeauty.com
```

Do not commit local environment files or API credentials (`.env.*` is ignored in `.gitignore`).

For local development, the API must allow the browser origin:

```text
http://localhost:3000
```

The deployed frontend origin must also be allowlisted by the API environment. A correct API URL alone does not resolve a CORS rejection.

### Start the development server

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build and run the production application

```bash
yarn build
yarn start
```

## End-to-end tests

Install the Playwright browser binary once:

```bash
yarn playwright install chromium
```

Run all end-to-end tests:

```bash
yarn test:e2e
```

Run a specific journey:

```bash
yarn test:e2e tests/e2e/discovery.spec.ts
yarn test:e2e tests/e2e/service-details.spec.ts
yarn test:e2e tests/e2e/booking.spec.ts
```

Run the Playwright UI mode or open the HTML report:

```bash
yarn test:e2e:ui
yarn test:e2e:report
```

The Playwright configuration starts the local Next.js development server and uses `http://localhost:3000` as its base URL. API calls are intercepted in the tests so the journeys can be exercised without depending on live inventory or creating real bookings. Keep mocks aligned with the API response shapes and accessible names in the rendered UI.

## Application structure

The implementation uses feature-oriented component folders within `components/`, Next.js App Router routes in `app/`, shared utilities and API clients in `lib/`, and Playwright end-to-end tests in `tests/e2e/`.

```text
.
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx                              # Service discovery page
│   ├── page.styles.ts
│   ├── providers.tsx                         # Application-level TanStack Query provider
│   └── services/
│       └── [id]/
│           ├── page.tsx                      # Service detail route
│           ├── ServiceDetailsClient.tsx      # Service details and booking flow
│           └── page.styles.ts
├── components/
│   ├── PriceFilter/
│   │   └── PriceFilter.tsx                   # Draft price filter inputs and validation
│   ├── bookings/
│   │   ├── booking.api.ts                    # Availability and booking HTTP functions
│   │   ├── booking.mutations.ts              # Booking creation mutation hook
│   │   ├── booking.queries.ts                # Calendar and slot query hooks
│   │   ├── types.ts
│   │   └── components/                       # AppointmentDatePicker, AppointmentTimeSlots, BookingForm
│   ├── categories/
│   │   ├── categories.api.ts                 # Category HTTP functions
│   │   ├── categories.queries.ts             # Category query hooks
│   │   └── types.ts
│   ├── providers/
│   │   ├── providers.api.ts
│   │   ├── providers.queries.ts
│   │   ├── types.ts
│   │   └── components/
│   │       └── ProviderDetailsDrawer/        # Provider profile drawer and styles
│   └── services/
│       ├── services.api.ts                   # Service HTTP functions
│       ├── services.queries.ts               # TanStack Query hooks and keys
│       ├── types.ts
│       └── components/                       # ServiceCard, skeleton and related-service recommendations
├── lib/
│   ├── api/
│   │   ├── api.ts                            # Shared Axios client (`HSBApi`) and error helper
│   │   └── types.ts                          # Shared pagination types
│   ├── registry/
│   │   └── StyledComponentsRegistry.tsx      # styled-components SSR registry
│   └── util/
│       ├── discovery.types.ts
│       └── discovery.utils.ts                # URL filters to API request mapping
├── styles/
│   └── theme.ts
└── tests/
    └── e2e/
        ├── discovery.spec.ts
        ├── service-details.spec.ts
        └── booking.spec.ts
```

Some folders contain additional colocated styles, hooks and types. The tree above highlights the main files involved in the customer journeys rather than listing every file.

## Main customer journeys

### 1. Discover services

1. The discovery page loads categories and the first page of services.
2. The customer selects a category and/or enters a minimum and maximum price.
3. Price fields are treated as draft values until **Apply filters** is submitted.
4. Applied filters are written to the URL. A filter change resets the page to page 1; changing pages preserves the active filters.
5. The page derives the API request from the URL and TanStack Query fetches or reuses the corresponding result.

The services endpoint is paginated by the backend. The UI uses the returned pagination metadata rather than calculating the total number of pages from the current page's data.

### 2. View a service

The service detail route loads the selected service by ID and displays its category, provider, price and images. When more than one image is available, the customer can switch the main image using the thumbnail controls.

The provider name is an interactive control that opens a right-hand provider profile drawer. The drawer loads provider details on demand, shows the provider identity and specialties, and supports loading, error, retry and close interactions.

Below the service and booking areas, the page requests up to five services in the same category and renders up to four recommendations, excluding the current service. Selecting a recommendation routes to that service's detail page; loading and API-error states remain isolated to the recommendations section.

### 3. Book an appointment

1. The customer selects a date from the provider's availability calendar.
2. The application requests the available time slots for that date and service.
3. Selecting a slot enables the **Continue to booking** action.
4. The booking dialog presents the selected service and appointment details and collects the customer's email address.
5. The frontend submits the booking with an idempotency key.
6. A confirmed response displays the booking confirmation. A conflict or uncertain request outcome is handled separately from a confirmed success.

## API integration

All endpoints below use the `/api/v1/fe/hiring` prefix. The shared API functions are responsible for HTTP communication; TanStack Query hooks manage the lifecycle and cache of query data.

| Resource | Method | Endpoint |
|---|---|---|
| Services list | `POST` | `/services/list` |
| Service details | `GET` | `/services/{serviceId}` |
| Categories list | `POST` | `/service-categories/list` |
| Providers list | `POST` | `/providers/list` |
| Provider details | `GET` | `/providers/{providerId}` |
| Provider availability calendar | `POST` | `/providers/{providerId}/availability-calendar` |
| Available time slots | `POST` | `/providers/{providerId}/available-slots` |
| Create booking | `POST` | `/providers/{providerId}/bookings` |

### Request and response notes

- **Service listing:** the request contains `filters` and `pagination`. Category IDs are sent as an array; price bounds are numeric; pagination contains `page` and `perPage`.
- **Service details:** the API function returns the response body directly. The detail component consumes the service object, including `provider`, `category` and `imageUrls`.
- **Availability calendar:** the request contains `month`, `year` and `items`, where each item contains a `serviceId` and `quantity`. The response contains a `calendar` array with dates and statuses.
- **Available slots:** the request contains the selected `date` and `items`. The response contains a `slots` array with `start` and `end` values. The observed API examples use time-only values such as `09:00`; these should not be parsed as complete timestamps without a date and timezone.
- **Booking:** the request contains `serviceId`, `idempotencyKey`, `startsAt` and `email`. It does not require a `slotId`. The provider ID is part of the endpoint path. The response includes the booking ID and the confirmed start timestamp.
- **Related services:** the service-list endpoint accepts a category filter and pagination. The recommendations section requests category matches, removes the current service and limits the rendered recommendations to four.

The exact response types are defined alongside the relevant feature API functions. If the backend contract changes, update the TypeScript types, API functions, query consumers and Playwright mocks together.

## State management and data flow

State is assigned to the simplest suitable owner rather than introducing a global state library by default.

| State | Owner | Reason |
|---|---|---|
| Services, categories, availability | TanStack Query | These values originate from the API and need caching, loading/error handling and refetching |
| Applied category/price filters and page | URL query parameters | Shareable, refresh-safe and compatible with browser navigation |
| Unsubmitted price input values | Local React state in `PriceFilter` | Draft edits should not trigger a request before the customer applies them |
| Selected date, slot and booking-dialog visibility | Local React state in the service detail flow | These are short-lived UI selections |
| Provider-drawer visibility | Local React state in the service detail flow | The drawer is tied to the viewed service and closes independently of booking state |
| Booking form values and validation | Formik and Yup | Form-specific state and validation rules belong with the form |
| Booking-attempt idempotency key | Booking form attempt state/ref | The same logical attempt must reuse the same key when its outcome is uncertain |

Redux, Zustand or another global client-state library was not added because the current flows do not demonstrate a requirement for one.

## Technical decisions and trade-offs

### Axios and TanStack Query have separate responsibilities

`HSBApi` centralises HTTP configuration such as the API base URL and timeout. Feature API functions use that instance and return typed response bodies. TanStack Query sits above those functions and manages server-state concerns such as query keys, caching, request status and refetching.

Retries are not configured independently in both Axios and TanStack Query. Duplicating retry mechanisms can multiply network attempts and make failure behaviour difficult to reason about.

### URL state for applied discovery filters

The URL is the source of truth for applied filters and pagination. This supports sharing and refreshing a filtered view. Draft price input values remain local to the filter component, so typing does not fetch until the customer applies the change.

Changing a filter removes the current page parameter because the new result set may not contain that page. Changing pages keeps the active filters.

### Query cache configuration

The configured query defaults use a 30-second `staleTime` and a five-minute `gcTime`:

- `staleTime` controls how long cached data is considered fresh before it becomes eligible for refetching.
- `gcTime` controls how long inactive query data remains in memory before being garbage-collected.

Stale data can be refetched when a query becomes active again, including on window focus when that behaviour is enabled. Availability is more time-sensitive than the service catalogue, so it should use more targeted freshness/refetch settings where needed.

### Booking idempotency and mutation retries

Automatic mutation retries are disabled. A booking can be created by the backend even when the frontend does not receive the response, so blindly repeating the operation with a new key could create a duplicate.

The idempotency key is generated once for a logical booking attempt, outside the mutation function. If a request has an uncertain outcome and the customer retries the same attempt, the original payload and key must be reused. A change to the selected service, date, time or email represents a different logical attempt and should use a new key.

A network timeout should not automatically be presented as a confirmed booking failure. The UI should explain that the outcome could not be confirmed and guide the customer to retry safely using the same key or otherwise verify the booking status.

### Styled-components with the App Router

The application uses a styled-components registry at the App Router boundary to collect generated styles during server rendering and include them in the rendered output. The registry uses client-side integration because it relies on React hooks and styled-components' style-sheet manager. This does not mean every child must become a Client Component: Server Components can still be rendered and passed through as children where their requirements allow it.

Interactive components that use browser APIs or client-side hooks are marked as Client Components. Static route composition remains server-rendered where possible.

### Calendar component choice

Ant Design Calendar provides a working calendar primitive and reduces the amount of date-grid behaviour the application must implement. The trade-off is less control over markup and styling than a custom calendar. A custom calendar would be worth considering if the design, accessibility requirements, slot density, timezone semantics or interaction model outgrow the current component.

## Assumptions and known considerations

- The local frontend origin is `http://localhost:3000`; the API environment must allow it through CORS.
- The provider timezone is not established by the API information currently available. The current booking flow constructs the booking timestamp from the selected date and slot using the browser's local timezone before converting it to ISO. This must be confirmed with the API/backend team before relying on it for providers in different timezones.
- An ISO timestamp ending in `Z` is UTC. It should be converted to the relevant appointment timezone for display, while the unambiguous timestamp should be preserved for the booking request.
- The observed available-slot examples contain time-only strings. A time-only value is not sufficient to identify a unique instant without the selected date and an agreed timezone.
- The calendar request uses a month number. Confirm the backend's expected month indexing (one-based versus zero-based) against its contract; the frontend currently sends a one-based month.
- The provider `availability` field is present in provider details, but its item shape is not documented in the information available for this implementation. The calendar and available-slots endpoints are used for the booking flow instead.
- The booking API is nested under the provider ID, so the selected provider must remain available through submission.
- The frontend does not implement an authentication-token flow because one was not required by the assessment contract.

## Improvements with more time

1. **Resolve timezone ownership end to end.** Agree whether slot timestamps are provider-local or UTC, include an explicit timezone/offset in the API contract, and test customers booking providers in different timezones.
2. **Complete booking recovery.** Add a clear outcome-unknown state for network timeouts and ambiguous server errors, preserve the original request/key, and provide a deliberate safe retry or booking-status lookup.
3. **Expand automated coverage.** Add deterministic tests for service/API errors, empty states, calendar month navigation, unavailable dates, slot refresh after a conflict, repeated submissions, uncertain booking outcomes and mobile layouts.
4. **Strengthen accessibility.** Review keyboard navigation and screen-reader announcements across the calendar, time-slot selection, modal, validation messages and booking confirmation.
5. **Profile before optimising.** Use React DevTools and browser performance profiling to identify expensive renders. Apply memoization or code splitting where measurements show a benefit rather than adding them pre-emptively.
6. **Improve observability.** Add structured client-side error reporting and request correlation where supported by the backend, without exposing sensitive customer data.
7. **Refine availability freshness.** Use query settings tailored to time-sensitive slots, invalidate/refetch availability after a conflict, and make stale-slot behaviour explicit to the customer.
8. **Document the runtime contract.** Add an `.env.example` documenting `NEXT_PUBLIC_API_BASE_URL`, and keep API examples or generated types aligned with the backend's authoritative schema.

## Project notes

This README describes the implementation and API information available during development. Where the backend contract is not explicit—especially timezone handling and the shape of provider-level availability—the assumption is called out rather than treated as a guaranteed behaviour.
