import { Page } from "@playwright/test";

export class ProductPage {

    constructor(private page: Page) {}

    async addFirstThreeProducts() {

        const addToCartButtons =
            this.page.getByRole("button", {
                name: /Add To Cart/i
            });

        for (let i = 0; i < 3; i++) {

            await addToCartButtons
                .nth(i)
                .click();
        }
    }

    async goToCart() {

        await this.page
            .locator("[routerlink='/dashboard/cart']")
            .click();
    }
}