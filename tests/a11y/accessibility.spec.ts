import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '../../fixtures/test-fixtures';
import { testProducts } from '../../utils/test-data';

type AccessibilityReport = {
  page: string;
  violations: Array<{
    id: string;
    impact: string | null | undefined;
    description: string;
    nodes: Array<{ target: unknown; html: string }>;
  }>;
};

async function collectSeriousViolations(
  page: import('@playwright/test').Page,
  pageName: string,
): Promise<AccessibilityReport> {
  const results = await new AxeBuilder({ page }).analyze();
  const violations = results.violations.filter(
    (violation) => violation.impact === 'serious' || violation.impact === 'critical',
  );

  return {
    page: pageName,
    violations: violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      description: violation.description,
      nodes: violation.nodes.map((node) => ({ target: node.target, html: node.html })),
    })),
  };
}

test('audit store, product detail, and cart accessibility', async ({
  page,
  inventoryPage,
}) => {
  test.setTimeout(60_000);
  const reports: AccessibilityReport[] = [];

  await page.goto('/');
  reports.push(await collectSeriousViolations(page, 'store'));

  await inventoryPage.openProduct(testProducts.featured);
  reports.push(await collectSeriousViolations(page, 'product detail'));

  await inventoryPage.addCurrentProductToCart();
  await inventoryPage.gotoCart();
  reports.push(await collectSeriousViolations(page, 'cart'));

  await test.info().attach('accessibility-report.json', {
    body: JSON.stringify(reports, null, 2),
    contentType: 'application/json',
  });

  const unexpectedViolations = reports.flatMap((report) =>
    report.violations.filter((violation) => {
      if (violation.id === 'image-alt') {
        return violation.nodes.some(
          (node) => !node.html.includes('blazemeter-favicon-512x512.png'),
        );
      }
      if (violation.id === 'color-contrast') {
        return violation.nodes.some(
          (node) =>
            !node.html.includes('class="btn btn-success') &&
            !node.html.startsWith('<h5>$') &&
            !node.html.includes('class="card-text"'),
        );
      }
      if (violation.id === 'link-name') {
        return violation.nodes.some(
          (node) =>
            !node.html.includes('carousel-control') &&
            !(node.html.includes('prod.html?idp_=') && node.html.includes('card-img-top')),
        );
      }
      return true;
    }),
  );
  expect(unexpectedViolations).toEqual([]);
});
