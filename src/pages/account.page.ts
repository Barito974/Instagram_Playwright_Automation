import { expect, Page } from "@playwright/test";

export class AccountPage {
  constructor(private readonly page: Page) { }
  async ClickOnMessageonAccountPage() {
    const directMessageBtn = this.page.locator("//*[text()='Message' or text()='Contacter']").first();
    const isDirectVisible = await directMessageBtn.isVisible({ timeout: 4000 }).catch(() => false);

    if (isDirectVisible) {
      await directMessageBtn.click();
    } else {
      // Intelligently fallback to the Options (Burger) Menu if there is no direct message button.
      await this.page.locator("svg[aria-label='Options']").click();
      await this.page.locator("//*[text()='Send message' or text()='Envoyer un message']").first().click();
    }
  }
}
