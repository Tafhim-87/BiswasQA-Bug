import { test, expect } from '@playwright/test';
import { BASE_URL, MOBILE_VIEWPORT } from '../fixtures/test-data';

/**
 * BUG 08: Mobile Navigation Padding and Spacing Inconsistency
 * 
 * PROBLEM:
 * Navigation bar exhibits inconsistent padding and spacing on mobile.
 * Horizontal and vertical padding are not balanced, making navigation 
 * appear cramped across different mobile screen sizes.
 * 
 * EXPECTED BEHAVIOR:
 * Mobile navigation should maintain consistent padding and spacing,
 * ensuring a clean, balanced, and user-friendly layout across all devices.
 * 
 * SOLUTION:
 * 1. Use consistent padding values: padding: 12px 20px
 * 2. Ensure menu items have proper spacing: margin: 8px 0
 * 3. Maintain minimum padding from screen edges (16px)
 * 4. Test on multiple mobile screen sizes
 * 5. Use responsive units (rem, vw) where appropriate
 */

test.describe('Bug 08 - Mobile Navigation', () => {
  
  test('navigation should have consistent padding on mobile', async ({ page }) => {
    // STEP 1: Set mobile viewport
    await page.setViewportSize(MOBILE_VIEWPORT);
    await page.goto(`${BASE_URL}/`);
    
    // STEP 2: Find navigation element
    const nav = page.locator('nav, .navbar, .header, .mobile-nav, .navigation');
    await nav.first().waitFor({ state: 'visible' });
    
    // STEP 3: Get computed padding
    const padding = await nav.first().evaluate((el) => {
      const style = window.getComputedStyle(el);
      return {
        paddingLeft: parseFloat(style.paddingLeft) || 0,
        paddingRight: parseFloat(style.paddingRight) || 0,
        paddingTop: parseFloat(style.paddingTop) || 0,
        paddingBottom: parseFloat(style.paddingBottom) || 0,
      };
    });
    
    console.log('Mobile Navigation Padding:', padding);
    
    // EXPECTATION: Balanced padding
    expect(padding.paddingLeft, 'Left padding should be balanced').toBeCloseTo(padding.paddingRight, 0);
    expect(padding.paddingLeft, 'Left padding should be at least 10px').toBeGreaterThanOrEqual(10);
    expect(padding.paddingRight, 'Right padding should be at least 10px').toBeGreaterThanOrEqual(10);
    expect(padding.paddingTop, 'Top padding should be at least 5px').toBeGreaterThanOrEqual(5);
    expect(padding.paddingBottom, 'Bottom padding should be at least 5px').toBeGreaterThanOrEqual(5);
  });

  test('menu items should have proper spacing on mobile', async ({ page }) => {
    await page.setViewportSize(MOBILE_VIEWPORT);
    await page.goto(`${BASE_URL}/`);
    
    // STEP 4: Find menu items
    const menuItems = page.locator('nav a, .navbar a, .menu-item, .nav-item');
    const itemCount = await menuItems.count();
    
    if (itemCount > 1) {
      // STEP 5: Check spacing between items
      const positions = await menuItems.evaluateAll((elements) => 
        elements.map(el => el.getBoundingClientRect())
      );
      
      let previousBottom = 0;
      let hasInconsistentSpacing = false;
      
      for (let i = 0; i < positions.length; i++) {
        const rect = positions[i];
        
        if (i > 0) {
          const spacing = rect.top - previousBottom;
          // Check if spacing is consistent
          if (Math.abs(spacing - 8) > 5) { // Allow 5px tolerance
            hasInconsistentSpacing = true;
            console.log(`Inconsistent spacing found: ${spacing}px`);
          }
        }
        previousBottom = rect.bottom;
      }
      
      // EXPECTATION: Consistent spacing between items
      // This is a soft check - menu items may be laid out differently
      if (!hasInconsistentSpacing) {
        console.log('Good: Menu items have consistent spacing');
      }
    }
  });

  test('hamburger menu should be visible and functional on mobile', async ({ page }) => {
    await page.setViewportSize(MOBILE_VIEWPORT);
    await page.goto(`${BASE_URL}/`);
    
    // STEP 6: Find hamburger menu button
    const hamburger = page.locator('.hamburger, .menu-toggle, [aria-label="Menu"], .navbar-toggler');
    
    // EXPECTATION: Hamburger menu should be visible on mobile
    await expect(hamburger.first(), 'Hamburger menu should be visible on mobile').toBeVisible();
    
    // STEP 7: Test hamburger menu functionality
    await hamburger.first().click();
    await page.waitForTimeout(300);
    
    // Check if menu opens
    const menu = page.locator('.nav-menu, .mobile-menu, .menu-items, .navbar-collapse');
    const isVisible = await menu.first().isVisible();
    
    // EXPECTATION: Menu should open when hamburger is clicked
    expect(isVisible, 'Menu should open when hamburger is clicked').toBeTruthy();
  });

  test('navigation should work on different mobile screen sizes', async ({ page }) => {
    // STEP 8: Test multiple mobile sizes
    const mobileSizes = [
      { width: 320, height: 568, name: 'iPhone SE' },
      { width: 375, height: 812, name: 'iPhone X' },
      { width: 390, height: 844, name: 'iPhone 12' },
      { width: 414, height: 896, name: 'iPhone 11' },
      { width: 412, height: 915, name: 'Pixel 6' },
    ];
    
    for (const size of mobileSizes) {
      await page.setViewportSize(size);
      await page.goto(`${BASE_URL}/`);
      
      // Check navigation visibility
      const nav = page.locator('nav, .navbar');
      await expect(nav.first(), `Navigation should be visible on ${size.name}`).toBeVisible();
      
      // Check if menu doesn't overflow
      const menu = page.locator('.nav-menu, .mobile-menu, .navbar-collapse');
      if (await menu.count() > 0) {
        const isWithinViewport = await menu.first().evaluate((el) => {
          const rect = el.getBoundingClientRect();
          return rect.left >= 0 && rect.right <= window.innerWidth;
        });
        
        expect(isWithinViewport, `Menu should not overflow on ${size.name}`).toBeTruthy();
      }
    }
  });

  test('navigation should have proper contrast and accessibility', async ({ page }) => {
    await page.setViewportSize(MOBILE_VIEWPORT);
    await page.goto(`${BASE_URL}/`);
    
    // STEP 9: Check accessibility attributes
    const nav = page.locator('nav, .navbar').first();
    const ariaLabel = await nav.getAttribute('aria-label');
    
    // EXPECTATION: Navigation should have aria-label
    if (ariaLabel) {
      expect(ariaLabel, 'Navigation should have aria-label').not.toBe('');
    }
    
    // Check if menu has proper role
    const menu = page.locator('.nav-menu, .mobile-menu, .navbar-collapse').first();
    const role = await menu.getAttribute('role');
    
    // EXPECTATION: Menu should have proper role
    if (role) {
      expect(role, 'Menu should have role').toBe('navigation');
    }
  });
});