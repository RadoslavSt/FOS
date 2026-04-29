import { Page, Locator } from '@playwright/test';

export class GroupCourseOverviewPage {
  readonly page: Page;

  readonly backToGroupCoursesLink: Locator;
  readonly courseTitle: Locator;
  readonly headerStatusBadge: Locator;

  readonly overviewTab: Locator;
  readonly scheduleTab: Locator;
  readonly overviewTabPanel: Locator;
  readonly editCourseButton: Locator;

  readonly courseDetailsHeading: Locator;
  readonly attendanceCoachHeading: Locator;

  constructor(page: Page) {
    this.page = page;

    this.backToGroupCoursesLink = page.getByRole('link', { name: 'Back to Group Courses' });
    this.courseTitle            = page.getByRole('heading', { level: 1 });
    this.headerStatusBadge      = page.getByText('published').first();

    this.overviewTab      = page.getByRole('tab', { name: 'Overview' });
    this.scheduleTab      = page.getByRole('tab', { name: 'Schedule' });
    this.overviewTabPanel = page.getByRole('tabpanel', { name: 'Overview' });
    this.editCourseButton = page.getByRole('button', { name: 'Edit Course' });

    this.courseDetailsHeading    = this.overviewTabPanel.getByRole('heading', { name: 'Course Details' });
    this.attendanceCoachHeading  = this.overviewTabPanel.getByRole('heading', { name: 'Attendance & Coach' });
  }

  async clickEditCourse() {
    await this.editCourseButton.click();
  }

  async clickScheduleTab() {
    await this.scheduleTab.click();
  }

  async clickBackToGroupCourses() {
    await this.backToGroupCoursesLink.click();
  }
}
