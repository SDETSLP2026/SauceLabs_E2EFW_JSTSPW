import { Page, Locator } from "@playwright/test";
export class CheckoutPage {
    //Locators - Declare webElements as 'private readonly'
    private page: Page;
    private readonly firstName: Locator;
    private readonly lastName: Locator;
    private readonly postalCode: Locator;
    private readonly continueButton: Locator;
    private readonly cancelButton: Locator;

    //Constructor - Define locators

    constructor(page: Page) {
        this.page = page;
        this.firstName = page.getByPlaceholder("First Name");
        this.lastName = page.getByPlaceholder("Last Name");
        this.postalCode = page.getByPlaceholder("Zip/Postal Code");
        this.continueButton = page.getByRole("button", { name: 'Continue' });
        this.cancelButton = page.getByRole("button", { name: 'Cancel' });
    }

    //Methods (Actions on the locators) as 'public'

    async enterCustomerDetails(fn: string, ln: string, pc: string) {
        await this.firstName.fill(fn);
        await this.lastName.fill(ln);
        await this.postalCode.fill(pc);
    }

    async clickOnCancelButton() {
        this.cancelButton.click();
    }

    async continueToCheckout() {
        this.continueButton.click();
    }



}