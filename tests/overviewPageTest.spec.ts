import { log } from "reporting-labs";
import { test, expect } from "../src/fixtures/pageFixtures.js";
import checkoutTestData from "../src/testData/checkoutTestData.json" with {type: 'json'};

test.beforeEach(async ({ loginPage, inventoryPage, cartPage, checkoutPage }) => {
    //Pre-requisite 1 - The user must be logged in
    // await loginPage.doLogin(loginTestData.validUser.username, loginTestData.validUser.password);
    await loginPage.doLogin(process.env.APP_USERNAME!, process.env.APP_PASSWORD!); //reading from environments

    //Pre-requisite 2 - The product should be added into cart
    await inventoryPage.addProductToCart(process.env.PRODUCT_NAME!);

    //Pre-requisite 3 - Open the cart page & click on checkout button
    await cartPage.navigateToCartPage();
    await cartPage.clickCheckoutButton();

    //Pre-requisite 4 - Fill the details & click on Continue button
    await checkoutPage.enterCustomerDetails(checkoutTestData.customer.firstName, checkoutTestData.customer.lastName, checkoutTestData.customer.postalCode);
    await checkoutPage.continueToCheckout();

})

test("Test for get the product details from Overview Page", async ({ overviewPage }) => {

    let productName = await overviewPage.getFinalProductDetails();
    expect(productName).toBeTruthy();
    console.log("Overview page product details: ", productName);

})

test("Test for Payment details", async ({ overviewPage }) => {
    const data = await overviewPage.getPaymentDetails();
    expect(data.length).toBeGreaterThan(0);
    console.log("Pyament Details: ", data);

    let amount = data[7];
    expect(data).toContain(amount);
    console.log("Amount data: " + amount);

})

test("Test for complete purchase with successMessage", async ({ overviewPage }) => {

    await overviewPage.completeProductPurchase();
    let message = await overviewPage.getSuccessMessage();
    expect(message).toBe("Thank you for your order!");
    console.log("Purchase completed: " + message);

})