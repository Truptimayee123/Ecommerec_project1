# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: orderPlacement.spec.ts >> End To End Order Placement
- Location: tests\orderPlacement.spec.ts:11:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('.hero-primary')
Expected substring: "Thankyou"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" with timeout 5000ms
  - waiting for locator('.hero-primary')

```

```yaml
- navigation:
  - link "Automation Automation Practice":
    - /url: ""
    - heading "Automation" [level=3]
    - paragraph: Automation Practice
  - link "Get Shortlisted by Recruiters - Take QA Skill Assessments on TechSmartHire":
    - /url: https://techsmarthire.com/
  - list:
    - listitem:
      - button " HOME"
    - listitem
    - listitem:
      - button " ORDERS"
    - listitem:
      - button " Cart 3"
    - listitem:
      - button "Sign Out"
- text: "ZARA COAT 3 $ 11500 Quantity: 1"
- list:
  - listitem: Apple phone
- text: "ADIDAS ORIGINAL $ 11500 Quantity: 1"
- list:
  - listitem: Apple phone
- text: "iphone 13 pro $ 55000 Quantity: 1"
- list:
  - listitem: Apple phone
- text: Payment Method Credit Card Paypal SEPA Invoice Personal Information Credit Card Number
- textbox: 4542 9931 9292 2293
- text: Expiry Date
- combobox:
  - option "01"
  - option "02"
  - option "03"
  - option "04"
  - option "05"
  - option "06"
  - option "07"
  - option "08" [selected]
  - option "09"
  - option "10"
  - option "11"
  - option "12"
- combobox:
  - option "01"
  - option "02"
  - option "03"
  - option "04"
  - option "05"
  - option "06"
  - option "07"
  - option "08"
  - option "09"
  - option "10"
  - option "11"
  - option "12"
  - option "13"
  - option "14"
  - option "15"
  - option "16"
  - option "17"
  - option "18"
  - option "19"
  - option "20"
  - option "21"
  - option "22"
  - option "23"
  - option "24"
  - option "25"
  - option "26"
  - option "27"
  - option "28"
  - option "29"
  - option "30" [selected]
  - option "31"
- text: CVV Code ?
- textbox: "1234"
- text: Name on Card
- textbox: John
- text: Apply Coupon
- textbox
- button "Apply Coupon"
- text: Shipping Information tripathy2626@gmail.com
- textbox: tripathy2626@gmail.com
- textbox "Select Country": India
- text: Place Order Please Enter Full Shipping Information
```

# Test source

```ts
  1  | import { expect, Page } from "@playwright/test";
  2  | 
  3  | export class OrderConfirmationPage {
  4  | 
  5  |     constructor(private page: Page) {}
  6  | 
  7  |     async validateOrderSuccess() {
  8  | 
  9  |         await expect(
  10 |             this.page.locator(".hero-primary")
> 11 |         ).toContainText("Thankyou");
     |           ^ Error: expect(locator).toContainText(expected) failed
  12 |     }
  13 | 
  14 |     async downloadOrder() {
  15 | 
  16 |         const downloadPromise =
  17 |             this.page.waitForEvent("download");
  18 | 
  19 |         await this.page
  20 |             .getByRole("button", {
  21 |                 name: /Download Order/i
  22 |             })
  23 |             .click();
  24 | 
  25 |         await downloadPromise;
  26 |     }
  27 | }
```