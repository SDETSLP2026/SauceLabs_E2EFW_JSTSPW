//To create your own fixture, use test.extend() to create a new test object that will include it.
import { test as base } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.js"
import { InventoryPage } from "../pages/InventoryPage.js"


//Define type of fixture
type pageFixtures = {
    //fixtureName:PageClassName
    loginPage: LoginPage,
    inventoryPage: InventoryPage;


}


//Extends the test object by defining fixtures and/or options that can be used in the tests.
export const test = base.extend<pageFixtures>({

    loginPage: async ({ page }, use) => {

        //Create an object of LoginPage class 
        let loginPage = new LoginPage(page);
        await loginPage.goToLoginPage();

        //Use the fixture value ina test
        //use() - It is a JS object which supply current fixture to test case 
        await use(loginPage);

    },

    inventoryPage: async ({ page }, use) => {
        //Create an object of InventoryPage class
        let inventoryPage = new InventoryPage(page);

        //Use the fixture value ina test
        await use(inventoryPage);

    }
})

export { expect } from "@playwright/test";