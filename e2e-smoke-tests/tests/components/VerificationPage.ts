import { Page, Locator } from '@playwright/test';

export class VerificationPage {
  readonly page: Page;
  readonly pageHeading: Locator;
  readonly codeInput: Locator;
  readonly signInButton: Locator;
  readonly backToCredentialsLink: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageHeading           = page.getByRole('heading', { name: 'Verification' });
    this.codeInput             = page.getByLabel('Verification Code');
    this.signInButton          = page.getByRole('button', { name: 'Sign In' });
    // rendered as link or button depending on implementation
    this.backToCredentialsLink = page.getByRole('link', { name: 'Back to credentials' })
                                     .or(page.getByRole('button', { name: 'Back to credentials' }));
    this.errorMessage          = page.locator('p.text-xs.text-red-500');
  }

  async fillCode(code: string) {
    await this.codeInput.fill(code);
  }

  async submit() {
    await this.signInButton.click();
  }

  async enterCodeAndSignIn(code: string) {
    await this.fillCode(code);
    await this.submit();
  }

  async goBackToCredentials() {
    await this.backToCredentialsLink.click();
  }
}
