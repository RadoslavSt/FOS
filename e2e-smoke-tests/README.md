# E2E Smoke Tests

Playwright-based smoke tests for the FOS Admin panel.

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

---

## Setup

### 1. Install dependencies

Open a terminal, navigate to the project folder and run:

```bash
npm install
```

### 2. Install Playwright browsers

```bash
npx playwright install
```

### 3. Configure environment variables

Copy the example env file and fill in your credentials:

```bash
cp .env.example .env
```

Then open `.env` and fill in the values:

```
BASE_URL=https://admin-dev.futureofsportcloud.com

# Valid admin credentials
ADMIN_USERNAME=your_username
ADMIN_PASSWORD=your_password
ADMIN_OTP=your_otp_code

# Invalid credentials used for negative tests
ADMIN_INVALID_OTP=123
ADMIN_INVALID_USERNAME=wrong_user
ADMIN_INVALID_PASSWORD=wrong_pass

# Name of an existing coach as it appears in the dropdown (optional — defaults to 'David N')
GC_COACH_NAME=David N
```

> **Note:** Any test that requires credentials will be **automatically skipped** if the corresponding env vars are not set.

---

## Running the tests

| Command | Description |
|---|---|
| `npm test` | Run all tests in headless mode |
| `npm run test:admin` | Run only the admin test suite |
| `npm run test:headed` | Run tests with the browser visible |
| `npm run test:ui` | Open the Playwright interactive UI |
| `npm run report` | Open the last HTML test report |

---

## Test suites

### Login — `loginToTheSystem.spec.ts`
Covers the full login flow:
- Login page renders with all required elements
- Submitting empty fields keeps the user on the login page
- Invalid credentials show an error message
- Valid credentials advance to the OTP verification step
- Verification page renders with all required elements
- Back link returns to the login page
- Invalid OTP shows a validation error
- Valid OTP completes login and lands on the dashboard

### Group Courses — `createGroupCourses.spec.ts`
Covers creating a group course (requires full login as precondition):
- Navigation link leads to the Group Courses list
- Add Group Course button opens the form with all required fields
- Cancel dismisses the form and returns to the list
- Full create flow: fill course info, upload and crop a photo, select coach and room, save

---

## Viewing results

After a test run, open the HTML report with:

```bash
npm run report
```

Failed tests include a screenshot and a Playwright trace that can be opened at [trace.playwright.dev](https://trace.playwright.dev).
