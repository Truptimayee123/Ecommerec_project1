# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: orderPlacement.spec.ts >> End To End Order Placement
- Location: tests\orderPlacement.spec.ts:11:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 3
Received: 0
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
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
    - generic [ref=e26]:
      - heading "My Cart" [level=1] [ref=e27]
      - button "Continue Shopping❯" [ref=e28] [cursor=pointer]
  - alert "Product Added To Cart" [ref=e31]
```

# Test source

```ts
  1  | import { expect, Page } from "@playwright/test";
  2  | 
  3  | export class CartPage {
  4  | 
  5  |     constructor(private page: Page) {}
  6  | 
  7  |     async validateCartItems() {
  8  | 
  9  |         const products =
  10 |             this.page.locator(".cartSection");
  11 | 
  12 |         const count =
  13 |             await products.count();
  14 | 
> 15 |         expect(count).toBe(3);
     |                       ^ Error: expect(received).toBe(expected) // Object.is equality
  16 | 
  17 |         for (let i = 0; i < count; i++) {
  18 | 
  19 |             await expect(
  20 |                 products.nth(i).locator("img")
  21 |             ).toBeVisible();
  22 |         }
  23 |     }
  24 | 
  25 |     async checkout() {
  26 | 
  27 |         await this.page
  28 |             .getByRole("button", {
  29 |                 name: /Checkout/i
  30 |             })
  31 |             .click();
  32 |     }
  33 | }
```