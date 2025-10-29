import { test, expect } from '@playwright/test';

test.describe('Application Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should load the application and display sidebar', async ({ page }) => {
    // Check that sidebar is visible
    await expect(page.locator('.sidebar')).toBeVisible();
    
    // Check that logo/title is present
    await expect(page.locator('.sidebar__logo-text')).toHaveText('Bob Wallet');
    
    // NEW: Check that sidebar has multiple navigation sections
    await expect(page.locator('.sidebar__section')).toHaveCount(3); // Wallet, Top Level Domains, Miscellaneous
  });

  test('should navigate to Portfolio page by default', async ({ page }) => {
    // Default route redirects to /account
    await expect(page).toHaveURL(/.*account/);
    
    // Check portfolio content is visible
    await expect(page.locator('.account__header')).toBeVisible();
    
    // NEW: Check that balance sections are displayed
    await expect(page.locator('.account__header__section')).toHaveCount(2); // Spendable and Locked balances
  });

  test('should navigate through sidebar links', async ({ page }) => {
    // Navigate to Domain Manager
    await page.click('text=Domain Manager');
    await expect(page).toHaveURL(/.*domain-manager/);
    await expect(page.locator('.domain-manager')).toBeVisible();
    
    // NEW: Verify Domain Manager has action buttons
    await expect(page.locator('.domain-manager__actions wa-button')).toHaveCount(3); // Export, Bulk Transfer, Claim Name
    
    // Navigate to Exchange
    await page.click('text=Exchange');
    await expect(page).toHaveURL(/.*exchange/);
    await expect(page.locator('.exchange')).toBeVisible();
    
    // NEW: Verify Exchange has tab group
    await expect(page.locator('wa-tab-group')).toBeVisible();
    
    // Navigate to Browse Domains
    await page.click('text=Browse Domains');
    await expect(page).toHaveURL(/.*domains/);
    await expect(page.locator('.search-tld')).toBeVisible();
    
    // NEW: Verify search input is present
    await expect(page.locator('.search-tld__header wa-input')).toBeVisible();
  });

  test('should open settings from topbar menu', async ({ page }) => {
    // Click settings icon
    await page.click('.topbar__settings');
    
    // Settings menu should appear
    await expect(page.locator('.settings-menu')).toBeVisible();
    
    // NEW: Verify settings menu has info section and items
    await expect(page.locator('.settings-menu__info')).toBeVisible();
    await expect(page.locator('.settings-menu__items')).toBeVisible();
    
    // Click Settings link
    await page.click('text=Settings');
    
    // Should navigate to settings page
    await expect(page).toHaveURL(/.*settings/);
    await expect(page.locator('wa-tab-group')).toBeVisible();
    
    // NEW: Verify settings has multiple tabs
    await expect(page.locator('wa-tab')).toHaveCount(4); // General, Wallet, Connection, Advanced
  });

  test('should display Web Awesome components', async ({ page }) => {
    // Check for Web Awesome custom elements
    const icons = await page.locator('wa-icon').count();
    expect(icons).toBeGreaterThan(0);
    
    const buttons = await page.locator('wa-button').count();
    expect(buttons).toBeGreaterThan(0);
    
    // NEW: Check for additional Web Awesome components
    const cards = await page.locator('wa-card').count();
    expect(cards).toBeGreaterThan(0); // Action cards on portfolio page
  });

  test('should have functioning topbar search', async ({ page }) => {
    const searchInput = page.locator('.topbar__search wa-input');
    await expect(searchInput).toBeVisible();
    
    // NEW: Check topbar has sync status indicator
    await expect(page.locator('.topbar__sync-status')).toBeVisible();
  });

  test('should show sidebar footer with blockchain info', async ({ page }) => {
    await expect(page.locator('.sidebar__footer')).toBeVisible();
    await expect(page.locator('.sidebar__footer__title').first()).toContainText('Current Height');
    
    // NEW: Check that footer has two rows (height and hash)
    await expect(page.locator('.sidebar__footer__row')).toHaveCount(2);
  });

  test('should navigate to all main sections', async ({ page }) => {
    const sections = [
      { link: 'Portfolio', url: 'account', selector: '.account' },
      { link: 'Send', url: 'send', selector: '.account' },
      { link: 'Receive', url: 'receive', selector: '.account' },
      { link: 'Domain Manager', url: 'domain-manager', selector: '.domain-manager' },
      { link: 'Your Bids', url: 'bids', selector: '.account' },
      { link: 'Watching', url: 'watching', selector: '.account' },
      { link: 'Exchange', url: 'exchange', selector: '.exchange' },
    ];

    for (const section of sections) {
      await page.click(`text=${section.link}`);
      await expect(page).toHaveURL(new RegExp(section.url));
      await expect(page.locator(section.selector)).toBeVisible();
      
      // NEW: Verify sidebar remains visible on all pages
      await expect(page.locator('.sidebar')).toBeVisible();
      
      // NEW: Verify topbar remains visible on all pages
      await expect(page.locator('.topbar')).toBeVisible();
    }
  });
});
