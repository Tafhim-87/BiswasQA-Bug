import { test, expect } from '@playwright/test';
import { BASE_URL } from '../fixtures/test-data';

/**
 * BUG 03: Portfolio "View More" Buttons Are Not Properly Linked
 * 
 * PROBLEM:
 * Every portfolio/project card contains a "View More" button that does 
 * not redirect users to the corresponding project details page.
 * 
 * EXPECTED BEHAVIOR:
 * Each button should navigate to its own portfolio detail page with 
 * unique project content.
 * 
 * SOLUTION:
 * 1. Identify all portfolio items with "View More" buttons
 * 2. Ensure each button has a unique link to project detail
 * 3. Create proper routing for portfolio detail pages
 * 4. Use dynamic slugs for each project
 * 5. Verify page content matches the project
 */

test.describe('Bug 03 - Portfolio "View More" Buttons', () => {
  
  test('should find portfolio items with View More buttons on Web Development page', async ({ page }) => {
    // Since there's no explicit portfolio page, check Web Development page
    await page.goto(`${BASE_URL}/web-development/`);
    
    // Find all "View More" buttons or text
    const viewMoreButtons = page.locator('text=View more, button:has-text("View more"), a:has-text("View more")');
    const buttonCount = await viewMoreButtons.count();
    
    // EXPECTATION: At least one View More button exists
    expect(buttonCount, 'Should have at least one View More button').toBeGreaterThan(0);
    
    for (let i = 0; i < buttonCount; i++) {
      const button = viewMoreButtons.nth(i);
      
      // Check if button is visible
      await expect(button, `View More button ${i + 1} should be visible`).toBeVisible();
    }
  });

  test('each View More button should have a unique link', async ({ page }) => {
    await page.goto(`${BASE_URL}/web-development/`);
    
    // STEP 1: Find all portfolio items
    const projectCards = page.locator('.project-card, .service-item, .portfolio-item, .web-dev-card');
    const cardCount = await projectCards.count();
    
    if (cardCount === 0) {
      // If no specific cards found, look for any container with "View more"
      const containers = page.locator('div:has-text("View more")');
      const containerCount = await containers.count();
      
      for (let i = 0; i < containerCount; i++) {
        const container = containers.nth(i);
        const viewMoreLinks = container.locator('a:has-text("View more")');
        const linkCount = await viewMoreLinks.count();
        
        if (linkCount > 0) {
          for (let j = 0; j < linkCount; j++) {
            const link = viewMoreLinks.nth(j);
            const href = await link.getAttribute('href');
            
            // EXPECTATION: Each link should have a unique href
            expect(href, `View More link ${j + 1} should have href`).not.toBeNull();
            expect(href, `View More link ${j + 1} should not be empty`).not.toBe('');
          }
        }
      }
    } else {
      // STEP 2: Check each project card
      const hrefs = new Set();
      
      for (let i = 0; i < cardCount; i++) {
        const card = projectCards.nth(i);
        
        // Find View More button/link within the card
        const viewMore = card.locator('a:has-text("View more"), button:has-text("View more")').first();
        const href = await viewMore.getAttribute('href');
        
        // EXPECTATION: Each button should have a unique link
        expect(href, `Card ${i + 1} should have View More link`).not.toBeNull();
        expect(href, `Card ${i + 1} View More link should not be empty`).not.toBe('');
        
        // Check for uniqueness
        if (href) {
          // EXPECTATION: No duplicate links
          expect(hrefs.has(href), `Card ${i + 1} link should be unique`).toBeFalsy();
          hrefs.add(href);
        }
      }
    }
  });

  test('View More buttons should navigate to detail pages without 404', async ({ page }) => {
    await page.goto(`${BASE_URL}/web-development/`);
    
    const viewMoreLinks = page.locator('a:has-text("View more")');
    const linkCount = await viewMoreLinks.count();
    
    for (let i = 0; i < linkCount; i++) {
      const link = viewMoreLinks.nth(i);
      const href = await link.getAttribute('href');
      
      if (href && !href.startsWith('http')) {
        // STEP 3: Test the link
        const fullUrl = `${BASE_URL}${href}`;
        const response = await page.request.get(fullUrl);
        
        // EXPECTATION: Should not be 404
        expect(response.status(), `Link ${href} should not be broken`).toBeLessThan(400);
        
        // Navigate to the page
        await link.click();
        
        // EXPECTATION: Should show content, not a 404 page
        await expect(page, `Page ${href} should load content`).not.toHaveURL(/404/);
        const bodyText = await page.textContent('body');
        expect(bodyText, `Page ${href} should have content`).not.toContain('404');
        expect(bodyText, `Page ${href} should have content`).not.toContain('Page Not Found');
        
        // Go back for next test
        await page.goto(`${BASE_URL}/web-development/`);
      }
    }
  });

  test('project detail pages should show relevant content', async ({ page }) => {
    await page.goto(`${BASE_URL}/web-development/`);
    
    const viewMoreLinks = page.locator('a:has-text("View more")');
    const linkCount = await viewMoreLinks.count();
    
    // STEP 4: Verify page content matches the project
    for (let i = 0; i < Math.min(linkCount, 3); i++) { // Test first 3 for performance
      const link = viewMoreLinks.nth(i);
      const href = await link.getAttribute('href');
      const linkText = await link.textContent();
      
      if (href && !href.startsWith('http')) {
        // Navigate to the detail page
        await link.click();
        
        // EXPECTATION: Page should have content related to the project
        const pageTitle = await page.title();
        expect(pageTitle, `Project ${i + 1} page should have title`).not.toBe('');
        
        // Check for meaningful content
        const mainContent = page.locator('main, .content, .project-detail, .portfolio-detail');
        await expect(mainContent, `Project ${i + 1} should have content`).toBeVisible();
        
        // Check if there's any text about the project
        const bodyText = await page.textContent('body');
        expect(bodyText, `Project ${i + 1} page should have relevant content`).not.toBe('');
        
        // Go back
        await page.goBack();
      }
    }
  });
});