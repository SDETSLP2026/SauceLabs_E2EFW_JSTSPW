import { log } from "reporting-labs";
import { test, expect } from "../src/fixtures/pageFixtures.js";
import checkoutTestData from "../src/testData/checkoutTestData.json" with {type: 'json'};


test.beforeEach(async ({ loginPage, inventoryPage, cartPage }) => {

    //Pre-requisite 1 - The user must be logged in
    // await loginPage.doLogin(loginTestData.validUser.username, loginTestData.validUser.password);
    await loginPage.doLogin(process.env.APP_USERNAME!, process.env.APP_PASSWORD!); //reading from environments

    //Pre-requisite 2 - The product should be added into cart
    await inventoryPage.addProductToCart(process.env.PRODUCT_NAME!);

    //Pre-requisite 3 - Open the cart page & click on checkout button
    await cartPage.navigateToCartPage();
    await cartPage.clickCheckoutButton();

})

test("Test for checkout process", async ({ checkoutPage, page }) => {
    await checkoutPage.enterCustomerDetails(checkoutTestData.customer.firstName, checkoutTestData.customer.lastName, checkoutTestData.customer.postalCode);
    await checkoutPage.continueToCheckout();

    await expect(page).toHaveURL(/checkout\-step\-two\.html/);
    console.log("User is navigated to Checkout Step 2 i.e. Overview page.");

})

test("Test for cancel checkout process", async ({ checkoutPage, page }) => {
    await checkoutPage.clickOnCancelButton();
    await expect(page).toHaveURL(/cart\.html/);
    console.log("checkout process is cancelled & user is navigated to cart page.");
})