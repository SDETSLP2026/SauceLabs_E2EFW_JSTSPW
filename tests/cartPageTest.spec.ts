import { assert } from "node:console";
import { test, expect } from "../src/fixtures/pageFixtures.js";
import { CartPage } from "../src/pages/CartPage.js";

test.beforeEach(async ({ loginPage, inventoryPage }) => {

    //Pre-requisite 1 - The user must be logged in
    // await loginPage.doLogin(loginTestData.validUser.username, loginTestData.validUser.password);
    await loginPage.doLogin(process.env.APP_USERNAME!, process.env.APP_PASSWORD!); //reading from environments

    //Pre-requisite 2 - The product should be added into cart
    await inventoryPage.addProductToCart(process.env.PRODUCT_NAME!);
})

test("Test for getting total products from cart", async ({ cartPage }) => {

    await cartPage.navigateToCartPage();
    let count: number = await cartPage.getCartProductCount();

    //Assertion
    expect(count).toBe(1);
    console.log("Total products added into cart: " + count);

})

test("Test for get the cart product details", async ({ cartPage }) => {

    await cartPage.navigateToCartPage();
    let productName: string = await cartPage.getCartProductdetails();

    //Assertion
    expect(productName).toContain("Sauce Labs"); //Partial match

})

test("Test for remove product", async ({ cartPage }) => {

    await cartPage.navigateToCartPage();
    await cartPage.removeProduct();
    expect(await cartPage.getCartProductCount()).toBe(0);
    console.log("Product removed from the cart.");

})

test("Test for Continue Shopping button feature", async ({ cartPage, page }) => {

    await cartPage.navigateToCartPage();
    await cartPage.clickContinueShopping();
    await expect(page).toHaveURL(/inventory\.html/)
    console.log("The user is navigated to Inventory page.");

})

test("Test for Checkout button functionality", async ({ cartPage, page }) => {
    await cartPage.navigateToCartPage();
    await cartPage.clickCheckoutButton();
    expect(await cartPage.getCheckoutPageHeadingText()).toBe("Checkout: Your Information");
    console.log("The user is navigated to Checkout page.");
})