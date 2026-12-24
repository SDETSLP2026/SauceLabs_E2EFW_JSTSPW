//To create your own fixture, use test.extend() to create a new test object that will include it.
import { test as base } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.js";
import { InventoryPage } from "../pages/InventoryPage.js";
import { CartPage } from "../pages/CartPage.js";
import { CheckoutPage } from "../pages/CheckoutPage.js";
import { OverviewPage } from "../pages/OverviewPage.js";


//Define type of fixture
type pageFixtures = {
    //fixtureName:PageClassName
    loginPage: LoginPage,
    inventoryPage: InventoryPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
    overviewPage: OverviewPage;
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

    },

    cartPage: async ({ page }, use) => {
        //Create an object of CartPage class
        let cartPage = new CartPage(page);

        //Use the fixture value ina test
        await use(cartPage);

    },

    checkoutPage: async ({ page }, use) => {

        //Create an object of CheckoutPage class
        let checkoutPage = new CheckoutPage(page);

        //Use the fixture value ina test
        await use(checkoutPage);

    },

    overviewPage: async ({ page }, use) => {

        //Create an object of OverviewPage class
        let overviewPage = new OverviewPage(page);

        //Use the fixture value ina test
        await use(overviewPage);

    }


})

export { expect } from "@playwright/test";