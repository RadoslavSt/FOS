import { Page, Locator } from '@playwright/test';

export class GroupCoursesPage {
  readonly page: Page;
  readonly pageHeading: Locator;
  readonly groupCoursesLink: Locator;
  readonly addGroupCourseButton: Locator;

  // Add Group Course form
  readonly addGroupCourseHeading: Locator;
  readonly courseNameInput: Locator;
  readonly descriptionInput: Locator;
  readonly photoUpload: Locator;
  readonly primaryCoachDropdown: Locator;
  readonly roomInput: Locator;
  readonly durationDropdown: Locator;
  readonly minAttendanceInput: Locator;
  readonly maxAttendanceInput: Locator;
  readonly bookingWindowInput: Locator;
  readonly cancelRefundWindowInput: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
  readonly backToGroupCoursesLink: Locator;

  constructor(page: Page) {
    this.page = page;

    // Group Courses list page
    this.pageHeading          = page.getByRole('heading', { name: 'Group Courses' });
    this.groupCoursesLink     = page.getByRole('link', { name: 'Group Courses' });
    this.addGroupCourseButton = page.getByText('Add Group Course');

    // Add Group Course form
    this.addGroupCourseHeading    = page.getByRole('heading', { name: 'Add Group Course' });
    this.courseNameInput          = page.getByLabel('Course Name');
    this.descriptionInput         = page.getByLabel('Description');
    this.photoUpload              = page.locator('input[type="file"]');
    this.primaryCoachDropdown     = page.getByLabel('Primary Coach');
    this.roomInput                = page.getByLabel('Room');
    this.durationDropdown         = page.getByLabel('Duration (minutes)');
    this.minAttendanceInput       = page.getByLabel('Min Attendance');
    this.maxAttendanceInput       = page.getByLabel('Max Attendance');
    this.bookingWindowInput       = page.getByLabel('Booking Window (days)');
    this.cancelRefundWindowInput  = page.getByLabel('Cancel / Refund Window (hours)');
    this.saveButton               = page.getByRole('button', { name: 'Save Group Course' });
    this.cancelButton             = page.getByRole('button', { name: 'Cancel' });
    this.backToGroupCoursesLink   = page.getByRole('link', { name: 'Back to Group Courses' });
  }

  async clickGroupCourses() {
    await this.groupCoursesLink.click();
  }

  async clickAddGroupCourse() {
    await this.addGroupCourseButton.click();
  }

  async saveGroupCourse() {
    await this.saveButton.click();
  }
}
