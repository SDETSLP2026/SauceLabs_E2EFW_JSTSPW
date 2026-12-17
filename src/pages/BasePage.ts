/*
BasePage class is required to initialize every page object/class (login/register/any other page)
public variables - can be accessed throughout the folder structure.
private variables - can be accessed within that class only.
protected variables - can be accessed in same or child class.
*/


import { Page } from "@playwright/test";

export class BasePage {
    protected readonly page;

    constructor(page: Page) {
        this.page = page;
    }
}