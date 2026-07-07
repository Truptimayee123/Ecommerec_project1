# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: orderPlacement.spec.ts >> End To End Order Placement
- Location: tests\orderPlacement.spec.ts:11:5

# Error details

```
Error: locator.fill: value: expected string, got undefined
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation [ref=e5]:
    - generic [ref=e7]:
      - link "Automation Automation Practice":
        - /url: ""
        - generic [ref=e8] [cursor=pointer]:
          - heading "Automation" [level=3] [ref=e9]
          - paragraph [ref=e10]: Automation Practice
    - text: 
    - link "Get Shortlisted by Recruiters - Take QA Skill Assessments on TechSmartHire" [ref=e11] [cursor=pointer]:
      - /url: https://techsmarthire.com/
    - list [ref=e12]:
      - listitem [ref=e13] [cursor=pointer]:
        - button " HOME" [ref=e14]:
          - generic [ref=e15]: 
          - text: HOME
      - listitem
      - listitem [ref=e16] [cursor=pointer]:
        - button " ORDERS" [ref=e17]:
          - generic [ref=e18]: 
          - text: ORDERS
      - listitem [ref=e19] [cursor=pointer]:
        - button " Cart" [ref=e20]:
          - generic [ref=e21]: 
          - text: Cart
      - listitem [ref=e22] [cursor=pointer]:
        - button "Sign Out" [ref=e23]:
          - generic [ref=e24]: 
          - text: Sign Out
  - generic [ref=e31]:
    - generic [ref=e32]: Payment Method
    - generic [ref=e33]:
      - generic [ref=e34] [cursor=pointer]: Credit Card
      - generic [ref=e35] [cursor=pointer]: Paypal
      - generic [ref=e36] [cursor=pointer]: SEPA
      - generic [ref=e37] [cursor=pointer]: Invoice
    - generic [ref=e38]:
      - generic [ref=e39]:
        - generic [ref=e40]: Personal Information
        - generic [ref=e42]:
          - generic [ref=e44]:
            - generic [ref=e45]: Credit Card Number
            - textbox [ref=e46]: 4542 9931 9292 2293
          - generic [ref=e47]:
            - generic [ref=e48]:
              - generic [ref=e49]: Expiry Date
              - combobox [ref=e50]:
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
              - combobox [ref=e51]:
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
            - generic [ref=e52]:
              - generic [ref=e53]: CVV Code ?
              - textbox [ref=e54]
          - generic [ref=e56]:
            - generic [ref=e57]: Name on Card
            - textbox [ref=e58]
          - generic [ref=e59]:
            - generic [ref=e60]:
              - generic [ref=e61]: Apply Coupon
              - textbox [ref=e62]
            - button "Apply Coupon" [ref=e65] [cursor=pointer]
      - generic [ref=e66]:
        - generic [ref=e67]: Shipping Information
        - generic [ref=e69]:
          - generic [ref=e70]: tripathy2626@gmail.com
          - textbox [ref=e71]: tripathy2626@gmail.com
          - textbox "Select Country" [ref=e74]
```

# Test source

```ts
  1  | import { Page } from "@playwright/test";
  2  | 
  3  | export class CheckoutPage {
  4  | 
  5  |     constructor(private page: Page) {}
  6  | 
  7  |     async enterPaymentDetails(
  8  |         cvv: string,
  9  |         nameOnCard: string
  10 |     ) {
  11 | 
  12 |         await this.page
  13 |             .getByRole("combobox")
  14 |             .first()
  15 |             .selectOption("08");
  16 | 
  17 |         await this.page
  18 |             .getByRole("combobox")
  19 |             .nth(1)
  20 |             .selectOption("30");
  21 | 
  22 |         // CVV
  23 |         await this.page
  24 |             .getByRole("textbox")
  25 |             .nth(1)
> 26 |             .fill(cvv);
     |              ^ Error: locator.fill: value: expected string, got undefined
  27 | 
  28 |         // Name On Card
  29 |         await this.page
  30 |             .getByRole("textbox")
  31 |             .nth(2)
  32 |             .fill(nameOnCard);
  33 |     }
  34 | 
  35 |     async selectCountry(country: string) {
  36 | 
  37 |         const countryTextbox = this.page
  38 |             .getByRole("textbox", {
  39 |                 name: "Select Country"
  40 |             });
  41 | 
  42 |         await countryTextbox.fill(country);
  43 | 
  44 |         await this.page.waitForTimeout(2000);
  45 |     }
  46 | 
  47 |     async placeOrder() {
  48 | 
  49 |         await this.page
  50 |             .getByText("Place Order")
  51 |             .click();
  52 |     }
  53 | }
```