import { Page, Locator } from '@playwright/test';

export class Navigation {
  readonly page: Page;
  readonly groupCoursesLink: Locator;
  readonly locationCalendarLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.groupCoursesLink     = page.getByRole('link', { name: 'Group Courses' });
    this.locationCalendarLink = page.getByRole('link', { name: 'Location Calendar' });
  }

  async goToGroupCourses() {
    await this.groupCoursesLink.click();
  }

  async goToLocationCalendar() {
    await this.locationCalendarLink.click();
  }
}
