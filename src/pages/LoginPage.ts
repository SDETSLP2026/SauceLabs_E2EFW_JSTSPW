/*
Every page class must follow the rule of encapsulations.
Encapsulation = private data + public method.
*/


import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage.js";

export class LoginPage //extends BasePage {
{
    //Declare WebElements

    private readonly page: Page;
    private readonly username: Locator;
    private readonly password: Locator;
    private readonly loginButton: Locator;
    private readonly errorMessage: Locator;

    //---------------------------------------------------------------

    //Constructor is written to initialize a page object for the respective class.

    //Constructor to assign locators
    constructor(page: Page) {
        //super(page);
        this.page = page;
        this.username = page.getByPlaceholder("Username");
        this.password = page.getByPlaceholder("Password");
        this.loginButton = page.locator("#login-button");
        this.errorMessage = page.locator("h3[data-test = 'error']");
    }

    //---------------------------------------------------------------

    //Methods (Actions on the locators)
    async goToLoginPage(): Promise<void> {
        //await this.page.goto("https://www.saucedemo.com");
        await this.page.goto("/"); //This will work only for default baseURL set in pw.config.ts
    }

    async getPageUrl(): Promise<string> {
        return this.page.url();
    }

    async getPageTitle(): Promise<string> {
        return await this.page.title();
    }

    async fillUserName(un: string): Promise<void> {
        await this.username.waitFor({ state: 'visible' });
        await this.username.fill(un);
    }

    async fillPassword(pw: string): Promise<void> {
        await this.password.waitFor({ state: 'visible' });
        await this.password.fill(pw);
    }

    async clickOnLoginButton() {
        await this.loginButton.waitFor({ state: 'visible' });
        await this.loginButton.click();
    }

    async doLogin(un: string, pw: string) {

        await this.username.fill(un);
        await this.password.fill(pw);
        await this.loginButton.click();

    }

    async getErrorMessage(): Promise<string> {

        return await this.errorMessage.innerText();
    }
}