import { test, expect } from '@playwright/test';
import { LoginPage, VerificationPage } from '../../components';

// Credentials are loaded from .env — tests that need them skip automatically if any are missing
const USERNAME          = process.env.ADMIN_USERNAME          ?? '';
const PASSWORD          = process.env.ADMIN_PASSWORD          ?? '';
const OTP               = process.env.ADMIN_OTP               ?? '';
const INVALID_OTP       = process.env.ADMIN_INVALID_OTP       ?? '';
const INVALID_USERNAME  = process.env.ADMIN_INVALID_USERNAME  ?? '';
const INVALID_PASSWORD  = process.env.ADMIN_INVALID_PASSWORD  ?? '';

// Login page UI and credential validation
test.describe('Login — smoke', () => {
  let loginPage: LoginPage;

  // Precondition: navigate to the login page before each test
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  // Verify all expected elements are present when the login page loads
  test('login page loads with all required elements', async () => {
    await expect(loginPage.pageHeading).toBeVisible();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.continueButton).toBeVisible();
  });

  // Submitting without any input should keep the user on the login page
  test('submitting empty fields stays on login page', async () => {
    await loginPage.submitCredentials();
    await expect(loginPage.pageHeading).toBeVisible();
  });

  // Wrong credentials must surface a meaningful error message
  test('invalid credentials show an error message', async () => {
    await loginPage.fillCredentials(INVALID_USERNAME, INVALID_PASSWORD);
    await loginPage.submitCredentials();
    await expect(loginPage.errorMessage).toHaveText('Incorrect username or password. Please try again.');
  });

  // Valid credentials should advance the user to the OTP verification step
  test('valid credentials advance to verification step', async ({ page }) => {
    test.skip(!USERNAME || !PASSWORD, 'ADMIN_USERNAME / ADMIN_PASSWORD env vars not set');
    await loginPage.login(USERNAME, PASSWORD);
    const verificationPage = new VerificationPage(page);
    await expect(verificationPage.pageHeading).toBeVisible();
  });
});

// OTP verification step after successful credential submission
test.describe('Verification — smoke', () => {
  // Precondition: complete the credentials step so every test starts on the verification page
  test.beforeEach(async ({ page }) => {
    test.skip(!USERNAME || !PASSWORD, 'ADMIN_USERNAME / ADMIN_PASSWORD env vars not set');
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(USERNAME, PASSWORD);
  });

  // Verify all expected elements are present on the verification page
  test('verification page loads with all required elements', async ({ page }) => {
    const verificationPage = new VerificationPage(page);
    await expect(verificationPage.pageHeading).toBeVisible();
    await expect(verificationPage.codeInput).toBeVisible();
    await expect(verificationPage.signInButton).toBeVisible();
    await expect(verificationPage.backToCredentialsLink).toBeVisible();
  });

  // The back link should return the user to the login page without completing sign-in
  test('back to credentials returns to login page', async ({ page }) => {
    const verificationPage = new VerificationPage(page);
    const loginPage = new LoginPage(page);
    await verificationPage.goBackToCredentials();
    await expect(loginPage.pageHeading).toBeVisible();
  });

  // An OTP that is not exactly 6 digits should show an inline validation error
  test('invalid OTP shows an error message', async ({ page }) => {
    const verificationPage = new VerificationPage(page);
    await verificationPage.fillCode(INVALID_OTP);
    await verificationPage.submit();
    await expect(verificationPage.errorMessage).toHaveText('Code must be exactly 6 digits');
  });

  // A valid OTP should complete the login flow and land on the dashboard
  test('valid OTP completes login and reaches the dashboard', async ({ page }) => {
    test.skip(!OTP, 'ADMIN_OTP env var not set');
    const verificationPage = new VerificationPage(page);
    await verificationPage.enterCodeAndSignIn(OTP);
    await expect(page).toHaveURL(/\/en\/subtenant\/dashboard/);
  });
});
