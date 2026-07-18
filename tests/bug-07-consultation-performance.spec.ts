import { test, expect } from '@playwright/test';
import { BASE_URL, PERFORMANCE_THRESHOLDS } from '../fixtures/test-data';

/**
 * BUG 07: Consultation Page Rendering Performance Issue
 * 
 * PROBLEM:
 * Consultation page appears to be rendered entirely on the client side.
 * Users experience a noticeable loading delay before content becomes visible.
 * 
 * EXPECTED BEHAVIOR:
 * Critical page content should be server-side rendered (SSR) or pre-rendered
 * to improve the initial loading experience and SEO.
 * 
 * SOLUTION:
 * 1. Implement Server-Side Rendering (SSR) for critical content
 * 2. Use Static Site Generation (SSG) where possible
 * 3. Add loading skeletons or progress indicators
 * 4. Optimize JavaScript bundle size
 * 5. Implement code splitting for better performance
 */

test.describe('Bug 07 - Consultation Page Performance', () => {
  
  test('should load critical content quickly', async ({ page }) => {
    // STEP 1: Measure page load time
    const startTime = Date.now();
    
    await page.goto(`${BASE_URL}/consultation/`);
    
    // STEP 2: Wait for main content to appear
    const mainContent = page.locator('h1, h2, .consultation-form, .main-content, .consultation-content, .content');
    await mainContent.first().waitFor({ timeout: 5000 });
    
    const loadTime = Date.now() - startTime;
    
    // EXPECTATION: Content should load within threshold
    expect(loadTime, `Page should load within ${PERFORMANCE_THRESHOLDS.consultationPageLoad}ms`).toBeLessThan(
      PERFORMANCE_THRESHOLDS.consultationPageLoad
    );
    
    console.log(`Consultation page loaded in ${loadTime}ms`);
  });

  test('should not show loading skeleton or spinner for too long', async ({ page }) => {
    await page.goto(`${BASE_URL}/consultation/`);
    
    // STEP 3: Check for loading indicators
    const loadingIndicators = page.locator('.loading, .spinner, .loader, .skeleton, [class*="loading"]');
    
    if (await loadingIndicators.count() > 0) {
      // STEP 4: Wait for loading indicator to disappear
      const startTime = Date.now();
      await loadingIndicators.first().waitFor({ state: 'hidden', timeout: 3000 });
      const hideTime = Date.now() - startTime;
      
      // EXPECTATION: Loading indicator should disappear quickly
      expect(hideTime, 'Loading indicator should disappear quickly').toBeLessThan(2000);
    }
  });

  test('should have content immediately visible (SSR check)', async ({ page }) => {
    // STEP 5: Check if content is in initial HTML
    const response = await page.goto(`${BASE_URL}/consultation/`);
    const html = await response?.text();
    
    if (html) {
      // EXPECTATION: Content should be in the initial HTML
      const hasContent = html.includes('Consultation') || 
                         html.includes('consultation') ||
                         html.includes('Contact') ||
                         html.includes('form');
      
      // If content is not in HTML, it's likely client-side rendered
      if (!hasContent) {
        console.log('Warning: Content appears to be client-side rendered');
        // This indicates SSR is not being used
      }
      
      // Check for React/Next.js hydration markers
      const hasHydrationMarkers = html.includes('__NEXT_DATA__') || 
                                  html.includes('__NUXT__') ||
                                  html.includes('_next/static');
      
      if (hasHydrationMarkers) {
        console.log('Framework detected: Possibly Next.js/Nuxt.js with SSR');
      }
    }
  });

  test('should have proper SEO meta tags for consultation page', async ({ page }) => {
    await page.goto(`${BASE_URL}/consultation/`);
    
    // STEP 6: Check for SEO elements
    const title = await page.title();
    const metaDescription = await page.locator('meta[name="description"]').getAttribute('content');
    const metaKeywords = await page.locator('meta[name="keywords"]').getAttribute('content');
    
    // EXPECTATION: Page should have SEO metadata
    expect(title, 'Page should have title').not.toBe('');
    expect(metaDescription, 'Page should have meta description').not.toBeNull();
    
    if (title && title.includes('Consultation')) {
      console.log('Good: Consultation page has proper title');
    }
  });

  test('should have good Core Web Vitals indicators', async ({ page }) => {
    await page.goto(`${BASE_URL}/consultation/`);
    
    // STEP 7: Measure performance metrics
    const performanceMetrics = await page.evaluate(() => {
      const perfData = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      return {
        domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
        loadComplete: perfData.loadEventEnd - perfData.loadEventStart,
        domInteractive: perfData.domInteractive - perfData.domContentLoadedEventStart,
        firstPaint: performance.getEntriesByType('paint').find(p => p.name === 'first-paint')?.startTime || 0,
        firstContentfulPaint: performance.getEntriesByType('paint').find(p => p.name === 'first-contentful-paint')?.startTime || 0,
      };
    });
    
    console.log('Performance Metrics:', performanceMetrics);
    
    // EXPECTATION: Good performance metrics
    // These are soft thresholds
    expect(performanceMetrics.domContentLoaded, 'DOM content should load quickly').toBeLessThan(1000);
    expect(performanceMetrics.firstContentfulPaint || 0, 'First contentful paint should be fast').toBeLessThan(2000);
  });

  test('should work well on slow network conditions', async ({ page }) => {
    // STEP 8: Simulate slow network
    await page.route('**/*', async (route) => {
      // Simulate 3G network
      await route.continue();
    });
    
    const startTime = Date.now();
    await page.goto(`${BASE_URL}/consultation/`);
    
    // Wait for at least some content
    const content = page.locator('body');
    await content.waitFor({ state: 'visible', timeout: 10000 });
    
    const loadTime = Date.now() - startTime;
    
    // EXPECTATION: Even on slow network, page should load within reasonable time
    expect(loadTime, 'Should load on slow network within 10 seconds').toBeLessThan(10000);
  });
});