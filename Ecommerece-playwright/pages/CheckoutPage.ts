import { Page } from "@playwright/test";

export class CheckoutPage {

    constructor(private page: Page) {}

    async enterPaymentDetails(
        expiryMonth: string,
        expiryYear: string,
        cvv: string,
        nameOnCard: string
    ) {

        // Expiry Month
        await this.page
            .getByRole("combobox")
            .first()
            .selectOption(expiryMonth);

        // Expiry Year
        await this.page
            .getByRole("combobox")
            .nth(1)
            .selectOption(expiryYear);

        // CVV
        await this.page
            .getByRole("textbox")
            .nth(1)
            .fill(cvv);

        // Name on Card
        await this.page
            .getByRole("textbox")
            .nth(2)
            .fill(nameOnCard);
    }

    async selectCountry(country: string) {

        const countryTextbox = this.page
            .getByRole("textbox", {
                name: "Select Country"
            });

        await countryTextbox.click();

        await countryTextbox.fill(country);

        await this.page.waitForTimeout(2000);

        const countryOption = this.page
            .locator(".ta-results button")
            .filter({
                hasText: country
            });

        if (await countryOption.count() > 0) {

            await countryOption.first().click();

            console.log(`${country} selected`);
        }
    }

    async placeOrder() {

        await this.page
            .getByText("Place Order")
            .click();
    }
}