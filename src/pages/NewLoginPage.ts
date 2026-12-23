// The below mentioned setup should be done in case if we want to design without BasePage class.

import { Locator, Page } from "@playwright/test";

export class NewLoginPage {
    //Locators
    private readonly page: Page;
    private readonly username: Locator;
    private readonly password: Locator;
    private readonly loginButton: Locator;


    constructor(page: Page) {

        this.page = page;
        this.username = page.getByPlaceholder("Username");
        this.password = page.getByPlaceholder("Password");
        this.loginButton = page.getByRole("button", { name: 'Login' });

    }


    //methods
    async gotoLoginPage(): Promise<void> {
        await this.page.goto("/");
        // We have mentioned page url in pw.config.ts file so here we are mentioning relative path.

    }

    async doLogin(username: string, password: string) {

        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();

    }

}