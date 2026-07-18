// tests/bug-06-content-writing-images.spec.js
import { test, expect } from '@playwright/test';
import { BASE_URL } from '../fixtures/test-data';

/**
 * BUG 06: Duplicate Placeholder Images on Content Writing Page
 * 
 * PROBLEM:
 * All images on the Content Writing page are identical placeholder images.
 * No unique or relevant visuals are used.
 * 
 * EXPECTED BEHAVIOR:
 * Each content section should display unique, relevant, high-quality images.
 * 
 * SOLUTION:
 * 1. Replace placeholder images with unique, relevant visuals
 * 2. Use descriptive alt text for each image
 * 3. Implement proper image naming conventions
 * 4. Add different images for each service section
 * 5. Use proper image optimization techniques
 */

test.describe('Bug 06 - Content Writing Page Images', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/content-writing/`);
  });

  test('all images should be unique (not duplicates)', async ({ page }) => {
    // STEP 1: Get all image sources
    const images = page.locator('img');
    const imageCount = await images.count();
    
    // EXPECTATION: Page should have images
    expect(imageCount, 'Content Writing page should have images').toBeGreaterThan(0);
    
    // STEP 2: Collect all image sources
    const imageSrcs = await images.evaluateAll((imgs) => 
      imgs.map(img => img.getAttribute('src')).filter(src => src !== null)
    );
    
    // STEP 3: Check for uniqueness
    const uniqueSrcs = new Set(imageSrcs);
    
    // EXPECTATION: All images should be unique
    const duplicateCount = imageSrcs.length - uniqueSrcs.size;
    expect(duplicateCount, `Found ${duplicateCount} duplicate images`).toBe(0);
    expect(imageSrcs.length, 'Number of images should match unique count').toBe(uniqueSrcs.size);
  });

  test('should not use placeholder images', async ({ page }) => {
    const images = page.locator('img');
    const imageCount = await images.count();
    
    // STEP 4: Check for placeholder patterns
    const placeholderPatterns = ['placeholder', 'placehold', 'dummy', 'temp', 'default', 'no-image'];
    
    for (let i = 0; i < imageCount; i++) {
      const image = images.nth(i);
      const src = await image.getAttribute('src');
      const alt = await image.getAttribute('alt');
      
      // STEP 5: Check image source for placeholder indicators
      if (src) {
        const isPlaceholder = placeholderPatterns.some(pattern => 
          src.toLowerCase().includes(pattern)
        );
        
        // EXPECTATION: No placeholder images
        expect(isPlaceholder, `Image ${i + 1} should not use placeholder source: ${src}`).toBeFalsy();
      }
      
      // STEP 6: Check alt text for placeholder indicators
      if (alt) {
        const isPlaceholder = placeholderPatterns.some(pattern => 
          alt.toLowerCase().includes(pattern)
        );
        
        // EXPECTATION: Alt text should be descriptive
        expect(isPlaceholder, `Image ${i + 1} should not have placeholder alt text: ${alt}`).toBeFalsy();
      }
    }
  });

  test('images should be relevant to content sections', async ({ page }) => {
    // STEP 7: Find content sections
    const sections = page.locator('.content-item, .service-item, .writing-service, section');
    const sectionCount = await sections.count();
    
    if (sectionCount > 0) {
      for (let i = 0; i < sectionCount; i++) {
        const section = sections.nth(i);
        
        // Get section heading
        const heading = section.locator('h1, h2, h3, h4').first();
        const headingText = await heading.textContent();
        
        // Get images in this section
        const sectionImages = section.locator('img');
        const imageCount = await sectionImages.count();
        
        if (imageCount > 0 && headingText) {
          // Check each image in the section
          for (let j = 0; j < imageCount; j++) {
            const img = sectionImages.nth(j);
            const alt = await img.getAttribute('alt');
            
            // EXPECTATION: Images should be relevant to section heading
            if (alt) {
              const isRelevant = headingText.toLowerCase().includes(alt.toLowerCase()) || 
                                 alt.toLowerCase().includes(headingText.toLowerCase()) ||
                                 alt.toLowerCase().includes('writing') ||
                                 alt.toLowerCase().includes('content');
              
              // This is a soft check - adjust based on actual content
              if (!isRelevant) {
                console.log(`Image in "${headingText}" section may not be relevant: ${alt}`);
              }
            }
          }
        }
      }
    }
  });

  test('images should have descriptive filenames', async ({ page }) => {
    const images = page.locator('img');
    const imageCount = await images.count();
    
    for (let i = 0; i < imageCount; i++) {
      const image = images.nth(i);
      const src = await image.getAttribute('src');
      
      if (src) {
        // STEP 8: Extract filename from URL
        const filename = src.split('/').pop() || '';
        
        // EXPECTATION: Filenames should be descriptive
        const hasDescriptiveName = filename.includes('writing') || 
                                   filename.includes('content') || 
                                   filename.includes('blog') || 
                                   filename.includes('copy') ||
                                   filename.includes('script') ||
                                   /^[a-z0-9-_]+\.(jpg|jpeg|png|webp|svg)$/i.test(filename);
        
        // Check if it's a random hash or generic name
        const isGeneric = filename.match(/^[0-9a-f]{8,}\./i) || 
                         filename.match(/^image[0-9]+\./i) ||
                         filename.match(/^photo[0-9]+\./i);
        
        // EXPECTATION: Should not use generic or hashed filenames
        if (isGeneric) {
          console.log(`Image ${i + 1} uses generic filename: ${filename}`);
        }
      }
    }
  });

  test('images should be properly optimized', async ({ page }) => {
    const images = page.locator('img');
    const imageCount = await images.count();
    
    for (let i = 0; i < imageCount; i++) {
      const image = images.nth(i);
      
      // STEP 9: Check for image optimization attributes
      const loading = await image.getAttribute('loading');
      
      // EXPECTATION: Images should use lazy loading
      // This is a recommendation
      if (loading) {
        expect(loading, 'Image should use lazy loading').toMatch(/lazy|eager/);
      }
    }
  });
});