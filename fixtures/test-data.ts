// fixtures/test-data.js
export const BASE_URL = 'https://biswasitfirm.com';

export const SOCIAL_MEDIA_LINKS = [
  { platform: 'Facebook', selector: 'a[href*="facebook.com"]', expectedUrl: 'https://facebook.com/biswasitfirm' },
  { platform: 'Twitter', selector: 'a[href*="twitter.com"]', expectedUrl: 'https://twitter.com/biswasitfirm' },
  { platform: 'YouTube', selector: 'a[href*="youtube.com"]', expectedUrl: 'https://youtube.com/biswasitfirm' },
];

export const FOOTER_SERVICE_LINKS = [
  { text: 'Digital Marketing', expectedPath: '/digital-marketing/' },
  { text: 'Web Development', expectedPath: '/web-development/' },
  { text: 'Graphic Design', expectedPath: '/graphic-design/' },
  { text: 'Video Editing', expectedPath: '/video-editing/' },
  { text: 'Content Writing', expectedPath: '/content-writing/' },
  { text: 'Brand Promotion', expectedPath: '/brand-promotion/' },
];

export const MOBILE_VIEWPORT = { width: 390, height: 844 };
export const TABLET_VIEWPORT = { width: 768, height: 1024 };
export const DESKTOP_VIEWPORT = { width: 1920, height: 1080 };

export const PERFORMANCE_THRESHOLDS = {
  consultationPageLoad: 2000, // milliseconds
  imageLoadTimeout: 5000,
};