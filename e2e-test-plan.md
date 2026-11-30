# End-to-End Test Plan: Login Application

## Test Objective
Verify complete functionality of the login application including theme toggle, form validation, SSO integration, and navigation flows.

## Test Environment
- **Application URL**: http://127.0.0.1:41000/
- **Browser**: Chromium (headless)
- **Test Framework**: Playwright via sandbox_browse
- **Date**: 2026-11-30

## Test Scenarios

### 1. Initial Page Load
**Objective**: Verify the login page loads correctly with all components visible

**Steps**:
1. Navigate to the application URL
2. Verify page title is present
3. Check all form elements are rendered:
   - Email/username input field
   - Password input field
   - Login button
   - SSO buttons (Google, Microsoft)
   - Theme toggle button
4. Verify default theme (light mode)
5. Check no console errors

**Expected Results**:
- Page loads successfully (HTTP 200)
- All UI components are visible and styled
- No JavaScript errors in console
- Default theme is light mode

---

### 2. Theme Toggle Functionality
**Objective**: Verify theme toggle switches between light and dark modes with persistence

**Test 2a: Toggle to Dark Mode**
**Steps**:
1. Load page in light mode
2. Click theme toggle button
3. Verify dark mode is applied
4. Check CSS variables are updated
5. Verify no console errors

**Expected Results**:
- Background changes to dark color
- Text changes to light color
- Theme toggle icon updates
- localStorage stores theme preference

**Test 2b: Theme Persistence**
**Steps**:
1. Set theme to dark mode
2. Reload the page
3. Verify dark mode persists

**Expected Results**:
- Page loads in dark mode
- localStorage value is read correctly
- Theme matches previous selection

**Test 2c: Toggle Back to Light Mode**
**Steps**:
1. From dark mode, click theme toggle
2. Verify light mode is applied
3. Reload page
4. Verify light mode persists

**Expected Results**:
- Theme switches to light mode
- localStorage is updated
- Persistence works for light mode

---

### 3. Form Validation
**Objective**: Verify input validation works correctly for empty and invalid inputs

**Test 3a: Empty Form Submission**
**Steps**:
1. Load page
2. Click login button without entering credentials
3. Verify validation messages appear

**Expected Results**:
- Form does not submit
- Error messages displayed for required fields
- No navigation occurs
- Form remains on screen

**Test 3b: Invalid Email Format**
**Steps**:
1. Enter invalid email (e.g., "notanemail")
2. Enter valid password
3. Click login button
4. Verify email validation error

**Expected Results**:
- Email format validation triggers
- Error message indicates invalid email
- Form does not submit

**Test 3c: Password Requirements**
**Steps**:
1. Enter valid email
2. Enter short/invalid password
3. Click login button
4. Verify password validation

**Expected Results**:
- Password validation triggers if requirements exist
- Appropriate error message shown

---

### 4. Login Flow - Invalid Credentials
**Objective**: Verify error handling for incorrect login credentials

**Steps**:
1. Enter valid email format (e.g., "test@example.com")
2. Enter password (e.g., "wrongpassword")
3. Click login button
4. Verify error message appears
5. Check form remains accessible

**Expected Results**:
- Login attempt is made
- Error message displayed: "Invalid credentials" or similar
- Form fields remain filled (email) or cleared (password)
- User can retry login
- No navigation occurs

---

### 5. Login Flow - Valid Credentials
**Objective**: Verify successful login with correct credentials

**Steps**:
1. Enter valid credentials:
   - Email: "user@example.com" or test account
   - Password: "password123" or test password
2. Click login button
3. Verify successful login
4. Check navigation to dashboard/home page

**Expected Results**:
- Login succeeds
- Success message or loading indicator appears
- Navigation to authenticated page occurs
- URL changes to dashboard/home
- User session is established

---

### 6. SSO Button Functionality
**Objective**: Verify SSO buttons are present and clickable

**Test 6a: Google SSO Button**
**Steps**:
1. Locate Google SSO button
2. Verify button is visible and styled
3. Click Google SSO button
4. Verify appropriate action (redirect or popup)

**Expected Results**:
- Google button is visible with correct branding
- Button is clickable
- Clicking initiates OAuth flow or shows appropriate message

**Test 6b: Microsoft SSO Button**
**Steps**:
1. Locate Microsoft SSO button
2. Verify button is visible and styled
3. Click Microsoft SSO button
4. Verify appropriate action

**Expected Results**:
- Microsoft button is visible with correct branding
- Button is clickable
- Clicking initiates OAuth flow or shows appropriate message

---

### 7. Accessibility & Responsiveness
**Objective**: Verify the application is accessible and responsive

**Test 7a: Keyboard Navigation**
**Steps**:
1. Load page
2. Use Tab key to navigate through form elements
3. Verify focus indicators are visible
4. Submit form using Enter key

**Expected Results**:
- All interactive elements are keyboard accessible
- Focus indicators are clearly visible
- Form can be submitted via keyboard

**Test 7b: Mobile Viewport**
**Steps**:
1. Load page with mobile viewport (375x667)
2. Verify layout adapts correctly
3. Test all functionality on mobile size

**Expected Results**:
- Layout is responsive
- All elements are accessible
- No horizontal scrolling
- Touch targets are appropriately sized

---

### 8. Contact Form (if integrated)
**Objective**: Verify contact form functionality if present

**Steps**:
1. Locate contact form or link
2. Fill in contact form fields
3. Submit form
4. Verify submission handling

**Expected Results**:
- Contact form is accessible
- Validation works correctly
- Submission shows success/error message

---

## Test Data

### Valid Credentials
- Email: `user@example.com`, `admin@test.com`
- Password: `password123`, `Test@1234`

### Invalid Credentials
- Email: `wrong@example.com`
- Password: `wrongpassword`

### Invalid Formats
- Email: `notanemail`, `test@`, `@example.com`
- Password: `123` (too short), `` (empty)

---

## Success Criteria

✅ All test scenarios pass without errors
✅ Theme toggle works and persists across page reloads
✅ Form validation prevents invalid submissions
✅ Error messages are clear and helpful
✅ Valid login navigates to authenticated page
✅ SSO buttons are functional
✅ No console errors during normal operation
✅ Application is styled correctly in both themes
✅ Responsive design works on mobile and desktop

---

## Test Execution Notes

- Each test should capture screenshots for visual verification
- Console errors should be logged and reported
- Failed network requests should be documented
- Test execution time should be reasonable (<30s per scenario)
- Tests should be idempotent and can run in any order

---

## Defect Reporting Template

**Defect ID**: [Auto-generated]
**Test Scenario**: [Scenario number and name]
**Severity**: Critical | High | Medium | Low
**Description**: [What went wrong]
**Steps to Reproduce**: [Exact steps]
**Expected Result**: [What should happen]
**Actual Result**: [What actually happened]
**Screenshots**: [Attach relevant screenshots]
**Console Errors**: [Any JavaScript errors]
**Environment**: [Browser, OS, viewport size]
