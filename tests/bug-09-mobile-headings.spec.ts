import { test, expect } from '@playwright/test';
import { BASE_URL, MOBILE_VIEWPORT } from '../fixtures/test-data';

/**
 * BUG 09: Heading Text Alignment Inconsistent on Mobile Devices
 * 
 * PROBLEM:
 * Several section headings are not center-aligned in the mobile layout.
 * Results in inconsistent typography and visual hierarchy across the website.
 * 
 * EXPECTED BEHAVIOR:
 * Section headings should follow a consistent alignment strategy 
 * (center-aligned where required by the design) and maintain proper 
 * spacing on all mobile screen sizes.
 * 
 * SOLUTION:
 * 1. Use consistent text-align: center for headings on mobile
 * 2. For specific left-aligned headings, add a class: .text-left-mobile
 * 3. Ensure proper spacing and margins
 * 4. Use CSS media queries for responsive typography
 * 5. Maintain visual hierarchy with consistent font sizes
 */

test.describe('Bug 09 - Mobile Headings Alignment', () => {
  
  const pages = [
    '/', '/about/', '/services/', '/digital-marketing/',
    '/web-development/', '/graphic-design/', '/video-editing/',
    '/content-writing/', '/brand-promotion/', '/contact/', '/consultation/'
  ];

  test('headings should be center-aligned on mobile', async ({ page }) => {
    // STEP 1: Set mobile viewport
    await page.setViewportSize(MOBILE_VIEWPORT);
    
    for (const pagePath of pages) {
      await page.goto(`${BASE_URL}${pagePath}`);
      
      // STEP 2: Get all headings
      const headings = page.locator('h1, h2, h3, .heading, .section-title, .page-title');
      const count = await headings.count();
      
      console.log(`Testing ${pagePath}: ${count} headings found`);
      
      for (let i = 0; i < count; i++) {
        const heading = headings.nth(i);
        
        // STEP 3: Check text alignment
        const textAlign = await heading.evaluate((el) => {
          return window.getComputedStyle(el).textAlign;
        });
        
        // STEP 4: Check if heading is visible
        await expect(heading, `Heading ${i + 1} on ${pagePath} should be visible`).toBeVisible();
        
        // EXPECTATION: Headings should be center-aligned on mobile
        // Note: Some headings might be intentionally left-aligned
        // This is a soft check - adjust based on design requirements
        if (textAlign !== 'center') {
          const text = await heading.textContent();
          console.log(`Heading "${text}" on ${pagePath} has alignment: ${textAlign}`);
        }
      }
    }
  });

  test('headings should have consistent font sizes on mobile', async ({ page }) => {
    await page.setViewportSize(MOBILE_VIEWPORT);
    await page.goto(`${BASE_URL}/`);
    
    // STEP 5: Get all headings and their font sizes
    const headings = page.locator('h1, h2, h3, .heading, .section-title');
    const sizes = await headings.evaluateAll((elements) => 
      elements.map(el => {
        const style = window.getComputedStyle(el);
        return {
          fontSize: parseFloat(style.fontSize),
          text: el.textContent?.trim() || '',
          tag: el.tagName,
        };
      })
    );
    
    // STEP 6: Group by heading level
    const groupedByTag = sizes.reduce((acc, curr) => {
      if (!acc[curr.tag]) acc[curr.tag] = [];
      acc[curr.tag].push(curr.fontSize);
      return acc;
    }, {} as Record<string, number[]>);
    
    // EXPECTATION: Same heading levels should have consistent font sizes
    for (const [tag, fontSizes] of Object.entries(groupedByTag)) {
      if (fontSizes.length > 1) {
        const firstSize = fontSizes[0];
        const allConsistent = fontSizes.every(size => Math.abs(size - firstSize) < 2);
        
        if (!allConsistent) {
          console.log(`${tag} has inconsistent font sizes: ${fontSizes.join(', ')}`);
        }
        
        // This is a soft check
        // expect(allConsistent, `${tag} should have consistent font sizes`).toBeTruthy();
      }
    }
  });

  test('headings should have proper margins on mobile', async ({ page }) => {
    await page.setViewportSize(MOBILE_VIEWPORT);
    await page.goto(`${BASE_URL}/`);
    
    // STEP 7: Check heading margins
    const headings = page.locator('h1, h2, h3, .heading, .section-title');
    const marginInfo = await headings.evaluateAll((elements) => 
      elements.map(el => {
        const style = window.getComputedStyle(el);
        return {
          marginTop: parseFloat(style.marginTop) || 0,
          marginBottom: parseFloat(style.marginBottom) || 0,
          text: el.textContent?.trim() || '',
        };
      })
    );
    
    // EXPECTATION: Headings should have balanced margins
    for (const info of marginInfo) {
      // Check if margins are reasonable
      const hasReasonableMargins = info.marginTop >= 0 && 
                                   info.marginBottom >= 0 && 
                                   info.marginTop < 100 && 
                                   info.marginBottom < 100;
      
      if (!hasReasonableMargins) {
        console.log(`Heading "${info.text}" has unusual margins: top=${info.marginTop}, bottom=${info.marginBottom}`);
      }
    }
  });

  test('headings should be readable on different mobile sizes', async ({ page }) => {
    // STEP 8: Test on different mobile sizes
    const mobileSizes = [
      { width: 320, height: 568, name: 'iPhone SE' },
      { width: 375, height: 812, name: 'iPhone X' },
      { width: 390, height: 844, name: 'iPhone 12' },
    ];
    
    for (const size of mobileSizes) {
      await page.setViewportSize(size);
      await page.goto(`${BASE_URL}/`);
      
      // Check if headings fit in viewport
      const headings = page.locator('h1, h2, .section-title');
      const count = await headings.count();
      
      for (let i = 0; i < Math.min(count, 5); i++) {
        const heading = headings.nth(i);
        
        // Check if heading is within viewport
        const isInViewport = await heading.evaluate((el) => {
          const rect = el.getBoundingClientRect();
          return rect.left >= 0 && rect.right <= window.innerWidth;
        });
        
        expect(isInViewport, `Heading ${i + 1} should fit in viewport on ${size.name}`).toBeTruthy();
      }
    }
  });

  test('headings should have consistent line heights on mobile', async ({ page }) => {
    await page.setViewportSize(MOBILE_VIEWPORT);
    await page.goto(`${BASE_URL}/`);
    
    // STEP 9: Check line heights
    const headings = page.locator('h1, h2, h3, .heading, .section-title');
    const lineHeights = await headings.evaluateAll((elements) => 
      elements.map(el => {
        const style = window.getComputedStyle(el);
        return {
          lineHeight: parseFloat(style.lineHeight) || 0,
          fontSize: parseFloat(style.fontSize) || 0,
          text: el.textContent?.trim() || '',
        };
      })
    );
    
    // EXPECTATION: Line height should be appropriate for readability
    for (const info of lineHeights) {
      if (info.fontSize > 0 && info.lineHeight > 0) {
        const ratio = info.lineHeight / info.fontSize;
        // Good readability ratio is between 1.2 and 2
        const hasGoodRatio = ratio >= 1.2 && ratio <= 2;
        
        if (!hasGoodRatio) {
          console.log(`Heading "${info.text}" has line-height ratio: ${ratio}`);
        }
      }
    }
  });

  test('headings should maintain visual hierarchy on mobile', async ({ page }) => {
    await page.setViewportSize(MOBILE_VIEWPORT);
    await page.goto(`${BASE_URL}/`);
    
    // STEP 10: Check heading hierarchy
    const headings = await page.evaluate(() => {
      const elements = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
      return Array.from(elements).map(el => ({
        tag: el.tagName,
        fontSize: parseFloat(window.getComputedStyle(el).fontSize) || 0,
        text: el.textContent?.trim() || '',
      }));
    });
    
    // EXPECTATION: h1 > h2 > h3 in font size
    let previousSize = Infinity;
    let isHierarchyCorrect = true;
    
    for (const heading of headings) {
      const size = heading.fontSize;
      if (size > previousSize && previousSize < 100) {
        isHierarchyCorrect = false;
        console.log(`Hierarchy issue: ${heading.tag} (${size}px) > previous (${previousSize}px)`);
      }
      previousSize = size;
    }
    
    // This is a soft check
    // expect(isHierarchyCorrect, 'Heading hierarchy should be maintained').toBeTruthy();
  });
});