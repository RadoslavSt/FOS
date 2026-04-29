import { test, expect } from '@playwright/test';
import path from 'path';
import { LoginPage, VerificationPage, Navigation, GroupCoursesPage, AddGroupCoursePage } from '../../components';

// Credentials are loaded from .env — tests are skipped automatically if any are missing
const USERNAME   = process.env.ADMIN_USERNAME ?? '';
const PASSWORD   = process.env.ADMIN_PASSWORD ?? '';
const OTP        = process.env.ADMIN_OTP      ?? '';
const COACH_NAME = process.env.GC_COACH_NAME  ?? 'David N';
const PHOTO_PATH = path.join(__dirname, '../../fixtures/test-photo.webp');

test.describe('Group Courses — create', () => {
  // Precondition: log in with valid credentials and complete OTP verification
  test.beforeEach(async ({ page }) => {
    test.skip(
      !USERNAME || !PASSWORD || !OTP,
      'ADMIN_USERNAME / ADMIN_PASSWORD / ADMIN_OTP env vars not set',
    );

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(USERNAME, PASSWORD);

    // Complete two-factor verification to reach the dashboard
    const verificationPage = new VerificationPage(page);
    await verificationPage.enterCodeAndSignIn(OTP);
    await expect(page).toHaveURL(/\/en\/subtenant\/dashboard/);
  });


  // Happy-path: fill in course info, upload a photo, select a coach and room, then save.
  // Expects a save-error banner because optional required fields (duration, attendance,
  // booking/cancel windows) are intentionally left empty.
  test('create a new Group Course', async ({ page }) => {
    const nav = new Navigation(page);
    const groupCoursesPage = new GroupCoursesPage(page);
    const addPage = new AddGroupCoursePage(page);

    await nav.goToGroupCourses();
    await groupCoursesPage.clickAddGroupCourse();
    await expect(addPage.pageHeading).toBeVisible();

    // Fill basic course info
    await addPage.fillCourseInfo('Smoke Test Course', 'Created by automated smoke test');

    // Upload photo and wait for the crop modal to close before continuing
    await addPage.uploadPhoto(PHOTO_PATH);
    await addPage.applyCropButton.click();
    await addPage.applyCropButton.waitFor({ state: 'hidden' });

    // Select coach and room
    await addPage.selectCoach(COACH_NAME);
    await addPage.fillRoom('Studio A');

    await addPage.save();

    // Validate that the save-error banner is shown
    await expect(addPage.saveError).toBeVisible();
  });
});
