/*
BasePage class is required to initialize every 'page:Page' - object/class (e.g. for login/register/any other page)
public variables - can be accessed throughout the folder structure.
private variables - can be accessed within that class only.
protected variables - can be accessed in same or child class only.
*/

import { Page } from "@playwright/test";

export class BasePage {
    protected readonly page;

    constructor(page: Page) {
        this.page = page;
    }

    //Reusable methods

    async getPageTitle(): Promise<string> {
        return await this.page.title();
    }

    async getPageUrl(): Promise<string> {
        return this.page.url();
    }
}