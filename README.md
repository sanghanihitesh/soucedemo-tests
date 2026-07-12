# saucedemo tests

Playwright + TypeScript tests for https://www.saucedemo.com/

Covers:
- login and logout (a few different sample users, plus the locked out user)
- single item checkout
- multi item checkout

## Setup

```
npm install
npx playwright install chromium
```

## Run

## Useful Commands

| Command                | Purpose                                                   |
|-------------------------|------------------------------------------------------------|
| `npx playwright test`            | Run all tests headlessly (fast, default for pre-commit/MR) |
| `npx playwright test --headed`   | Run with a visible browser window                          |
| `npx playwright test --ui`       | Open Playwright's interactive UI mode                       |

Runs headless by default. Use `npm run test:headed` to watch it in a browser.

After a run, `npm run report` opens the HTML report (shows what passed/failed,
screenshots on failure, etc).

## Notes

- Page objects are in `pages/`, one per screen (login, products, cart, checkout).
- `helpers/data.ts` has the test users and a couple of quick random-data helpers
  for the checkout form, didn't feel like pulling in faker just for a name and a zip.
- Only running Chromium for now to keep things quick. Can add firefox/webkit
  projects in the config later if we need broader coverage.
- Tests don't depend on each other and each one logs in fresh, so they're safe
  to run in parallel.
