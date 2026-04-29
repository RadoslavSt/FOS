import { Page, Locator } from '@playwright/test';

export class GroupCourseSchedulePage {
  readonly page: Page;

  readonly overviewTab: Locator;
  readonly scheduleTab: Locator;
  readonly scheduleTabPanel: Locator;

  readonly ongoingSeriesToggle: Locator;
  readonly oneOffSessionsToggle: Locator;

  readonly addNewSeriesButton: Locator;
  readonly seriesList: Locator;

  readonly seriesOverviewHeading: Locator;
  readonly sessionOverviewHeading: Locator;

  readonly weekPrevButton: Locator;
  readonly weekNextButton: Locator;

  // Add New Series form
  readonly coachDropdown: Locator;
  readonly submitButton: Locator;
  readonly saveAnywayButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.overviewTab      = page.getByRole('tab', { name: 'Overview' });
    this.scheduleTab      = page.getByRole('tab', { name: 'Schedule' });
    this.scheduleTabPanel = page.getByRole('tabpanel', { name: 'Schedule' });

    this.ongoingSeriesToggle  = page.getByRole('button', { name: 'Ongoing Series' });
    this.oneOffSessionsToggle = page.getByRole('button', { name: 'One-off Sessions' });

    this.addNewSeriesButton = page.getByRole('button', { name: 'Add New' });
    this.seriesList         = page.getByTestId('series-list');

    this.seriesOverviewHeading  = page.getByRole('heading', { name: 'Series Overview' });
    this.sessionOverviewHeading = page.getByText('Session Overview');

    this.weekPrevButton = page.getByTestId('week-prev-btn');
    this.weekNextButton = page.getByTestId('week-next-btn');

    // Add New Series form
    this.coachDropdown   = page.getByRole('combobox').first();
    this.submitButton    = page.getByTestId('schedule-submit-btn');
    this.saveAnywayButton = page.getByRole('button', { name: 'Save Anyway' });
  }

  getSeriesItem(labelText: string | RegExp): Locator {
    return this.seriesList.getByRole('button', { name: labelText });
  }

  async clickAddNew() {
    await this.addNewSeriesButton.click();
  }

  async switchToOneOffSessions() {
    await this.oneOffSessionsToggle.click();
  }

  async switchToOngoingSeries() {
    await this.ongoingSeriesToggle.click();
  }

  async selectCoach(optionValue: string) {
    await this.coachDropdown.selectOption(optionValue);
  }

  async selectDay(day: string) {
    await this.page.getByRole('button', { name: day, exact: true }).click();
  }

  async submit() {
    await this.submitButton.click();
  }

  async saveAnyway() {
    await this.saveAnywayButton.click();
  }
}
