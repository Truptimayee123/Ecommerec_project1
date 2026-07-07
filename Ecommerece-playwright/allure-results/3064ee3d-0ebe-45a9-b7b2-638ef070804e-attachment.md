# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: register.spec.ts >> Register User - John
- Location: tests\register.spec.ts:7:9

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('link', { name: 'Register' })

```

# Test source

```ts
  1   | import { Page, Locator } from '@playwright/test';
  2   | 
  3   | export class RegisterPage {
  4   | 
  5   |     readonly page: Page;
  6   | 
  7   |     // Gender
  8   |     readonly maleRadio: Locator;
  9   |     readonly femaleRadio: Locator;
  10  | 
  11  |     // Personal Details
  12  |     readonly firstName: Locator;
  13  |     readonly lastName: Locator;
  14  |     readonly email: Locator;
  15  |     readonly companyName: Locator;
  16  | 
  17  |     // Password Details
  18  |     readonly password: Locator;
  19  |     readonly confirmPassword: Locator;
  20  | 
  21  |     // Register Button
  22  |     readonly registerButton: Locator;
  23  | 
  24  |     // Success Message
  25  |     readonly successMessage: Locator;
  26  | 
  27  |     constructor(page: Page) {
  28  | 
  29  |         this.page = page;
  30  | 
  31  |         // Gender
  32  |         this.maleRadio = page.locator('#gender-male');
  33  |         this.femaleRadio = page.locator('#gender-female');
  34  | 
  35  |         // Personal Details
  36  |         this.firstName = page.locator('#FirstName');
  37  |         this.lastName = page.locator('#LastName');
  38  |         this.email = page.locator('#Email');
  39  |         this.companyName = page.locator('#Company');
  40  | 
  41  |         // Password Details
  42  |         this.password = page.locator('#Password');
  43  |         this.confirmPassword = page.locator('#ConfirmPassword');
  44  | 
  45  |         // Register Button
  46  |         this.registerButton = page.locator('#register-button');
  47  | 
  48  |         // Success Message
  49  |         this.successMessage = page.locator('.result');
  50  |     }
  51  | 
  52  |     async navigateToRegisterPage() {
  53  |         await this.page.goto('/');
> 54  |         await this.page.getByRole('link', { name: 'Register' }).click();
      |                                                                 ^ Error: locator.click: Target page, context or browser has been closed
  55  |     }
  56  | 
  57  |     async selectGender(gender: string) {
  58  |         if (gender.toLowerCase() === 'male') {
  59  |             await this.maleRadio.check();
  60  |         } else {
  61  |             await this.femaleRadio.check();
  62  |         }
  63  |     }
  64  | 
  65  |     async enterFirstName(firstName: string) {
  66  |         await this.firstName.fill(firstName);
  67  |     }
  68  | 
  69  |     async enterLastName(lastName: string) {
  70  |         await this.lastName.fill(lastName);
  71  |     }
  72  | 
  73  |     async enterEmail(email: string) {
  74  |         await this.email.fill(email);
  75  |     }
  76  | 
  77  |     async enterCompanyName(companyName: string) {
  78  |         await this.companyName.fill(companyName);
  79  |     }
  80  | 
  81  |     async enterPassword(password: string) {
  82  |         await this.password.fill(password);
  83  |     }
  84  | 
  85  |     async enterConfirmPassword(password: string) {
  86  |         await this.confirmPassword.fill(password);
  87  |     }
  88  | 
  89  |     async clickRegisterButton() {
  90  |         await this.registerButton.click();
  91  |     }
  92  | 
  93  |     async registerUser(
  94  |         gender: string,
  95  |         firstName: string,
  96  |         lastName: string,
  97  |         email: string,
  98  |         companyName: string,
  99  |         password: string
  100 |     ) {
  101 | 
  102 |         await this.selectGender(gender);
  103 | 
  104 |         await this.enterFirstName(firstName);
  105 | 
  106 |         await this.enterLastName(lastName);
  107 | 
  108 |         await this.enterEmail(email);
  109 | 
  110 |         await this.enterCompanyName(companyName);
  111 | 
  112 |         await this.enterPassword(password);
  113 | 
  114 |         await this.enterConfirmPassword(password);
  115 | 
  116 |         await this.clickRegisterButton();
  117 |     }
  118 | 
  119 |     async getRegistrationSuccessMessage() {
  120 |         return await this.successMessage.textContent();
  121 |     }
  122 | }
```