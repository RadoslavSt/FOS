import { Page, Locator } from '@playwright/test';

export class AddGroupCoursePage {
  readonly page: Page;

  readonly pageHeading: Locator;
  readonly backButton: Locator;
  readonly cancelButton: Locator;
  readonly saveButton: Locator;

  // Info card
  readonly courseNameInput: Locator;
  readonly descriptionTextarea: Locator;
  readonly photoInput: Locator;
  readonly photoUploadButton: Locator;
  readonly applyCropButton: Locator;

  // Duration & Attendance card
  readonly primaryCoachSelect: Locator;
  readonly roomInput: Locator;
  readonly durationSelect: Locator;
  readonly minAttendanceInput: Locator;
  readonly maxAttendanceInput: Locator;
  readonly bookingWindowInput: Locator;
  readonly cancelWindowInput: Locator;
  readonly saveError: Locator;

  constructor(page: Page) {
    this.page = page;

    this.pageHeading   = page.getByRole('heading', { name: 'Add Group Course' });
    this.backButton    = page.getByRole('button', { name: 'Back to Group Courses' });
    this.cancelButton  = page.getByTestId('cancel-group-course-btn');
    this.saveButton    = page.getByTestId('save-group-course-btn');

    this.courseNameInput      = page.getByTestId('gc-name');
    this.descriptionTextarea  = page.getByTestId('gc-description');
    this.photoInput           = page.getByTestId('gc-photo-input');
    this.photoUploadButton    = page.getByText('Click to upload a photo');
    this.applyCropButton      = page.getByTestId('crop-apply-btn');

    this.primaryCoachSelect  = page.getByTestId('gc-coach');
    this.roomInput           = page.getByTestId('gc-room');
    this.durationSelect      = page.getByTestId('gc-duration');
    this.minAttendanceInput  = page.getByTestId('gc-min');
    this.maxAttendanceInput  = page.getByTestId('gc-max');
    this.bookingWindowInput  = page.getByTestId('gc-booking-window');
    this.cancelWindowInput   = page.getByTestId('gc-cancel-window');
    this.saveError           = page.getByTestId('save-error');
  }

  async fillCourseInfo(name: string, description: string) {
    await this.courseNameInput.fill(name);
    await this.descriptionTextarea.fill(description);
  }

  async selectCoach(coachName: string) {
    await this.primaryCoachSelect.selectOption({ label: coachName });
  }

  async fillRoom(room: string) {
    await this.roomInput.fill(room);
  }

  async selectDuration(minutes: string) {
    await this.durationSelect.selectOption(minutes);
  }

  async fillAttendance(min: string, max: string) {
    await this.minAttendanceInput.fill(min);
    await this.maxAttendanceInput.fill(max);
  }

  async fillBookingWindow(days: string) {
    await this.bookingWindowInput.fill(days);
  }

  async fillCancelWindow(hours: string) {
    await this.cancelWindowInput.fill(hours);
  }

  async uploadPhoto(filePath: string) {
    const [fileChooser] = await Promise.all([
      this.page.waitForEvent('filechooser'),
      this.photoUploadButton.click(),
    ]);
    await fileChooser.setFiles(filePath);
  }

  async save() {
    await this.saveButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }

  async goBack() {
    await this.backButton.click();
  }
}
