import { expect, Page } from "@playwright/test";

export class CartPage {

    constructor(private page: Page) {}

    async validateCartItems() {

        
        await expect(
            this.page.getByRole("heading", {
                name: "My Cart"
            })
        ).toBeVisible();

        
        const products = this.page.locator(".cartWrap");

        await expect(products.first()).toBeVisible();

        const count = await products.count();

        console.log("Products in cart:", count);

        expect(count).toBe(3);

        for (let i = 0; i < count; i++) {

            await expect(
                products.nth(i).locator("img")
            ).toBeVisible();

        }
    }

    async checkout() {

        await this.page
            .getByRole("button", {
                name: /Checkout/i
            })
            .click();
    }
}