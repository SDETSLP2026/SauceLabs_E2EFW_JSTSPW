import { test, expect } from "@playwright/test";
import { NewLoginPage } from "../src/pages/NewLoginPage.js";

test("Test for Login functionality", async ({ page }) => {

    const loginPage = new NewLoginPage(page);
    await loginPage.gotoLoginPage();

    await loginPage.doLogin("standard_user", "secret_sauce");

    //Assert to validate
    await expect(page).toHaveURL(/inventory/);
    console.log("User logged in successfully and navigated to inventory page.");
})