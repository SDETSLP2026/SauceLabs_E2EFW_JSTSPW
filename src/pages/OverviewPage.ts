import { Page, Locator } from "@playwright/test";

export class OverviewPage {
    //Locators - Declare webElements as 'private readonly'
    private readonly page: Page;
    private readonly productName: Locator;
    private readonly paymentData: Locator;
    private readonly cancelButton: Locator;
    private readonly finishButton: Locator;
    private readonly successMessage: Locator;

    //Constructor - Define locators
    constructor(page: Page) {

        this.page = page;
        this.productName = page.locator("div.inventory_item_name");
        this.paymentData = page.locator("div.summary_info div[class$='label']");
        this.cancelButton = page.getByRole("button", { name: 'Cancel' });
        this.finishButton = page.getByRole("button", { name: 'Finish' });
        this.successMessage = page.locator("h2.complete-header");
    }

    //Methods (Actions on the locators) as 'public'

    async getFinalProductDetails(): Promise<string> {
        return await this.productName.innerText();
    }

    async getPaymentDetails(): Promise<string[]> {
        await this.paymentData.first().waitFor({ state: 'visible' });
        return await this.paymentData.allInnerTexts();
    }

    async clickOnCancel() {
        await this.cancelButton.click();
    }

    async completeProductPurchase() {
        this.finishButton.click();
    }

    async getSuccessMessage(): Promise<string> {
        return await this.successMessage.innerText();
    }

}