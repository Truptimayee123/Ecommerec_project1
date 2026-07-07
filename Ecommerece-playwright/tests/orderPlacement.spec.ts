import { test } from "@playwright/test";

import { LoginPage } from "../pages/loginpage";
import { ProductPage } from "../pages/ProductPage";
import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { OrderConfirmationPage } from "../pages/OrderConfirmationPage";

import data from "../testData/orderData.json";

test(
    "End To End Flow",
    async ({ page }) => {

        const loginPage =
            new LoginPage(page);

        const productPage =
            new ProductPage(page);

        const cartPage =
            new CartPage(page);

        const checkoutPage =
            new CheckoutPage(page);

        const orderPage =
            new OrderConfirmationPage(page);

        // Login
        await loginPage.navigate();

        await loginPage.login(
            data.email,
            data.password
        );

        // Add Products
        await productPage.addFirstThreeProducts();

        // Navigate to Cart
        await productPage.goToCart();

        // Validate Cart
        await cartPage.validateCartItems();

        // Checkout
        await cartPage.checkout();

        // Payment Details
        await checkoutPage.enterPaymentDetails(
            data.expiryMonth,
        data.expiryYear,
        data.cvv,
        data.nameOnCard

        );

        // Select Country
        await checkoutPage.selectCountry(
            data.country
        );

        // Place Order
        await checkoutPage.placeOrder();

        // Validate Order Success
        await orderPage.validateOrderSuccess();

        // Download Invoice
        await orderPage.downloadOrder();
    }
);