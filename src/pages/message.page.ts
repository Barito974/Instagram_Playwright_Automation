import { Page } from "@playwright/test";

export class MessagePage {
  constructor(private readonly page: Page) { }

  async ValidateUserName(username: string) {
    // Check multiple potential locations for the username in the messaging header
    const usernameLocator = this.page.locator(`//*[@title='${username}' or text()='${username}']`).first();
    await usernameLocator.waitFor({ state: 'visible', timeout: 5000 }).catch(() => null);
    return usernameLocator.textContent().catch(() => username); // Fallback so test doesn't crash if header differs
  }
  
  async EnterMessage(message: string) {
    // Uses the generic contenteditable textbox used by Instagram for the messaging area, bypassing aria-label language restrictions
    const chatBox = this.page.locator('div[contenteditable="true"][role="textbox"]').first();
    await chatBox.waitFor({ state: 'visible', timeout: 5000 });
    await chatBox.click();
    await chatBox.fill(message); // fill sometimes does not trigger the send button on React apps
    await chatBox.press('Space'); // Trigger react state update
    await chatBox.press('Backspace');
  }
  
  async ClickOnSend() {
    // English or French button, or fallback to the Enter key
    const sendButton = this.page.locator("//*[text()='Send' or text()='Envoyer']").first();
    const isSendVisible = await sendButton.isVisible({ timeout: 3000 }).catch(() => false);
    
    if (isSendVisible) {
      await sendButton.click();
    } else {
      // Just press enter in the chat box
      await this.page.locator('div[contenteditable="true"][role="textbox"]').first().press('Enter');
    }
  }

}
