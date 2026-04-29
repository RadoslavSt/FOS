# Test Approach — E2E Smoke Tests

## Overview

This project contains end-to-end smoke tests for the admin panel of the **Future of Sport** platform, written with [Playwright](https://playwright.dev/) and TypeScript using the **Page Object Model (POM)** pattern.

---

## Structure

```
e2e-smoke-tests/
├── tests/
│   ├── components/          # Page Object classes (locators + actions)
│   │   ├── LoginPage.ts
│   │   ├── VerificationPage.ts
│   │   ├── Navigation.ts
│   │   ├── GroupCoursesPage.ts
│   │   ├── AddGroupCoursePage.ts
│   │   ├── GroupCourseOverviewPage.ts
│   │   ├── GroupCourseSchedulePage.ts
│   │   ├── SchedulePage.ts
│   │   ├── Header.ts
│   │   └── index.ts
│   ├── fixtures/
│   │   └── test-photo.webp  # Shared test assets
│   └── specs/
│       └── admin/
│           ├── loginToTheSystem.spec.ts
│           ├── createGroupCourses.spec.ts
│           └── schedule.spec.ts
├── playwright.config.ts
└── .env                     # Credentials (not committed)
```

---

## Page Object Model (POM)

- **Page Objects** live in `tests/components/` — they contain locators (in the constructor) and action methods only. No assertions.
- **Spec files** live in `tests/specs/` — they contain test logic, assertions, and step comments. No raw selectors.
- All components are exported through `tests/components/index.ts`.

---

## Credentials & Environment Variables

All sensitive values are loaded from a `.env` file and never hard-coded in tests.

| Variable | Purpose |
|---|---|
| `ADMIN_USERNAME` | Admin login username |
| `ADMIN_PASSWORD` | Admin login password |
| `ADMIN_OTP` | One-time password for 2FA |
| `ADMIN_INVALID_USERNAME` | Used for negative login tests |
| `ADMIN_INVALID_PASSWORD` | Used for negative login tests |
| `ADMIN_INVALID_OTP` | Used for invalid OTP tests |
| `GC_COACH_NAME` | Coach display name for Group Course creation |
| `GC_COACH_ID` | Coach UUID for series creation (defaults to known test value) |

Tests skip automatically when required env vars are missing.

---

## Test Suites

### `loginToTheSystem.spec.ts`
Covers the login and OTP verification flow:
- Login page loads with all required elements
- Submitting empty fields stays on login page
- Invalid credentials show an error message
- Valid credentials advance to verification step
- Verification page loads with all required elements
- Back to credentials returns to login page
- Invalid OTP shows an error message
- Valid OTP completes login and reaches the dashboard

### `createGroupCourses.spec.ts`
Covers creating a new Group Course:
- Navigates to Group Courses via sidebar
- Fills course name, description, uploads a photo (from `tests/fixtures/test-photo.webp`)
- Selects a coach and room
- Saves and validates the save-error banner (optional fields intentionally left empty)

### `schedule.spec.ts`
Covers the Group Course detail page — Overview and Schedule tabs:

**overview page**
- Opens a course from the Group Courses list
- Validates the Overview tab is active
- Validates course title, status badge, Edit Course button, and both content section headings

**schedule page and validation**
- Records event count on day 27 in Location Calendar (before)
- Navigates to the course Schedule tab and validates all UI elements
- Adds a new series (coach + day selection) and saves
- Waits for the form to close, reloads, navigates to Dashboard
- Returns to Location Calendar and asserts the event count on day 27 increased

---

## Conventions

- Use `getByRole` as the primary locator strategy; fall back to `getByLabel`, `getByText`, `getByTestId`, then CSS class only as a last resort
- Use `waitForURL` after navigation clicks; use `waitForLoadState('networkidle')` after navigating to data-heavy pages
- Use `waitFor({ state: 'hidden' })` to detect modal/form close instead of arbitrary sleeps
- Add step comments (`// Step N: ...`) in every test to describe the flow
- Shared test images must be committed to `tests/fixtures/` — never reference local absolute paths
