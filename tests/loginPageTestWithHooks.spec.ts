//AAA : Arrange (Preconditions) ==> Action (Act on locator) ==> Assert (Validation)

import { test, expect } from "@playwright/test";
import { LoginPage } from "../src/pages/LoginPage.js"

//beforeEach(): this hook will run before every test case

let loginPage: LoginPage; //Created a global variable to avoid errors

test.beforeEach(async ({ page }) => {
    //Arrange (Pre-requisites)
    loginPage = new LoginPage(page); //object of LoginPage class
    await loginPage.goToLoginPage(); //navigate to application

})


test("TC to vallidate application page URL", async ({ page }) => {

    //Arrange (Pre-requisites) - This is a common code shifted in beforeEach hook
    // let loginPage = new LoginPage(page); //object of LoginPage class
    // await loginPage.goToLoginPage(); //navigate to application

    //Act
    let appUrl: string = await loginPage.getLoginPageUrl(); //Get the page URL

    //Assert
    expect(appUrl).toBe("https://www.saucedemo.com/"); //assertion
    console.log("Current application URL is: " + appUrl);

})

test("TC to vallidate application page title", async ({ page }) => {

    //Arrange (Pre-requisites)  - This is a common code shifted in beforeEach hook
    // let loginPage = new LoginPage(page); //object of LoginPage class
    // await loginPage.goToLoginPage(); //navigate to application

    //Act
    let appTitle: string = await loginPage.getLoginPageTitle(); //Get the page URL

    //Assert
    expect(appTitle).toBe("Swag Labs"); //assertion
    console.log("Current application title is: " + appTitle);

})

test("TC to vallidate login functionality with standard_user", async ({ page }) => {

    //Arrange (Pre-requisites)  - This is a common code shifted in beforeEach hook
    // let loginPage = new LoginPage(page); //object of LoginPage class
    // await loginPage.goToLoginPage(); //navigate to application

    //Act using locators - These steps are replaced by the code written for doLogin()
    // await loginPage.fillUserName("standard_user");
    // await loginPage.fillPassword("secret_sauce");
    // await loginPage.clickOnLoginButton();

    await loginPage.doLogin("standard_user", "secret_sauce");

    //Assert to validate
    await expect(page).toHaveURL(/inventory/);
    console.log("User logged in successfully and navigated to inventory page.");

})