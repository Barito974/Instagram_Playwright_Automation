import { Page } from "@playwright/test";

export class LandingPage {
  constructor(private readonly page: Page) { }

  async ValidateDashboardText() {
    return await this.page.getByText("Not now").click();
  }
  async SearchUser(username: string) {
    await this.page.locator("//*[@aria-label='Search']").click();
    await this.page.locator("//*[@placeholder='Search']").first().fill(username);
    await this.page.locator(`//*[text()='${username}']`).click();
  }
}
