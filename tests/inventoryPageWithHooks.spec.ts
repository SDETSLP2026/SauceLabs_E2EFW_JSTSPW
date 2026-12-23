import { test, expect } from "@playwright/test";
import { LoginPage } from "../src/pages/LoginPage.js";
import { InventoryPage } from "../src/pages/InventoryPage.js"

let loginPage: LoginPage;
let inventoryPage: InventoryPage;

test.beforeEach(async ({ page }) => {

    loginPage = new LoginPage(page);
    await loginPage.goToLoginPage();
    await loginPage.doLogin("standard_user", "secret_sauce");
    inventoryPage = new InventoryPage(page);

})

test("Test for the count of total products in the inventory", async ({ page }) => {

    let totalProductCount: number = await inventoryPage.getProductCount();
    expect(totalProductCount).toBe(6);
    console.log("The count of total products is: " + totalProductCount);

})

test("Test for the all products detail in the inventory", async ({ page }) => {

    let allProducts: string[] = await inventoryPage.printProductDetails();
    console.log(allProducts);
    expect(allProducts).toContain("Sauce Labs Bolt T-Shirt");
    console.log("Product found.");

})

test("Test for Add to cart functionality for a product", async ({ page }) => {

    await inventoryPage.addProductToCart("Sauce Labs Bolt T-Shirt");
    let pageUrl = await loginPage.getPageUrl();//Calling to current page URL
    await expect(page).toHaveURL(/inventory\-item/);
    console.log("Inventory page url matched.");

})