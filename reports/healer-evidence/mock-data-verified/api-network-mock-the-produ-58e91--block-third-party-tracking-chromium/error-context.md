# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\network.spec.ts >> mock the product API and block third-party tracking
- Location: tests\api\network.spec.ts:5:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('#tbodyid .card').locator('.card-title a')
Timeout: 5000ms
- Expected  - 1
+ Received  + 1

  Array [
-   "Playwright Mock Phone",
+   "Wrong mock product",
  ]

Call log:
  - Expect "toHaveText" locator('#tbodyid .card').locator('.card-title a') with timeout 5000ms
  - waiting for locator('#tbodyid .card').locator('.card-title a')
    5 × locator resolved to 0 elements
    8 × locator resolved to 1 element

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - text:             
  - navigation [ref=e2]:
    - link "PRODUCT STORE" [ref=e3] [cursor=pointer]:
      - /url: index.html
    - list [ref=e6]:
      - listitem [ref=e7]:
        - link "Home (current)" [ref=e8] [cursor=pointer]:
          - /url: index.html
          - text: Home
          - generic [ref=e9]: (current)
      - listitem [ref=e10]:
        - link "Contact" [ref=e11] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e12]:
        - link "About us" [ref=e13] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e14]:
        - link "Cart" [ref=e15] [cursor=pointer]:
          - /url: cart.html
      - listitem [ref=e16]:
        - link "Log in" [ref=e17] [cursor=pointer]:
          - /url: "#"
      - listitem
      - listitem
      - listitem [ref=e18]:
        - link "Sign up" [ref=e19] [cursor=pointer]:
          - /url: "#"
    - generic [ref=e21]:
      - list [ref=e22]:
        - listitem [ref=e23] [cursor=pointer]
        - listitem [ref=e24] [cursor=pointer]
        - listitem [ref=e25] [cursor=pointer]
      - img "Second slide" [ref=e28]
      - button "Previous" [ref=e29] [cursor=pointer]
      - button "Next" [ref=e32] [cursor=pointer]
  - generic [ref=e36]:
    - generic [ref=e38]:
      - link "CATEGORIES" [ref=e39] [cursor=pointer]:
        - /url: ""
      - link "Phones" [ref=e40] [cursor=pointer]:
        - /url: "#"
      - link "Laptops" [ref=e41] [cursor=pointer]:
        - /url: "#"
      - link "Monitors" [ref=e42] [cursor=pointer]:
        - /url: "#"
    - generic [ref=e43]:
      - generic [ref=e46]:
        - link [ref=e47] [cursor=pointer]:
          - /url: prod.html?idp_=9001
        - generic [ref=e48]:
          - heading [level=4] [ref=e49]:
            - link "Wrong mock product" [ref=e50] [cursor=pointer]:
              - /url: prod.html?idp_=9001
          - heading "$123" [level=5] [ref=e51]
          - paragraph [ref=e52]: A product supplied by the Playwright test route.
      - list [ref=e54]:
        - listitem [ref=e55]:
          - button "Previous" [ref=e56]
        - listitem [ref=e57]:
          - button "Next" [ref=e58] [cursor=pointer]
  - generic [ref=e60]:
    - generic [ref=e63]:
      - heading "About Us" [level=4] [ref=e64]
      - paragraph [ref=e65]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=e68]:
      - heading "Get in Touch" [level=4] [ref=e69]
      - paragraph [ref=e70]: "Address: 2390 El Camino Real"
      - paragraph [ref=e71]: "Phone: +440 123456"
      - paragraph [ref=e72]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=e76]
  - contentinfo [ref=e78]:
    - paragraph [ref=e79]: Copyright © Product Store
```

# Test source

```ts
  1  | import { test, expect } from '../../fixtures/test-fixtures';
  2  | import { env } from '../../config/environment';
  3  | import { testProducts } from '../../utils/test-data';
  4  | 
  5  | test('mock the product API and block third-party tracking', async ({ page, inventoryPage }) => {
  6  |   const mockedProduct = testProducts.mock;
  7  |   let catalogRequests = 0;
  8  | 
  9  |   await page.route(/backtrace\.io|google-analytics\.com/, (route) => route.abort());
  10 |   await page.route(`${env.apiBaseURL}/entries`, async (route) => {
  11 |     catalogRequests += 1;
  12 |     await route.fulfill({
  13 |       status: 200,
  14 |       contentType: 'application/json',
  15 |       body: JSON.stringify({
  16 |         Items: [
  17 |           {
  18 |             cat: mockedProduct.category,
  19 |             desc: mockedProduct.description,
  20 |             id: mockedProduct.id,
  21 |             img: mockedProduct.image,
  22 |             price: mockedProduct.price,
  23 |             title: 'Wrong mock product',
  24 |           },
  25 |         ],
  26 |         LastEvaluatedKey: { id: String(mockedProduct.id) },
  27 |       }),
  28 |     });
  29 |   });
  30 | 
  31 |   await page.goto('/');
> 32 |   await expect(inventoryPage.productTitles).toHaveText([mockedProduct.title]);
     |                                             ^ Error: expect(locator).toHaveText(expected) failed
  33 |   expect(catalogRequests).toBe(1);
  34 | });
  35 | 
```