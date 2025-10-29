# Test Execution Fix

## Issue
Playwright was attempting to execute Karma/Jasmine unit test files from the `src/` directory, causing errors:
- `ReferenceError: describe is not defined` in unit test files
- `test.describe() was not expected to be called` errors
- Both test frameworks conflicting when trying to run tests

## Root Cause
Playwright's test discovery was scanning beyond the configured `testDir` and picking up `.spec.ts` files from the `src/` directory, which are meant to be run by Karma/Jasmine, not Playwright.

## Solution
Updated `playwright.config.ts` with explicit exclusion:

```typescript
export default defineConfig({
  testDir: './e2e',           // E2E tests location
  testMatch: '**/*.spec.ts',  // Test file pattern
  testIgnore: '**/src/**',    // Explicitly ignore src/ directory
  // ... rest of config
});
```

## Test Framework Separation

### Unit Tests (Karma/Jasmine)
- **Location**: `src/**/*.spec.ts`
- **Framework**: Karma + Jasmine + ChromeHeadless
- **Commands**:
  ```bash
  npm test              # Watch mode
  npm run test:headless # Single run, no coverage
  npm run test:ci       # Single run with coverage
  ```

### E2E Tests (Playwright)
- **Location**: `e2e/**/*.spec.ts`
- **Framework**: Playwright + Chromium
- **Commands**:
  ```bash
  npm run e2e         # Headless mode
  npm run e2e:headed  # Visible browser
  npm run e2e:ui      # Interactive UI mode
  ```

## Running Tests

**Run unit tests only:**
```bash
npm run test:headless
```

**Run e2e tests only:**
```bash
npm run e2e
```

**Run all tests (CI):**
```bash
npm run test:ci && npm run e2e
```

## Key Points
1. Never mix test commands - unit tests use `ng test`, e2e tests use `playwright test`
2. Unit tests require Karma/Jasmine setup with `describe`, `it`, `expect` from Jasmine
3. E2E tests use Playwright's `test`, `expect` API
4. The `testIgnore` pattern ensures complete separation
