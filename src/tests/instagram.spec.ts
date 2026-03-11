import { test, expect } from "@playwright/test";
import { EMAIL, PASSWORD, APPLICATION_URL, TARGETS } from "./constants/app.constant";
import { LandingPage } from "../pages/landing.page";
import { AccountPage } from "../pages/account.page";
import { MessagePage } from "../pages/message.page";
import { LoginPage } from "../pages/login.page";

test.describe("Instagram E2E Test", () => {
  let landingPage: LandingPage;
  let accountPage: AccountPage;
  let messagePage: MessagePage;
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    landingPage = new LandingPage(page);
    accountPage = new AccountPage(page);
    messagePage = new MessagePage(page);
  });

  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
      const html = await page.content();
      const fs = require("fs");
      const path = require("path");

      const safeTitle = testInfo.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const directory = path.join(process.cwd(), 'test-results', 'html-failures');

      if (!fs.existsSync(directory)) {
        fs.mkdirSync(directory, { recursive: true });
      }

      const filepath = path.join(directory, `failed-${safeTitle}-${timestamp}.html`);
      fs.writeFileSync(filepath, html);
      console.log(`Saved HTML for failed test to: ${filepath}`);
    }
  });

  for (const { username, message } of TARGETS) {
    test(`Login, Search User, and Send a Message to ${username}`, async ({ page }) => {
      // Step 1: Login to Instagram
      await test.step("Login to Instagram", async () => {
        await loginPage.navigateToInstagram(APPLICATION_URL);
        await loginPage.loginToInstagram(EMAIL, PASSWORD);
      });

      // Step 2: Search for a user
      await test.step("Search for a user on the Landing Page", async () => {
        await landingPage.SearchUser(username);
      });

      // Step 3: Click on the message button
      await test.step("Click on the message button on the Account page", async () => {
        await accountPage.ClickOnMessageonAccountPage();
      });

      // Step 4: Validate the username
      await test.step("Validate the username on the Message Page", async () => {
        const userName = await messagePage.ValidateUserName(username);
        expect(userName).toBe(username);
      });

      // Step 5: Enter and send a message
      await test.step("Enter and send a message", async () => {
        await messagePage.EnterMessage(message);
        await messagePage.ClickOnSend();
      });
    });
  }
});
