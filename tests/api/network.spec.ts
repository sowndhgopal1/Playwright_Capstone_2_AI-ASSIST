import { test, expect } from '../../fixtures/test-fixtures';
import { env } from '../../config/environment';
import { testProducts } from '../../utils/test-data';

test('mock the product API and block third-party tracking', async ({ page, inventoryPage }) => {
  const mockedProduct = testProducts.mock;
  let catalogRequests = 0;

  await page.route(/backtrace\.io|google-analytics\.com/, (route) => route.abort());
  await page.route(`${env.apiBaseURL}/entries`, async (route) => {
    catalogRequests += 1;
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        Items: [
          {
            cat: mockedProduct.category,
            desc: mockedProduct.description,
            id: mockedProduct.id,
            img: mockedProduct.image,
            price: mockedProduct.price,
            title: mockedProduct.title,
          },
        ],
        LastEvaluatedKey: { id: String(mockedProduct.id) },
      }),
    });
  });

  await page.goto('/');
  await expect(inventoryPage.productTitles).toHaveText([mockedProduct.title]);
  expect(catalogRequests).toBe(1);
});
