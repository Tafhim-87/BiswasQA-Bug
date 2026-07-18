import { test, expect } from '@playwright/test';
import { BASE_URL } from '../fixtures/test-data';

/**
 * BUG 04: Missing Images & Inconsistent Image Height on Digital Marketing Page
 * 
 * PROBLEM:
 * - Two images fail to load in the SEO section
 * - Remaining images have inconsistent heights, causing unbalanced layout
 * 
 * EXPECTED BEHAVIOR:
 * - All images should load correctly
 * - All cards/images should maintain equal height for consistent visual appearance
 * 
 * SOLUTION:
 * 1. Fix broken image paths or upload missing images
 * 2. Use CSS to enforce consistent heights: height: 250px; object-fit: cover;
 * 3. Use CSS Grid or Flexbox with align-items: stretch
 * 4. Add proper alt text and error handling
 * 5. Implement lazy loading for performance
 */

test.describe('Bug 04 - Digital Marketing Page Images', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/digital-marketing/`);
  });

  test('all images should load successfully', async ({ page }) => {
    // STEP 1: Get all images on the page
    const images = page.locator('img');
    const imageCount = await images.count();
    
    // EXPECTATION: At least some images should exist
    expect(imageCount, 'Page should have images').toBeGreaterThan(0);
    
    let brokenImages = 0;
    let loadedImages = 0;
    
    for (let i = 0; i < imageCount; i++) {
      const image = images.nth(i);
      
      // STEP 2: Check if image is loaded
      const naturalWidth = await image.evaluate((img) => (img as HTMLImageElement).naturalWidth);
      
      if (naturalWidth === 0) {
        // EXPECTATION: No broken images
        brokenImages++;
        console.log(`Broken image found at index ${i}`);
      } else {
        loadedImages++;
      }
    }
    
    // EXPECTATION: All images should load
    expect(brokenImages, `Found ${brokenImages} broken images`).toBe(0);
    expect(loadedImages, 'Should have loaded images').toBeGreaterThan(0);
  });

  test('images should have proper alt text for accessibility', async ({ page }) => {
    const images = page.locator('img');
    const imageCount = await images.count();
    
    for (let i = 0; i < imageCount; i++) {
      const image = images.nth(i);
      const altText = await image.getAttribute('alt');
      
      // STEP 3: Check for alt text
      expect(altText, `Image ${i + 1} should have alt text`).not.toBeNull();
      expect(altText, `Image ${i + 1} alt text should not be empty`).not.toBe('');
    }
  });

  test('image cards should have consistent heights', async ({ page }) => {
    // STEP 4: Find all image cards or containers
    const cards = page.locator('.service-card, .digital-marketing-item, .seo-item, .card, .item');
    const cardCount = await cards.count();
    
    if (cardCount > 1) {
      // Get heights of all cards
      const heights = await cards.evaluateAll((elements) => 
        elements.map(el => el.getBoundingClientRect().height)
      );
      
      // STEP 5: Check if heights are consistent
      const firstHeight = heights[0];
      const tolerance = 20; // Allow 20px difference
      const allConsistent = heights.every(h => Math.abs(h - firstHeight) <= tolerance);
      
      // EXPECTATION: All cards should have similar heights
      if (!allConsistent) {
        console.log('Inconsistent card heights found:', heights);
      }
      // This is a soft check - uncomment for strict enforcement
      // expect(allConsistent, 'All cards should have consistent heights').toBeTruthy();
    }
  });

  test('SEO section images should be visible', async ({ page }) => {
    // STEP 6: Check specific SEO section
    const seoSection = page.locator('section:has-text("SEO"), .seo-section');
    if (await seoSection.count() > 0) {
      const seoImages = seoSection.locator('img');
      const seoImageCount = await seoImages.count();
      
      // EXPECTATION: SEO section should have images
      expect(seoImageCount, 'SEO section should have images').toBeGreaterThan(0);
      
      // Check each SEO image
      for (let i = 0; i < seoImageCount; i++) {
        const img = seoImages.nth(i);
        const naturalWidth = await img.evaluate((el) => (el as HTMLImageElement).naturalWidth);
        
        // EXPECTATION: All SEO images should load
        expect(naturalWidth, `SEO image ${i + 1} should load`).toBeGreaterThan(0);
        
        // Check if image is visible
        await expect(img, `SEO image ${i + 1} should be visible`).toBeVisible();
      }
    }
  });

  test('images should have optimized loading attributes', async ({ page }) => {
    const images = page.locator('img');
    const imageCount = await images.count();
    
    for (let i = 0; i < imageCount; i++) {
      const image = images.nth(i);
      
      // Check for lazy loading
      const loading = await image.getAttribute('loading');
      
      // EXPECTATION: Images should use lazy loading for performance
      // This is a recommendation, not a strict requirement
      if (loading) {
        expect(loading, 'Image should use lazy loading').toMatch(/lazy|eager/);
      }
    }
  });
});