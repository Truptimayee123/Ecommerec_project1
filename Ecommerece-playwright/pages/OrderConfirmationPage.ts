import { expect, Page } from "@playwright/test";

export class OrderConfirmationPage {

    constructor(private page: Page) {}

    async validateOrderSuccess() {

        await expect(
            this.page.locator(".hero-primary")
        ).toContainText("Thankyou");
    }

    async downloadOrder() {

        const downloadPromise =
            this.page.waitForEvent("download");

        await this.page
            .getByRole("button", {
                name: /Download Order/i
            })
            .click();

        await downloadPromise;
    }
}