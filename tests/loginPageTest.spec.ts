//Importing from custom fixtures

/* 
import loginTestData from "../src/testData/loginTestData.json";
 Importing a JSON file into an ECMAScript module requires a 'type: "json"' 
 import attribute when 'module' is set to 'NodeNext'. 
 attach with { type: "json" } at the end.
*/

import { test, expect } from "../src/fixtures/pageFixtures.js";
import loginTestData from "../src/testData/loginTestData.json" with { type: "json" };
import { xlsxDDT } from "../src/utility/readXLSX_DDT.js";

test("Test for application URL validation", async ({ loginPage, page }) => {

    let pageUrl: string = await loginPage.getPageUrl();

    //Assert
    await expect(page).toHaveURL(/saucedemo/);
    console.log("Login page url matched : " + pageUrl);
})

test("Test for LoginPage title validation", async ({ loginPage, page }) => {

    let loginPageTitle: string = await loginPage.getPageTitle();

    //Assert
    await expect(page).toHaveTitle(/Labs/);
    console.log("Login page title matched.. Login page title is: " + loginPageTitle);
})

test("Test for Login functionality with valid credentials", async ({ loginPage, page }) => {

    // await loginPage.doLogin(loginTestData.validUser.username, loginTestData.validUser.password);
    await loginPage.doLogin(process.env.APP_USERNAME!, process.env.APP_PASSWORD!); //reading from environments

    //Assert
    await expect(page).toHaveURL(/inventory/);
    console.log("User successfully logged in & navigated to Inventory page.");

})

test("Test for Login functionality with invalid credentials", async ({ loginPage, page }) => {

    await loginPage.doLogin(loginTestData.invalidUser.username, loginTestData.invalidUser.password);

    //Assert for error message - Epic sadface: Username and password do not match any user in this service.
    expect(await loginPage.getErrorMessage()).toBeTruthy();
    // toBeTruthy() - Ensures that value is true in a boolean context, anything but false, 0, '', null, undefined or NaN. 
    // Use this method when you don't care about the specific value.

    console.log("The error message is: " + await loginPage.getErrorMessage());

})

//============================================================================================================

// ************************ Data Driven Testing ************************

//Data Driven testing using xlsxDDT
let dataSet = xlsxDDT("loginDataDDT");

for (let data of dataSet) {

    test(`Test for invalid login credentials with ${data.username}`, async ({ loginPage }) => {

        await loginPage.doLogin(data.username, data.password);
        expect(await loginPage.getErrorMessage()).toBeTruthy();
        console.log("Error message: " + await loginPage.getErrorMessage());
    })
}