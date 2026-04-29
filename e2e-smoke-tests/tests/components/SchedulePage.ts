import { Page, Locator } from '@playwright/test';

export class SchedulePage {
  readonly page: Page;
  readonly courseItem: Locator;

  constructor(page: Page) {
    this.page = page;
    this.courseItem = page.locator('.cursor-pointer.transition-colors.hover\\:bg-muted').first();
  }

  async clickCourse() {
    await this.courseItem.click();
  }
}
