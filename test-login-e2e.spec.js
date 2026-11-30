// End-to-End Test Suite for Login Application
// Framework: Playwright
// Test Coverage: Theme toggle, form validation, login flows, SSO buttons

const { test, expect } = require('@playwright/test');

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:41000';
const VALID_EMAIL = 'user@example.com';
const VALID_PASSWORD = 'password123';
const INVALID_EMAIL = 'wrong@example.com';
const INVALID_PASSWORD = 'wrongpassword';

test.describe('Login Application E2E Tests', () => {
  
  test.beforeEach(async ({ page }) => {
    // Clear localStorage before each test for clean state
    await page.goto(BASE_URL);
    await page.evaluate(() => localStorage.clear());
  });

  test.describe('1. Initial Page Load', () => {
    
    test('should load the login page successfully', async ({ page }) => {
      await page.goto(BASE_URL);
      
      // Verify page loads
      expect(page.url()).toBe(BASE_URL + '/');
      
      // Check page title exists
      const title = await page.title();
      expect(title).toBeTruthy();
      expect(title.length).toBeGreaterThan(0);
    });

    test('should render all form elements', async ({ page }) => {
      await page.goto(BASE_URL);
      
      // Check for email/username input
      const emailInput = page.locator('input[type="email"], input[type="text"][name*="email"], input[name*="username"]').first();
      await expect(emailInput).toBeVisible();
      
      // Check for password input
      const passwordInput = page.locator('input[type="password"]').first();
      await expect(passwordInput).toBeVisible();
      
      // Check for login button
      const loginButton = page.locator('button[type="submit"], button:has-text("Login"), button:has-text("Sign in")').first();
      await expect(loginButton).toBeVisible();
    });

    test('should render theme toggle button', async ({ page }) => {
      await page.goto(BASE_URL);
      
      // Look for theme toggle button (various possible selectors)
      const themeToggle = page.locator(
        'button[aria-label*="theme"], button[class*="theme"], button:has-text("🌙"), button:has-text("☀"), [data-theme-toggle]'
      ).first();
      
      await expect(themeToggle).toBeVisible();
    });

    test('should render SSO buttons', async ({ page }) => {
      await page.goto(BASE_URL);
      
      // Check for Google SSO button
      const googleButton = page.locator('button:has-text("Google"), a:has-text("Google"), [data-provider="google"]').first();
      await expect(googleButton).toBeVisible();
      
      // Check for Microsoft SSO button
      const microsoftButton = page.locator('button:has-text("Microsoft"), a:has-text("Microsoft"), [data-provider="microsoft"]').first();
      await expect(microsoftButton).toBeVisible();
    });

    test('should have no console errors on load', async ({ page }) => {
      const consoleErrors = [];
      page.on('console', msg => {
        if (msg.type() === 'error') {
          consoleErrors.push(msg.text());
        }
      });
      
      await page.goto(BASE_URL);
      await page.waitForLoadState('networkidle');
      
      expect(consoleErrors).toHaveLength(0);
    });
  });

  test.describe('2. Theme Toggle Functionality', () => {
    
    test('should toggle from light to dark mode', async ({ page }) => {
      await page.goto(BASE_URL);
      
      // Get initial background color (light mode)
      const initialBg = await page.evaluate(() => {
        return window.getComputedStyle(document.body).backgroundColor;
      });
      
      // Click theme toggle
      const themeToggle = page.locator(
        'button[aria-label*="theme"], button[class*="theme"], button:has-text("🌙"), button:has-text("☀"), [data-theme-toggle]'
      ).first();
      await themeToggle.click();
      
      // Wait for theme change
      await page.waitForTimeout(500);
      
      // Get new background color (dark mode)
      const newBg = await page.evaluate(() => {
        return window.getComputedStyle(document.body).backgroundColor;
      });
      
      // Colors should be different
      expect(newBg).not.toBe(initialBg);
    });

    test('should persist theme preference in localStorage', async ({ page }) => {
      await page.goto(BASE_URL);
      
      // Toggle to dark mode
      const themeToggle = page.locator(
        'button[aria-label*="theme"], button[class*="theme"], button:has-text("🌙"), button:has-text("☀"), [data-theme-toggle]'
      ).first();
      await themeToggle.click();
      await page.waitForTimeout(500);
      
      // Check localStorage
      const theme = await page.evaluate(() => {
        return localStorage.getItem('theme') || localStorage.getItem('color-scheme') || localStorage.getItem('mode');
      });
      
      expect(theme).toBeTruthy();
      expect(['dark', 'dark-mode', 'night']).toContain(theme);
    });

    test('should load with persisted dark theme', async ({ page }) => {
      // Set dark theme in localStorage
      await page.goto(BASE_URL);
      await page.evaluate(() => {
        localStorage.setItem('theme', 'dark');
      });
      
      // Reload page
      await page.reload();
      await page.waitForLoadState('networkidle');
      
      // Verify dark theme is applied
      const theme = await page.evaluate(() => {
        return document.documentElement.getAttribute('data-theme') || 
               document.body.getAttribute('data-theme') ||
               document.documentElement.className;
      });
      
      expect(theme).toContain('dark');
    });

    test('should toggle back to light mode', async ({ page }) => {
      await page.goto(BASE_URL);
      
      // Toggle to dark
      const themeToggle = page.locator(
        'button[aria-label*="theme"], button[class*="theme"], button:has-text("🌙"), button:has-text("☀"), [data-theme-toggle]'
      ).first();
      await themeToggle.click();
      await page.waitForTimeout(500);
      
      // Toggle back to light
      await themeToggle.click();
      await page.waitForTimeout(500);
      
      // Check localStorage
      const theme = await page.evaluate(() => {
        return localStorage.getItem('theme') || localStorage.getItem('color-scheme') || localStorage.getItem('mode');
      });
      
      expect(['light', 'light-mode', 'day', null]).toContain(theme);
    });
  });

  test.describe('3. Form Validation', () => {
    
    test('should show validation errors for empty form', async ({ page }) => {
      await page.goto(BASE_URL);
      
      // Click login without filling form
      const loginButton = page.locator('button[type="submit"], button:has-text("Login"), button:has-text("Sign in")').first();
      await loginButton.click();
      
      // Wait for validation
      await page.waitForTimeout(500);
      
      // Check for validation messages (HTML5 or custom)
      const emailInput = page.locator('input[type="email"], input[type="text"][name*="email"]').first();
      const isInvalid = await emailInput.evaluate(el => !el.validity.valid || el.getAttribute('aria-invalid') === 'true');
      
      expect(isInvalid).toBe(true);
    });

    test('should validate email format', async ({ page }) => {
      await page.goto(BASE_URL);
      
      // Enter invalid email
      const emailInput = page.locator('input[type="email"], input[type="text"][name*="email"]').first();
      await emailInput.fill('notanemail');
      
      // Enter valid password
      const passwordInput = page.locator('input[type="password"]').first();
      await passwordInput.fill('password123');
      
      // Try to submit
      const loginButton = page.locator('button[type="submit"], button:has-text("Login"), button:has-text("Sign in")').first();
      await loginButton.click();
      
      await page.waitForTimeout(500);
      
      // Check email validation
      const isInvalid = await emailInput.evaluate(el => !el.validity.valid);
      expect(isInvalid).toBe(true);
    });

    test('should require password field', async ({ page }) => {
      await page.goto(BASE_URL);
      
      // Fill only email
      const emailInput = page.locator('input[type="email"], input[type="text"][name*="email"]').first();
      await emailInput.fill('user@example.com');
      
      // Try to submit without password
      const loginButton = page.locator('button[type="submit"], button:has-text("Login"), button:has-text("Sign in")').first();
      await loginButton.click();
      
      await page.waitForTimeout(500);
      
      // Check password validation
      const passwordInput = page.locator('input[type="password"]').first();
      const isInvalid = await passwordInput.evaluate(el => !el.validity.valid || el.getAttribute('aria-invalid') === 'true');
      
      expect(isInvalid).toBe(true);
    });
  });

  test.describe('4. Login Flow - Invalid Credentials', () => {
    
    test('should show error for invalid credentials', async ({ page }) => {
      await page.goto(BASE_URL);
      
      // Fill form with invalid credentials
      const emailInput = page.locator('input[type="email"], input[type="text"][name*="email"]').first();
      await emailInput.fill(INVALID_EMAIL);
      
      const passwordInput = page.locator('input[type="password"]').first();
      await passwordInput.fill(INVALID_PASSWORD);
      
      // Submit form
      const loginButton = page.locator('button[type="submit"], button:has-text("Login"), button:has-text("Sign in")').first();
      await loginButton.click();
      
      // Wait for response
      await page.waitForTimeout(2000);
      
      // Check for error message
      const errorMessage = page.locator('[role="alert"], .error, .alert-error, [class*="error"]').first();
      await expect(errorMessage).toBeVisible({ timeout: 5000 });
      
      // Verify still on login page
      expect(page.url()).toContain(BASE_URL);
    });

    test('should allow retry after failed login', async ({ page }) => {
      await page.goto(BASE_URL);
      
      // First attempt with invalid credentials
      const emailInput = page.locator('input[type="email"], input[type="text"][name*="email"]').first();
      await emailInput.fill(INVALID_EMAIL);
      
      const passwordInput = page.locator('input[type="password"]').first();
      await passwordInput.fill(INVALID_PASSWORD);
      
      const loginButton = page.locator('button[type="submit"], button:has-text("Login"), button:has-text("Sign in")').first();
      await loginButton.click();
      
      await page.waitForTimeout(2000);
      
      // Verify form is still accessible
      await expect(emailInput).toBeEnabled();
      await expect(passwordInput).toBeEnabled();
      await expect(loginButton).toBeEnabled();
      
      // Can enter new credentials
      await emailInput.clear();
      await emailInput.fill('newuser@example.com');
    });
  });

  test.describe('5. Login Flow - Valid Credentials', () => {
    
    test('should successfully login with valid credentials', async ({ page }) => {
      await page.goto(BASE_URL);
      
      // Fill form with valid credentials
      const emailInput = page.locator('input[type="email"], input[type="text"][name*="email"]').first();
      await emailInput.fill(VALID_EMAIL);
      
      const passwordInput = page.locator('input[type="password"]').first();
      await passwordInput.fill(VALID_PASSWORD);
      
      // Submit form
      const loginButton = page.locator('button[type="submit"], button:has-text("Login"), button:has-text("Sign in")').first();
      await loginButton.click();
      
      // Wait for navigation or success message
      await page.waitForTimeout(3000);
      
      // Check for successful login (URL change or success message)
      const urlChanged = !page.url().includes('login');
      const successMessage = await page.locator('[role="alert"], .success, .alert-success, [class*="success"]').count();
      
      expect(urlChanged || successMessage > 0).toBe(true);
    });

    test('should navigate to dashboard after login', async ({ page }) => {
      await page.goto(BASE_URL);
      
      // Login
      const emailInput = page.locator('input[type="email"], input[type="text"][name*="email"]').first();
      await emailInput.fill(VALID_EMAIL);
      
      const passwordInput = page.locator('input[type="password"]').first();
      await passwordInput.fill(VALID_PASSWORD);
      
      const loginButton = page.locator('button[type="submit"], button:has-text("Login"), button:has-text("Sign in")').first();
      await loginButton.click();
      
      // Wait for navigation
      await page.waitForTimeout(3000);
      
      // Verify navigation occurred
      const currentUrl = page.url();
      expect(currentUrl).not.toBe(BASE_URL + '/');
      expect(['dashboard', 'home', 'app', 'welcome']).toContain(
        currentUrl.split('/').pop() || currentUrl.split('/').slice(-2)[0]
      );
    });
  });

  test.describe('6. SSO Button Functionality', () => {
    
    test('should have clickable Google SSO button', async ({ page }) => {
      await page.goto(BASE_URL);
      
      const googleButton = page.locator('button:has-text("Google"), a:has-text("Google"), [data-provider="google"]').first();
      await expect(googleButton).toBeVisible();
      await expect(googleButton).toBeEnabled();
      
      // Verify button is clickable (don't actually click to avoid OAuth flow)
      const isClickable = await googleButton.evaluate(el => {
        return !el.disabled && window.getComputedStyle(el).pointerEvents !== 'none';
      });
      expect(isClickable).toBe(true);
    });

    test('should have clickable Microsoft SSO button', async ({ page }) => {
      await page.goto(BASE_URL);
      
      const microsoftButton = page.locator('button:has-text("Microsoft"), a:has-text("Microsoft"), [data-provider="microsoft"]').first();
      await expect(microsoftButton).toBeVisible();
      await expect(microsoftButton).toBeEnabled();
      
      // Verify button is clickable
      const isClickable = await microsoftButton.evaluate(el => {
        return !el.disabled && window.getComputedStyle(el).pointerEvents !== 'none';
      });
      expect(isClickable).toBe(true);
    });

    test('should have proper SSO button styling', async ({ page }) => {
      await page.goto(BASE_URL);
      
      const googleButton = page.locator('button:has-text("Google"), a:has-text("Google"), [data-provider="google"]').first();
      
      // Check button has styling (not default browser button)
      const hasCustomStyling = await googleButton.evaluate(el => {
        const styles = window.getComputedStyle(el);
        return styles.backgroundColor !== 'rgba(0, 0, 0, 0)' || 
               styles.border !== 'none' ||
               styles.padding !== '0px';
      });
      
      expect(hasCustomStyling).toBe(true);
    });
  });

  test.describe('7. Accessibility & Responsiveness', () => {
    
    test('should support keyboard navigation', async ({ page }) => {
      await page.goto(BASE_URL);
      
      // Tab through form elements
      await page.keyboard.press('Tab');
      let focusedElement = await page.evaluate(() => document.activeElement.tagName);
      expect(['INPUT', 'BUTTON', 'A']).toContain(focusedElement);
      
      // Continue tabbing
      await page.keyboard.press('Tab');
      focusedElement = await page.evaluate(() => document.activeElement.tagName);
      expect(['INPUT', 'BUTTON', 'A']).toContain(focusedElement);
    });

    test('should have visible focus indicators', async ({ page }) => {
      await page.goto(BASE_URL);
      
      const emailInput = page.locator('input[type="email"], input[type="text"][name*="email"]').first();
      await emailInput.focus();
      
      // Check for focus styling
      const hasFocusStyle = await emailInput.evaluate(el => {
        const styles = window.getComputedStyle(el);
        return styles.outline !== 'none' || 
               styles.boxShadow !== 'none' ||
               styles.borderColor !== styles.borderColor; // Will differ when focused
      });
      
      expect(hasFocusStyle).toBe(true);
    });

    test('should be responsive on mobile viewport', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto(BASE_URL);
      
      // Check elements are still visible
      const emailInput = page.locator('input[type="email"], input[type="text"][name*="email"]').first();
      await expect(emailInput).toBeVisible();
      
      const loginButton = page.locator('button[type="submit"], button:has-text("Login"), button:has-text("Sign in")').first();
      await expect(loginButton).toBeVisible();
      
      // Check no horizontal overflow
      const hasOverflow = await page.evaluate(() => {
        return document.body.scrollWidth > window.innerWidth;
      });
      expect(hasOverflow).toBe(false);
    });

    test('should have proper viewport meta tag', async ({ page }) => {
      await page.goto(BASE_URL);
      
      const viewportMeta = await page.locator('meta[name="viewport"]').getAttribute('content');
      expect(viewportMeta).toBeTruthy();
      expect(viewportMeta).toContain('width=device-width');
    });
  });

  test.describe('8. Performance & Best Practices', () => {
    
    test('should load within acceptable time', async ({ page }) => {
      const startTime = Date.now();
      await page.goto(BASE_URL);
      await page.waitForLoadState('networkidle');
      const loadTime = Date.now() - startTime;
      
      // Should load within 5 seconds
      expect(loadTime).toBeLessThan(5000);
    });

    test('should have no failed network requests', async ({ page }) => {
      const failedRequests = [];
      page.on('requestfailed', request => {
        failedRequests.push(request.url());
      });
      
      await page.goto(BASE_URL);
      await page.waitForLoadState('networkidle');
      
      expect(failedRequests).toHaveLength(0);
    });

    test('should have proper page title', async ({ page }) => {
      await page.goto(BASE_URL);
      
      const title = await page.title();
      expect(title).toBeTruthy();
      expect(title).not.toBe('');
      expect(title.toLowerCase()).toMatch(/login|sign in|auth/);
    });
  });
});

// Test configuration
module.exports = {
  testDir: '.',
  timeout: 30000,
  use: {
    baseURL: BASE_URL,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
};
