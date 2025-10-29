# Testing Guide

This document describes the testing infrastructure and how to run tests for the lthnDNS Angular web application.

## Test Infrastructure

The application has both **unit tests** (Karma/Jasmine) and **end-to-end tests** (Playwright).

### Unit Tests (Karma/Jasmine)

Unit tests verify individual components, services, and functionality in isolation.

**Framework:** Karma + Jasmine + ChromeHeadless

**Test Files:**
- `src/app/app.component.spec.ts` - Main app component tests (sidebar, topbar, settings menu)
- `src/app/pages/home/home.page.spec.ts` - Home page tests (balance display, action cards, transactions)
- `src/app/pages/settings/settings.page.spec.ts` - Settings page tests (tabs, file dialogs, services)
- `src/app/pages/domain-manager/domain-manager.page.spec.ts` - Domain manager tests (search, empty state)
- `src/app/pages/exchange/exchange.page.spec.ts` - Exchange page tests (tabs, empty states)

**Configuration:** `karma.conf.js`

### End-to-End Tests (Playwright)

E2E tests verify complete user workflows across the application.

**Framework:** Playwright (Chromium)

**Test Files:**
- `e2e/navigation.spec.ts` - Navigation flow tests (sidebar links, routing, settings menu, Web Awesome components)

**Configuration:** `playwright.config.ts`

## Running Tests

### Unit Tests

Run all unit tests in watch mode:
```bash
npm test
```

Run unit tests in headless mode (single run):
```bash
npm run test:headless
```

Run unit tests with coverage for CI:
```bash
npm run test:ci
```

### End-to-End Tests

Run e2e tests in headless mode:
```bash
npm run e2e
```

Run e2e tests in headed mode (visible browser):
```bash
npm run e2e:headed
```

Run e2e tests with UI mode (interactive):
```bash
npm run e2e:ui
```

## Test Coverage

Current test coverage includes:

### Components
- ✅ AppComponent (sidebar, topbar, settings menu, navigation)
- ✅ HomePage (balance sections, action cards, transaction history)
- ✅ SettingsPage (tabs, file operations, locale management)
- ✅ DomainManagerPage (search, empty state, table display)
- ✅ ExchangePage (tabs, empty states for listings/fills/auctions)

### Services
- ✅ FileDialogService (mocked in tests)
- ✅ ClipboardService (mocked in tests)

### E2E Flows
- ✅ Application loads and displays sidebar
- ✅ Navigation through all main sections
- ✅ Settings menu functionality
- ✅ Web Awesome components render correctly
- ✅ Routing works correctly

## Test Strategy

### Unit Tests
- Test component creation and initialization
- Test template rendering and DOM structure
- Test component methods and state changes
- Test service interactions (mocked)
- Test user interactions (clicks, form inputs)

### E2E Tests
- Test complete user workflows
- Test navigation between pages
- Test UI component visibility and interactions
- Test routing and URL changes
- Verify Web Awesome custom elements work

## Adding New Tests

### Creating a Unit Test

1. Create a `.spec.ts` file next to the component:
```typescript
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { YourComponent } from './your.component';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

describe('YourComponent', () => {
  let component: YourComponent;
  let fixture: ComponentFixture<YourComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [YourComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(YourComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
```

2. Use `CUSTOM_ELEMENTS_SCHEMA` to allow Web Awesome components in tests

### Creating an E2E Test

1. Create a `.spec.ts` file in the `e2e/` directory:
```typescript
import { test, expect } from '@playwright/test';

test.describe('Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should do something', async ({ page }) => {
    await page.click('text=Button Label');
    await expect(page).toHaveURL(/.*expected-url/);
  });
});
```

## CI/CD Integration

For continuous integration, use:
```bash
npm run test:ci && npm run e2e
```

This runs:
1. Unit tests in headless Chrome with coverage
2. E2E tests in headless Chromium

## Debugging Tests

### Unit Tests
- Remove `--watch=false` to keep Karma running
- Use `fdescribe` or `fit` to focus on specific tests
- Check browser console in Karma's debug runner

### E2E Tests
- Use `npm run e2e:headed` to see browser
- Use `npm run e2e:ui` for interactive debugging
- Add `await page.pause()` to pause execution
- Screenshots are saved on failure in `test-results/`

## Test Best Practices

1. **Isolation**: Each test should be independent
2. **Arrange-Act-Assert**: Structure tests clearly
3. **Descriptive names**: Use clear test descriptions
4. **Mock external dependencies**: Don't rely on real backends
5. **Test user behavior**: Focus on what users see/do
6. **Keep tests fast**: Unit tests should run in milliseconds

## Known Issues

- Web Awesome custom elements require `CUSTOM_ELEMENTS_SCHEMA` in tests
- Some translation pipes may need `TranslateModule` imported in test configuration
- E2E tests require the dev server to be running (handled automatically by Playwright config)

## Next Steps

- Add more E2E tests for user workflows (search, domain management)
- Add tests for service implementations
- Add visual regression tests
- Set up test coverage thresholds
- Add performance tests
