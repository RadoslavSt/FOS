import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly pageHeading: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly continueButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageHeading    = page.getByRole('heading', { name: 'Sign in' });
    this.usernameInput  = page.getByLabel('Username');
    this.passwordInput  = page.getByLabel('Password');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.errorMessage   = page.locator('.mb-4.flex.items-center.gap-2.rounded-lg.border.border-red-200.bg-red-50.p-3.text-sm.text-red-700');
  }

  async goto() {
    await this.page.goto('/');
  }

  async fillCredentials(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
  }

  async submitCredentials() {
    await this.continueButton.click();
  }

  async login(username: string, password: string) {
    await this.fillCredentials(username, password);
    await this.submitCredentials();
  }
}
