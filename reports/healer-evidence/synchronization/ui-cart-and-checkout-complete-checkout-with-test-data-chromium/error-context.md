# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\cart-and-checkout.spec.ts >> complete checkout with test data
- Location: tests\ui\cart-and-checkout.spec.ts:28:1

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('.sweet-alert')
Timeout: 5000ms
- Expected substring  -  1
+ Received string     + 31

- Amount: 360 USD
+
+       
+         
+         
+       
+     
+       
+       
+     
+       
+       
+
+       
+       
+     Thank you for your purchase!
+     Id: 1005765Amount: 0 USDCard Number: 4111111111111111Name: Test CustomerDate: 2/11/2026
+     
+       
+       
+          Not valid
+       
+     
+       Cancel
+       
+         OK
+           
+           
+           
+         
+       
+     

Call log:
  - Expect "toContainText" locator('.sweet-alert') with timeout 5000ms
  - waiting for locator('.sweet-alert')
    5 × locator resolved to <div tabindex="-1" data-timer="null" data-custom-class="" data-animation="pop" data-has-done-function="true" data-has-cancel-button="false" data-has-confirm-button="true" data-allow-outside-click="false" class="sweet-alert  showSweetAlert">…</div>
      - unexpected value "
      
        
        
      
    
      
      
    
      
      

      
      
    Thank you for your purchase!
    Id: 1005765Amount: 0 USDCard Number: 4111111111111111Name: Test CustomerDate: 2/11/2026
    
      
      
         Not valid
      
    
      Cancel
      
        OK
          
          
          
        
      
    "
    9 × locator resolved to <div tabindex="-1" data-timer="null" data-custom-class="" data-animation="pop" data-has-done-function="true" data-has-cancel-button="false" data-has-confirm-button="true" data-allow-outside-click="false" class="sweet-alert  showSweetAlert visible">…</div>
      - unexpected value "
      
        
        
      
    
      
      
    
      
      

      
      
    Thank you for your purchase!
    Id: 1005765Amount: 0 USDCard Number: 4111111111111111Name: Test CustomerDate: 2/11/2026
    
      
      
         Not valid
      
    
      Cancel
      
        OK
          
          
          
        
      
    "

```

```yaml
- heading "Thank you for your purchase!" [level=2]
- paragraph: "Id: 1005765 Amount: 0 USD Card Number: 4111111111111111 Name: Test Customer Date: 2/11/2026"
- button "OK"
```

# Test source

```ts
  1  | import { test, expect, registerAndLogin } from '../../fixtures/test-fixtures';
  2  | import { testProducts, testUsers } from '../../utils/test-data';
  3  | 
  4  | test('register and log in with a new account', async ({ page }) => {
  5  |   const user = await registerAndLogin(page);
  6  |   await expect(page.locator('#nameofuser')).toHaveText(`Welcome ${user.username}`);
  7  | });
  8  | 
  9  | test('add a product to the cart and view it', async ({ page, inventoryPage, cartPage }) => {
  10 |   await page.goto('/');
  11 |   await inventoryPage.addToCart(testProducts.featured);
  12 |   await inventoryPage.gotoCart();
  13 | 
  14 |   await expect(cartPage.cartItems).toHaveCount(1);
  15 |   await expect(cartPage.cartItems.first()).toContainText(testProducts.featured);
  16 |   await expect(page.getByRole('heading', { name: '360', level: 3 })).toBeVisible();
  17 | });
  18 | 
  19 | test('remove a product from the cart', async ({ page, inventoryPage, cartPage }) => {
  20 |   await page.goto('/');
  21 |   await inventoryPage.addToCart(testProducts.featured);
  22 |   await inventoryPage.gotoCart();
  23 |   await cartPage.removeProduct(testProducts.featured);
  24 | 
  25 |   await cartPage.expectItemCount(0);
  26 | });
  27 | 
  28 | test('complete checkout with test data', async ({ page, inventoryPage, cartPage, checkoutPage }) => {
  29 |   await page.goto('/');
  30 |   await inventoryPage.addToCart(testProducts.featured);
  31 |   await inventoryPage.gotoCart();
  32 |   await cartPage.openOrderForm();
  33 |   await expect(checkoutPage.orderDialog).toBeVisible();
  34 |   await checkoutPage.enterDetails(testUsers.checkout);
  35 |   await checkoutPage.purchase();
  36 | 
  37 |   await expect(checkoutPage.confirmation).toContainText('Thank you for your purchase!');
> 38 |   await expect(checkoutPage.confirmation).toContainText('Amount: 360 USD');
     |                                           ^ Error: expect(locator).toContainText(expected) failed
  39 | });
  40 | 
```