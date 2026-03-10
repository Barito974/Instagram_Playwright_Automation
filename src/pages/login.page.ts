import { Page, expect } from "@playwright/test";

export class LoginPage {
  constructor(private readonly page: Page) { }


  async navigateToInstagram(appUrl: string) {
    await this.page.goto(appUrl);
    try {
      // Wait for and click the "Decline optional cookies" / "Decline All Cookies" button if present
      const declineButton = this.page.locator('button:has-text("Decline optional cookies"), button:has-text("Decline All Cookies")');
      await declineButton.waitFor({ state: 'visible', timeout: 5000 });
      await declineButton.click();
    } catch (error) {
      console.log("No cookie banner found or timed out.");
    }
  }
  async loginToInstagram(email: string, password: string) {
    // 1. Enter email/username
    const usernameInput = this.page.locator('input[name="username"], input[name="email"]').first();
    await usernameInput.click();
    await usernameInput.fill(""); // Clear in case there's something
    await usernameInput.pressSequentially(email, { delay: 50 }); // Simulate typing to trigger front-end validation

    // 2. Enter password
    const passwordInput = this.page.locator('input[name="password"], input[name="pass"]').first();
    await passwordInput.click();
    await passwordInput.fill("");
    await passwordInput.pressSequentially(password, { delay: 50 });

    // 3. Locate the submit button and Wait for it to be enabled 
    // (Instagram sets aria-disabled="true" initially until valid input is given)
    const submitBtn = this.page.locator('button[type="submit"], div[role="button"]:has-text("Se connecter"), div[role="button"]:has-text("Log in")').first();

    // Explicitly wait until the button is no longer disabled
    // wait for either 'disabled' attribute to disappear or 'aria-disabled' to be false
    await expect(submitBtn).toBeEnabled({ timeout: 15000 });

    // 4. Click
    await submitBtn.click();
  }
}
