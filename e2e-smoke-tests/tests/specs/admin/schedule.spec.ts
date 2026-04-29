import { test, expect } from '@playwright/test';
import { LoginPage, VerificationPage, Navigation, GroupCourseOverviewPage, GroupCourseSchedulePage } from '../../components';

const USERNAME  = process.env.ADMIN_USERNAME ?? '';
const PASSWORD  = process.env.ADMIN_PASSWORD ?? '';
const OTP       = process.env.ADMIN_OTP      ?? '';
const COACH_ID  = process.env.GC_COACH_ID    ?? '92b01698-fdf9-4178-b65d-c92d29901c88';

test.describe('Schedule', () => {
  test.beforeEach(async ({ page }) => {
    test.skip(
      !USERNAME || !PASSWORD || !OTP,
      'ADMIN_USERNAME / ADMIN_PASSWORD / ADMIN_OTP env vars not set',
    );

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(USERNAME, PASSWORD);

    const verificationPage = new VerificationPage(page);
    await verificationPage.enterCodeAndSignIn(OTP);
    await expect(page).toHaveURL(/\/en\/subtenant\/dashboard/);

    await page.getByRole('link', { name: 'Group Courses' }).click();
  });

  test('overview page', async ({ page }) => {
    // Step 1: Open the first course from the Group Courses list
    await page.locator('.cursor-pointer.transition-colors.hover\\:bg-muted').first().click();
    await page.waitForURL(/\/en\/subtenant\/agenda\/group-courses\/9a61df07-a78c-4150-b85e-1ca0ad258e9f/);

    // Step 2: Validate the Overview tab is active and all key elements are visible
    const overviewPage = new GroupCourseOverviewPage(page);
    await expect(overviewPage.courseTitle).toBeVisible();
    await expect(overviewPage.headerStatusBadge).toBeVisible();
    await expect(overviewPage.overviewTab).toHaveAttribute('aria-selected', 'true');
    await expect(overviewPage.scheduleTab).toHaveAttribute('aria-selected', 'false');
    await expect(overviewPage.editCourseButton).toBeVisible();

    // Step 3: Validate both content sections are present
    await expect(overviewPage.courseDetailsHeading).toBeVisible();
    await expect(overviewPage.attendanceCoachHeading).toBeVisible();
  });

  test('schedule page and validation ', async ({ page }) => {
    const nav = new Navigation(page);

    // Step 1: Record the event count on day 27 before adding a new series
    await nav.goToLocationCalendar();
    await page.waitForLoadState('networkidle');
    const dayCell = page.locator('div', { hasText: /^2703:05Retiring-DoNotAddNew/ });
    await dayCell.getByRole('button', { name: /more/ }).click();
    const eventCount = await dayCell.getByRole('button', { name: 'Retiring-DoNotAddNew' }).count();
    console.log(`Events on day 27 before adding series: ${eventCount + 3}`);

    // Step 2: Navigate to Group Courses and open the target course
    await nav.goToGroupCourses();
    await page.waitForLoadState('networkidle');
    await page.locator('.cursor-pointer.transition-colors.hover\\:bg-muted').first().click();
    await page.waitForURL(/\/en\/subtenant\/agenda\/group-courses\/9a61df07-a78c-4150-b85e-1ca0ad258e9f/);

    // Step 3: Switch to the Schedule tab and validate it loaded correctly
    const overviewPage = new GroupCourseOverviewPage(page);
    await overviewPage.clickScheduleTab();

    const schedulePage = new GroupCourseSchedulePage(page);
    await expect(schedulePage.scheduleTab).toHaveAttribute('aria-selected', 'true');
    await expect(schedulePage.ongoingSeriesToggle).toBeVisible();
    await expect(schedulePage.oneOffSessionsToggle).toBeVisible();
    await expect(schedulePage.seriesList).toBeVisible();
    await expect(schedulePage.seriesOverviewHeading).toBeVisible();
    await expect(schedulePage.sessionOverviewHeading).toBeVisible();
    await expect(schedulePage.addNewSeriesButton).toBeVisible();

    // Step 4: Add a new series — select coach and day, then save
    await schedulePage.clickAddNew();
    await schedulePage.selectCoach(COACH_ID);
    await schedulePage.selectDay('M');
    await schedulePage.submit();
    await schedulePage.saveAnyway();

    // Step 5: Wait for the form to close, reload and go to Dashboard
    await page.locator('.space-y-4').first().waitFor({ state: 'hidden' });
    await page.reload();
    await page.getByRole('link', { name: 'Dashboard' }).click();

    // Step 6: Return to Location Calendar and verify the event count increased
    await nav.goToLocationCalendar();
    await page.waitForLoadState('networkidle');
    const dayCell2 = page.locator('div', { hasText: /^2703:05Retiring-DoNotAddNew/ });
    await dayCell2.getByRole('button', { name: /more/ }).click();
    const eventCount2 = await dayCell2.getByRole('button', { name: 'Retiring-DoNotAddNew' }).count();
    console.log(`Events on day 27 after adding series: ${eventCount2 + 3}`);
    expect(eventCount2).toBeGreaterThan(eventCount);
  });
});
