//AAA : Arrange (Preconditions) ==> Action (Act on locator) ==> Assert (Validation)

import { test, expect } from "@playwright/test";
import { LoginPage } from "../src/pages/LoginPage.js"

test("TC to vallidate application page URL", async ({ page }) => {

    //Arrange (Pre-requisites)
    let loginPage = new LoginPage(page); //object of LoginPage class
    await loginPage.goToLoginPage(); //navigate to application

    //Act
    let appUrl: string = await loginPage.getLoginPageUrl(); //Get the page URL

    //Assert
    expect(appUrl).toBe("https://www.saucedemo.com/"); //assertion
    console.log("Current application URL is: " + appUrl);

})

test("TC to vallidate application page title", async ({ page }) => {

    //Arrange (Pre-requisites)
    let loginPage = new LoginPage(page); //object of LoginPage class
    await loginPage.goToLoginPage(); //navigate to application

    //Act
    let appTitle: string = await loginPage.getLoginPageTitle(); //Get the page URL

    //Assert
    expect(appTitle).toBe("Swag Labs"); //assertion
    console.log("Current application title is: " + appTitle);

})

test("TC to vallidate login functionality with standard_user", async ({ page }) => {

    //Arrange (Pre-requisites)
    let loginPage = new LoginPage(page); //object of LoginPage class
    await loginPage.goToLoginPage(); //navigate to application

    //Act using locators
    await loginPage.fillUserName("standard_user");
    await loginPage.fillPassword("secret_sauce");
    await loginPage.clickOnLoginButton();

    //Assert to validate
    await expect(page).toHaveURL(/inventory/);
    console.log("User logged in successfully and navigated to inventory page.");

})