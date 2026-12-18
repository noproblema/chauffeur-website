# Project Roadmap: No Food for Lazy Man Transport

## Missing Pages & Functional Booking

## Phase B – Add the Missing Pages

Turn the single-page site into a real multi-page site by creating the routes that the navbar and footer already link to.

### B1. Create the App Router pages

Create the following files under `app/`:

| Route | File | Purpose |
|-------|------|---------|
| `/fleet` | `app/fleet/page.tsx` | Showcase vehicles (Sedan, SUV, Van, Coach) with images and capacities. |
| `/services` | `app/services/page.tsx` | Overview of all services: airport transfers, reliable tours, safari/adventure, group shuttles, hourly charter. |
| `/services/transfers` | `app/services/transfers/page.tsx` | Dedicated landing page for airport transfers. |
| `/services/tours` | `app/services/tours/page.tsx` | Dedicated landing page for tourist tours. |
| `/services/shuttles` | `app/services/shuttles/page.tsx` | Dedicated landing page for event/corporate shuttles. |
| `/services/hourly` | `app/services/hourly/page.tsx` | Dedicated landing page for hourly charter. |
| `/about` | `app/about/page.tsx` | Company story, values, service area map, and team. |
| `/book` | `app/book/page.tsx` | Full-page booking form (reuses or extends `BookingWidget`). |
| `/corporate` | `app/corporate/page.tsx` | Corporate account pitch and contact form. |
| `/faq` | `app/faq/page.tsx` | Frequently asked questions. |
| `/privacy` | `app/privacy/page.tsx` | Privacy policy (currently linked in footer). |
| `/terms` | `app/terms/page.tsx` | Terms of service (currently linked in footer). |

### B2. Shared building blocks

- Create a `components/PageHeader.tsx` reusable hero/header for interior pages.
- Create `components/Section.tsx` for consistent section padding and max-width.
- Consider creating `app/services/layout.tsx` for shared service sub-navigation.

### B3. Content data

- Add `lib/content.ts` (or `lib/data/`) to hold static page content such as vehicle list, service details, and FAQ items.
- Keep text, contact details, and business info centralized so they are easy to update.

### B4. Metadata per page

- Each new page should export a `metadata` object (or use a helper) with `title`, `description`, and `openGraph`.
- Add a canonical URL for each page once a production domain is known.

### B5. Navigation consistency

- Update `Navbar.tsx` links so they all point to real routes.
- Update `Footer.tsx` links so they all point to real routes.
- Update `ServiceCard.tsx` “Learn More” links to point to `/services/<service>`.
- Add an active-link state in the navbar (e.g., `text-brand-teal` when `pathname === href`).

### B6. 404 and loading UX

- Create `app/not-found.tsx` with a branded 404 page.
- Add `app/loading.tsx` or page-level suspense boundaries for heavier pages.

---

## Phase C – Make the Booking Widget Functional

The current `BookingWidget` only stores the service type. The goal is to capture a complete booking request, validate it, and send it somewhere useful.

### C1. Add controlled state and validation

Extend `BookingWidget.tsx` to manage all fields:

```ts
type BookingForm = {
  serviceType: 'transfer' | 'hourly' | 'tour' | 'shuttle';
  pickupLocation: string;
  dropoffLocation?: string;
  dateTime: string;
  passengers: string;
  name: string;
  email: string;
  phone: string;
  notes?: string;
};
```

Validation rules:
- `serviceType`: required
- `pickupLocation`: required, min 3 characters
- `dropoffLocation`: required for `transfer` and `tour`
- `dateTime`: required, must be in the future
- `passengers`: required
- `name`: required, min 2 characters
- `email`: required, valid email format
- `phone`: required, simple pattern check

Use a lightweight validation helper; avoid adding a heavy form library unless the scope grows.

### C2. Accessibility

- All labels already have `htmlFor` and inputs have `id` after Phase D.
- Add `aria-invalid` and `aria-describedby` pointing to error messages.
- Ensure the submit button is disabled while submitting and shows a clear loading state.

### C3. Submission flow

Choose one of these backends:

**Option 1 – Server Action (recommended for Next.js)**
- Create `app/actions/booking.ts` with `'use server'`.
- Validate the payload server-side using the same rules.
- Send an email via a provider such as Resend, SendGrid, or AWS SES, or post to a CRM/webhook.
- Return `{ success: boolean; error?: string }`.
- The widget uses `useActionState` or `useTransition` to handle pending/error states.

**Option 2 – Client-side API route**
- Create `app/api/booking/route.ts` that accepts a `POST` request.
- Validate and forward the booking.
- The widget posts with `fetch` and handles loading/error states.

**Option 3 – Simple hand-off (minimal)**
- Build a `mailto:` or `tel:` link from the form data.
- This is the smallest lift but the weakest UX.

Recommended: **Option 1 (Server Action + Resend or similar email service)**.

### C4. Confirmation UX

- Show a success message and reset the form after submission.
- Show field-level and form-level error messages on failure.
- Optionally log the lead to a simple JSON file or database later.

### C5. Reuse on a dedicated booking page

- Move the form UI into `components/BookingForm.tsx` so it can be used both in the widget on the homepage and on `app/book/page.tsx`.
- `BookingWidget.tsx` can then become a thin wrapper around `BookingForm`.

### C6. Tests

- Add a test for the validation helper using the project’s chosen test runner (e.g., Vitest or Jest).
- Add a component test for `BookingForm` that checks validation messages and success state.

---

## Suggested order of work

1. **B1 + B2 + B3**: scaffold the routes and shared components, and centralize content data.
2. **B4 + B5**: add metadata and fix all navigation links.
3. **C1 + C2 + C3 + C4**: make the booking form functional and wire it to a server action.
4. **C5 + C6**: extract `BookingForm` and add tests.
5. **B6**: add branded 404 and loading states.

## Dependencies to consider

- `resend` or `@sendgrid/mail` for email.
- `zod` if you prefer schema-based validation.
- `vitest` + `@testing-library/react` for tests.

## Notes

- Keep images in `public/` and use `next/image` where possible for performance.
- Do not hard-code contact details in components; keep them in `lib/content.ts`.
- Continue using Tailwind v4 utility classes; avoid adding a custom `tailwind.config.js` since the project uses the CSS-first `@theme` approach.
