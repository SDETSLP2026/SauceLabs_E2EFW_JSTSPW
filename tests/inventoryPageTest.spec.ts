import { test, expect } from "../src/fixtures/pageFixtures.js";
import { InventoryPage } from "../src/pages/InventoryPage.js";
import loginTestData from "../src/testData/loginTestData.json" with { type: "json" };
import { xlsxDDT } from "../src/utility/readXLSX_DDT.js";

test.beforeEach(async ({ loginPage }) => {

    // await loginPage.doLogin(loginTestData.validUser.username, loginTestData.validUser.password);
    await loginPage.doLogin(process.env.APP_USERNAME!, process.env.APP_PASSWORD!); //reading from environments

})

test("Test for fething count of all products", async ({ inventoryPage }) => {

    let allProdCount: number = await inventoryPage.getProductCount();
    expect(allProdCount).toBe(6);
    console.log("The count of all products matched. The count is: " + allProdCount);

})

test("Test for Product details", async ({ inventoryPage }) => {

    let allProducts = await inventoryPage.printProductDetails();
    expect(allProducts).toContain("Sauce Labs Bolt T-Shirt");
    console.log("Expected product found!");

})

test("Test for adding product into cart", async ({ inventoryPage, loginPage, page }) => {

    await inventoryPage.addProductToCart("Sauce Labs Bolt T-Shirt");
    let pageUrl = await loginPage.getPageUrl();
    await expect(page).toHaveURL(/inventory\-item/);
    console.log("Inventory page url matched! The URL is: " + pageUrl);

})

test("Test for Product sort as per label", async ({ inventoryPage }) => {
    // await inventoryPage.sortProducts("Name (A to Z)"); //Sauce Labs Backpack
    // let allProducts = await inventoryPage.printProductDetails();
    // console.log(allProducts);

    await inventoryPage.sortProducts("Price (low to high)"); //Sauce Labs Onesie
    let allProducts = await inventoryPage.printProductDetails();
    console.log(allProducts);

})

//============================================================================================================

// ************************ Data Driven Testing ************************

//Data Driven testing using xlsxDDT - for all dataSets
let options = xlsxDDT("sortDropDown");

for (let data of options) {
    test(`Test for Product sort as per label ${data.SortingOptions}`, async ({ inventoryPage }) => {

        await inventoryPage.sortProducts(data.SortingOptions);
        let allProducts = await inventoryPage.printProductDetails();
        console.log(allProducts);

    })
}