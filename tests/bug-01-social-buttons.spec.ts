import { test, expect } from '@playwright/test';
import { BASE_URL, SOCIAL_MEDIA_LINKS } from '../fixtures/test-data';

/**
 * BUG 01: Floating Social Media Buttons Are Non-Functional
 * 
 * PROBLEM:
 * The floating social media action buttons (Facebook, Twitter, YouTube) 
 * on the homepage are not functioning correctly. Clicking these icons 
 * either produces no action or fails to redirect users.
 * 
 * EXPECTED BEHAVIOR:
 * Each floating social media icon should redirect users to the 
 * corresponding official Biswas IT Firm social media page.
 * 
 * SOLUTION:
 * 1. Check each social media button has a valid href attribute
 * 2. Ensure href points to the correct official social media URL
 * 3. Verify buttons are visible and clickable
 * 4. Add rel="noopener noreferrer" for security
 * 5. Use target="_blank" to open in new tab
 */

test.describe('Bug 01 - Floating Social Media Buttons', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/`);
  });

  test('should have visible social media buttons with correct links', async ({ page }) => {
    for (const link of SOCIAL_MEDIA_LINKS) {
      // STEP 1: Find the social media button
      const button = page.locator(link.selector).first();
      
      // EXPECTATION: Button should be visible
      await expect(button, `${link.platform} button should be visible on the page`).toBeVisible();

      // STEP 2: Check the href attribute
      const href = await button.getAttribute('href');
      
      // EXPECTATION: href should not be null or empty
      expect(href, `${link.platform} button should have an href attribute`).not.toBeNull();
      expect(href, `${link.platform} button href should not be empty`).not.toBe('');
      
      // EXPECTATION: href should point to the correct social media URL
      expect(href, `${link.platform} button should link to ${link.expectedUrl}`).toBe(link.expectedUrl);
    }
  });

  test('should redirect to correct social media profiles when clicked', async ({ page, context }) => {
    for (const link of SOCIAL_MEDIA_LINKS) {
      const button = page.locator(link.selector).first();
      
      // STEP 3: Click the button and wait for new tab
      const [newPage] = await Promise.all([
        context.waitForEvent('page', { timeout: 5000 }),
        button.click(),
      ]);

      // EXPECTATION: New tab should open with correct URL
      await expect(newPage, `${link.platform} should open correct URL`).toHaveURL(link.expectedUrl);
      
      // Close the new tab
      await newPage.close();
    }
  });

  test('should have proper security attributes', async ({ page }) => {
    for (const link of SOCIAL_MEDIA_LINKS) {
      const button = page.locator(link.selector).first();
      
      // STEP 4: Check for security attributes
      const target = await button.getAttribute('target');
      const rel = await button.getAttribute('rel');
      
      // EXPECTATION: Should open in new tab with security attributes
      expect(target, `${link.platform} should open in new tab`).toBe('_blank');
      expect(rel, `${link.platform} should have security rel attribute`).toContain('noopener');
      expect(rel, `${link.platform} should have security rel attribute`).toContain('noreferrer');
    }
  });

  test('should not have any JavaScript blocking default behavior', async ({ page }) => {
    for (const link of SOCIAL_MEDIA_LINKS) {
      const button = page.locator(link.selector).first();
      
      // STEP 5: Check for onclick handlers that might block navigation
      const onclick = await button.getAttribute('onclick');
      const href = await button.getAttribute('href');
      
      // EXPECTATION: No onclick handler or onclick should not return false
      if (onclick) {
        expect(onclick, `${link.platform} onclick should not block navigation`).not.toContain('return false');
        expect(onclick, `${link.platform} onclick should not contain preventDefault`).not.toContain('preventDefault');
      }
      
      // EXPECTATION: href should be a valid URL
      expect(href, `${link.platform} should have valid href`).toMatch(/^https?:\/\//);
    }
  });
});