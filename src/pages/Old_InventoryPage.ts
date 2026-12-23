import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage.js";

export class InventoryPage extends BasePage {

    //Locators - Declare webElements as 'private readonly'
    private readonly productList;
    private readonly footerLinksList;
    private readonly addToCartButton;
    private readonly cartOption;

    //Constructor - Define locators
    constructor(page: Page) {
        super(page);
        this.productList = page.locator("div[class ^= 'inventory_item_name']");
        this.footerLinksList = page.locator("footer a");
        this.addToCartButton = page.getByRole("button", { name: 'Add to cart' });
        this.cartOption = page.locator("a.shopping_cart_link");
    }


    //Methods (Actions on the locators) as 'public'
    async getProductCount(): Promise<number> {
        await this.productList.first().waitFor({ state: 'visible' });
        return await this.productList.count();
    }

    async printProductDetails(): Promise<string[]> {
        await this.productList.first().waitFor({ state: 'visible' });
        return await this.productList.allInnerTexts();
    }
    async getFooterLinksCount(): Promise<number> {
        await this.footerLinksList.first().waitFor({ state: 'visible' });
        return await this.footerLinksList.count();
    }

    //Sauce Labs Bolt T-Shirt
    async addProductToCart(productName: string) {
        await this.productList.first().waitFor({ state: 'visible' }); // To identify atleast 1 product is visible

        let allProducts: Locator[] = await this.productList.all();

        for (let product of allProducts) {
            if ((await product.innerText()).includes(productName)) {
                await product.click(); //Product details page will open
                break;
            }
        }
        //Click on Add to cart button
        await this.addToCartButton.waitFor({ state: "visible" });
        await this.addToCartButton.click();
        console.log("Product added to cart: " + productName);






    }



}