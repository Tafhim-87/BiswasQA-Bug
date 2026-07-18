import { test, expect } from '@playwright/test';
import { BASE_URL, FOOTER_SERVICE_LINKS } from '../fixtures/test-data';

/**
 * BUG 02: Footer "Our Services" Links Redirect Incorrectly
 * 
 * PROBLEM:
 * Links under the "Our Services" section in the footer are not pointing 
 * to their respective service pages. All services redirect to the generic 
 * /services/ page instead of specific service pages.
 * 
 * EXPECTED BEHAVIOR:
 * Each service should redirect to its dedicated service page.
 * Example: "Digital Marketing" should go to /digital-marketing/
 * 
 * SOLUTION:
 * 1. Update each footer link's href to point to specific service URL
 * 2. Ensure the href value matches the actual route
 * 3. Test each link for correct redirection
 * 4. Verify page content matches the service
 * 5. Check for trailing slashes consistency
 */

test.describe('Bug 02 - Footer "Our Services" Links', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/`);
  });

  test('should have correct href attributes for all service links', async ({ page }) => {
    for (const link of FOOTER_SERVICE_LINKS) {
      // STEP 1: Find the service link in footer
      const footerLink = page.locator(`footer a:has-text("${link.text}")`).first();
      
      // EXPECTATION: Link should be visible in footer
      await expect(footerLink, `${link.text} link should be visible in footer`).toBeVisible();
      
      // STEP 2: Get the href attribute
      const href = await footerLink.getAttribute('href');
      
      // EXPECTATION: href should point to the specific service page, not generic /services/
      expect(href, `${link.text} should link to ${link.expectedPath}`).not.toBeNull();
      expect(href, `${link.text} should link to ${link.expectedPath}`).not.toBe('/services/');
      expect(href, `${link.text} should link to ${link.expectedPath}`).toBe(link.expectedPath);
    }
  });

  test('should redirect to the correct service detail pages', async ({ page }) => {
    for (const link of FOOTER_SERVICE_LINKS) {
      // STEP 3: Click the link and verify redirection
      const footerLink = page.locator(`footer a:has-text("${link.text}")`).first();
      
      await footerLink.click();
      
      // EXPECTATION: Should navigate to the correct service page
      await expect(page, `${link.text} should redirect to ${link.expectedPath}`).toHaveURL(new RegExp(link.expectedPath));
      
      // STEP 4: Verify page content matches the service
      const pageTitle = await page.title();
      expect(pageTitle, `${link.text} page title should contain service name`).toContain(link.text);
      
      // Check if page has relevant content
      const heading = page.locator('h1, h2').first();
      await expect(heading, `${link.text} page should have heading`).toBeVisible();
      
      // Go back to home for next test
      await page.goto(`${BASE_URL}/`);
    }
  });

  test('should handle trailing slashes consistently', async ({ page }) => {
    for (const link of FOOTER_SERVICE_LINKS) {
      const footerLink = page.locator(`footer a:has-text("${link.text}")`).first();
      const href = await footerLink.getAttribute('href');

      // Guard: href should not be null
      if (href === null) throw new Error(`${link.text} href is null`);

      // EXPECTATION: All URLs should have consistent trailing slash handling
      // Option 1: All URLs have trailing slash
      expect(href, `${link.text} should have consistent trailing slash`).toMatch(/\/$/);

      // Option 2: Check if both with and without slash work
      const urlWithSlash = href.endsWith('/') ? href : href + '/';
      const urlWithoutSlash = href.endsWith('/') ? href.slice(0, -1) : href;
      
      // Both versions should work (server should handle redirects)
      await page.goto(`${BASE_URL}${urlWithSlash}`);
      await expect(page, `${link.text} - URL with slash should work`).not.toHaveURL(/404/);
      
      await page.goto(`${BASE_URL}${urlWithoutSlash}`);
      await expect(page, `${link.text} - URL without slash should work`).not.toHaveURL(/404/);
    }
  });

  test('should not have any broken links (404)', async ({ page }) => {
    for (const link of FOOTER_SERVICE_LINKS) {
      const footerLink = page.locator(`footer a:has-text("${link.text}")`).first();
      const href = await footerLink.getAttribute('href');
      
      // STEP 5: Check for broken links
      const response = await page.request.get(`${BASE_URL}${href}`);
      
      // EXPECTATION: Should return 200 OK or 301/302 redirect
      expect(response.status(), `${link.text} should return valid status code`).toBeLessThan(400);
    }
  });
});