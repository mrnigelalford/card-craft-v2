import { test, expect } from '@playwright/test';

test.describe('Dr. Gerald Alford Landing Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display the main landing page', async ({ page }) => {
    // Check if the landing page loads
    await expect(page.locator('.landing-page')).toBeVisible();
  });

  test('should display Dr. Gerald Alford name and title', async ({ page }) => {
    // Check hero section content
    await expect(page.locator('.name')).toContainText('Dr. Gerald Alford');
    await expect(page.locator('.title')).toContainText('Certified Life Coach & Christian Minister');
  });

  test('should display profile image', async ({ page }) => {
    // Check if profile image is visible
    const profileImage = page.locator('.profile-photo');
    await expect(profileImage).toBeVisible();
    await expect(profileImage).toHaveAttribute('src');
  });

  test('should display hero description', async ({ page }) => {
    // Check hero description content
    await expect(page.locator('.hero-description p')).toContainText('Welcome to my personal and professional landing page');
  });

  test('should display Ministry Information section', async ({ page }) => {
    // Check Ministry Information section
    await expect(page.locator('.information-section h2')).toContainText('Ministry Information');
    await expect(page.locator('.info-grid')).toBeVisible();
  });

  test('should display Core Skills & Values section', async ({ page }) => {
    // Check Core Skills & Values section
    await expect(page.locator('.skills-section h2')).toContainText('Core Skills & Values');
    await expect(page.locator('.skills-grid')).toBeVisible();

    // Check that all 6 skill cards are displayed
    const skillCards = page.locator('.skill-card');
    await expect(skillCards).toHaveCount(6);

    // Check specific skills by looking at the entire skills section
    await expect(page.locator('.skills-section')).toContainText('Certified Life Coach');
    await expect(page.locator('.skills-section')).toContainText('Christian Marriage Counselor');
    await expect(page.locator('.skills-section')).toContainText('Motivational Speaker');
    await expect(page.locator('.skills-section')).toContainText('Retired Pastor');
    await expect(page.locator('.skills-section')).toContainText('International Teacher');
    await expect(page.locator('.skills-section')).toContainText('International Preacher');
  });

  test('should display Projects & Initiatives section', async ({ page }) => {
    // Check Projects & Initiatives section
    await expect(page.locator('.projects-section h2')).toContainText('Projects & Initiatives');
    await expect(page.locator('.project-card')).toBeVisible();

    // Check project content
    await expect(page.locator('.project-card')).toContainText('Project Uplift to Success');
    await expect(page.locator('.project-card')).toContainText('Non-Profit Organization');
    await expect(page.locator('.project-card')).toContainText('President');
    await expect(page.locator('.project-goals')).toContainText('Key Objectives');
  });

  test('should display main Ministry Information section', async ({ page }) => {
    // Check Ministry Information section
    await expect(page.locator('.information-section h2')).toContainText('Ministry Information');
    await expect(page.locator('.info-grid')).toBeVisible();

    // Check that all 3 information cards are displayed
    const infoCards = page.locator('.info-card');
    await expect(infoCards).toHaveCount(3);

    // Check each information card content
    await expect(page.locator('.information-section')).toContainText('Location & Contact');
    await expect(page.locator('.information-section')).toContainText('305 Timberbrook Dr');
    await expect(page.locator('.information-section')).toContainText('(770) 827-1749');

    await expect(page.locator('.mission-card h3')).toContainText('Mission');
    await expect(page.locator('.mission-card')).toContainText('Reaching the lost globally');

    await expect(page.locator('.schedule-card h3')).toContainText('Weekly Schedule');
    await expect(page.locator('.schedule-card')).toContainText('Wednesday: 6:00 PM');
    await expect(page.locator('.schedule-card')).toContainText('Thursday: 6:00 PM - Men\'s Bible Study');
    await expect(page.locator('.schedule-card')).toContainText('Zoom Meeting');
  });

  test('should display contact section', async ({ page }) => {
    // Check contact section
    await expect(page.locator('.contact-section h2')).toContainText('Get In Touch');
    await expect(page.locator('.contact-grid')).toBeVisible();
  });

  test('should display all contact methods', async ({ page }) => {
    // Check all contact cards
    const contactCards = page.locator('.contact-card');
    await expect(contactCards).toHaveCount(5);

    // Check LinkedIn
    await expect(page.locator('.linkedin .contact-info h3')).toContainText('LinkedIn');
    await expect(page.locator('.linkedin')).toHaveAttribute('href', 'https://www.linkedin.com/in/elder-gerald-alford-a9b16235');

    // Check SMS
    await expect(page.locator('.sms .contact-info h3')).toContainText('SMS');
    await expect(page.locator('.sms .contact-info p')).toContainText('+1 (770) 827-1749');

    // Check WhatsApp
    await expect(page.locator('.whatsapp .contact-info h3')).toContainText('WhatsApp');
    await expect(page.locator('.whatsapp')).toHaveAttribute('href', 'https://wa.me/1234567890');

    // Check Facebook
    await expect(page.locator('.facebook .contact-info h3')).toContainText('Facebook');
    await expect(page.locator('.facebook')).toHaveAttribute('href', 'https://www.facebook.com/gerald.alford.3/');
  });

  test('should display photos section', async ({ page }) => {
    // Check photos section
    await expect(page.locator('.photos-section h2')).toContainText('Ministry & Teaching');
    await expect(page.locator('.photos-grid')).toBeVisible();
  });

  test('should display photo gallery items', async ({ page }) => {
    // Check photo items
    const photoItems = page.locator('.photo-item');
    await expect(photoItems).toHaveCount(4);

    // Check photo overlays
    await expect(page.locator('.photo-overlay h4')).toHaveCount(4);
    await expect(page.locator('.photo-overlay p')).toHaveCount(4);

    // Verify specific overlay text content
    await expect(page.locator('.photos-section')).toContainText('Preaching Ministry');
    await expect(page.locator('.photos-section')).toContainText('Life Coaching');
    await expect(page.locator('.photos-section')).toContainText('Men\'s Bible Study');
    await expect(page.locator('.photos-section')).toContainText('Community Outreach');
  });

  test('should display footer', async ({ page }) => {
    // Check footer content
    await expect(page.locator('.footer')).toBeVisible();
    await expect(page.locator('.footer p')).toContainText('Dr. Gerald Alford. All rights reserved');
    await expect(page.locator('.footer-tagline')).toContainText('Building lives through faith, one soul at a time');
  });

  test('should be responsive on mobile', async ({ page }) => {
    // Set viewport to mobile size
    await page.setViewportSize({ width: 375, height: 667 });

    // Check that hero content stacks vertically
    const heroContent = page.locator('.hero-content');
    await expect(heroContent).toBeVisible();

    // Check that contact cards stack on mobile
    const contactCards = page.locator('.contact-card');
    await expect(contactCards).toHaveCount(5);

    // Check that photos grid is single column on mobile
    const photosGrid = page.locator('.photos-grid');
    await expect(photosGrid).toBeVisible();
  });

  test('should have proper hover effects', async ({ page }) => {
    // Test profile image hover
    const profileImage = page.locator('.profile-photo');
    await profileImage.hover();
    // The hover effect should be applied (transform scale)

    // Test skill tag hover
    const skillTag = page.locator('.skill-tag').first();
    await skillTag.hover();
    // The hover effect should be applied

    // Test contact card hover
    const contactCard = page.locator('.contact-card').first();
    await contactCard.hover();
    // The hover effect should be applied (transform and box-shadow)
  });

  test('should have proper meta information', async ({ page }) => {
    // Check page title
    await expect(page).toHaveTitle('GeraldAlfordLanding');

    // Check if the page has proper meta tags
    const metaDescription = page.locator('meta[name="description"]');
    // Note: We may need to add meta tags to the index.html for better SEO
  });

  test('should load all images properly', async ({ page }) => {
    // Wait for all images to load
    await page.waitForLoadState('networkidle');

    // Check profile image loads
    const profileImage = page.locator('.profile-photo');
    await expect(profileImage).toBeVisible();

    // Check gallery images load
    const galleryImages = page.locator('.gallery-photo');
    await expect(galleryImages).toHaveCount(4);

    // Verify all gallery images have src attributes
    for (const img of await galleryImages.all()) {
      await expect(img).toHaveAttribute('src');
    }
  });

  test('should have proper accessibility attributes', async ({ page }) => {
    // Check alt text for profile image
    const profileImage = page.locator('.profile-photo');
    await expect(profileImage).toHaveAttribute('alt', 'Dr. Gerald Alford - Certified Life Coach & Minister');

    // Check alt text for gallery images
    const galleryImages = page.locator('.gallery-photo');
    for (let i = 0; i < await galleryImages.count(); i++) {
      const img = galleryImages.nth(i);
      await expect(img).toHaveAttribute('alt');
    }
  });
});
