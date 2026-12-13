# Playwright TypeScript Automation Framework
### SauceDemo E-Commerce — Built with GitHub Copilot

![CI](https://github.com/anaskhagit/playwright-saucedemo-automation/actions/workflows/playwright.yml/badge.svg)

A production-grade Playwright TypeScript automation framework demonstrating Page Object Model architecture, reusable locators, custom fixtures, and CI/CD integration via GitHub Actions.

Built as part of a professional QA automation portfolio. GitHub Copilot was used throughout development for test generation, code suggestions, and identifying edge cases — demonstrating practical AI-assisted QA engineering.

---

## Framework Architecture

```
playwright-saucedemo-automation/
├── src/
│   ├── locators/          # Centralised element selectors (separate from page logic)
│   │   ├── LoginLocators.ts
│   │   ├── InventoryLocators.ts
│   │   ├── CartLocators.ts
│   │   └── CheckoutLocators.ts
│   ├── pages/             # Page Object Model classes
│   │   ├── LoginPage.ts
│   │   ├── InventoryPage.ts
│   │   ├── CartPage.ts
│   │   └── CheckoutPage.ts
│   └── utils/
│       ├── fixtures.ts    # Custom Playwright fixtures with pre-initialised page objects
│       └── TestData.ts    # Centralised test data and constants
├── tests/                 # Test suites
│   ├── login.spec.ts
│   ├── inventory.spec.ts
│   ├── cart.spec.ts
│   └── checkout.spec.ts
├── .github/
│   └── workflows/
│       └── playwright.yml # CI/CD pipeline — runs on push, PR, and scheduled daily
├── playwright.config.ts   # Multi-browser config with HTML reporting
└── tsconfig.json
```

---

## Key Design Decisions

| Decision | Reason |
|---|---|
| Locators separated from Page Objects | Easier maintenance when selectors change |
| Custom fixtures | Reduces test setup boilerplate, improves readability |
| Centralised TestData.ts | Single source of truth for users, products, error messages |
| GitHub Actions CI | Automated runs on every push and PR |
| Multi-browser config | Chromium, Firefox, WebKit coverage |
| HTML report with artifacts | Visible test evidence for stakeholders |

---

## Test Coverage

| Suite | Tests | Coverage |
|---|---|---|
| Login | 6 | Authentication flows, error states, edge cases |
| Inventory | 9 | Product listing, sorting, cart add/remove, logout |
| Cart | 5 | Item display, count, navigation flows |
| Checkout | 5 | E2E happy path, validation errors, order summary |
| **Total** | **25+** | **Full E2E user journey** |

---

## Getting Started

```bash
# Install dependencies
npm install

# Install browsers
npx playwright install

# Run all tests (headless)
npm test

# Run with browser visible
npm run test:headed

# View HTML report
npm run test:report
```

---

## GitHub Copilot Usage

GitHub Copilot was actively used in this project for:

- **Locator generation** — suggesting `data-test` attribute selectors from page context
- **Page Object methods** — autocompleting typed method signatures
- **Assertion patterns** — suggesting `expect().toHaveText()`, `toBeVisible()`, `toContainText()` patterns
- **Test data structure** — generating typed constants for users, products, error messages
- **Edge case identification** — prompting coverage for missing username, missing password, locked user
- **Fixture patterns** — generating the `test.extend()` pattern for custom page object fixtures

This reflects real-world AI-assisted QA engineering practice — using Copilot as a productivity tool while maintaining full understanding and ownership of the test logic.

---

## Author

**Anas Khan** — Senior QA Engineer | SDET  
10+ years QA automation experience across Healthcare, E-Commerce, and Enterprise domains  

- 📧 khananas_90@yahoo.in  
- 💼 [linkedin.com/in/anaskhanpage](https://linkedin.com/in/anaskhanpage)  
- 🌍 Open to relocation — Europe · UK · UAE

## Test suites

| File | What it checks |
|---|---|
| `tests/login.spec.ts` | Valid login, locked user, wrong or missing credentials |
| `tests/login-users.spec.ts` | Data-driven login for standard, problem and performance users |
| `tests/session.spec.ts` | Protected pages redirect to login when not signed in |
| `tests/inventory.spec.ts` | Product list, add and remove, all 4 sort orders, logout |
| `tests/product-details.spec.ts` | Product detail page, price match, add from detail, back link |
| `tests/cart.spec.ts` | Cart contents, counts, continue shopping, go to checkout |
| `tests/cart-persistence.spec.ts` | Cart after reload, navigation and removals |
| `tests/checkout.spec.ts` | Full checkout and field validation errors |
| `tests/checkout-totals.spec.ts` | Item total, 8% tax and total maths on the summary page |
| `tests/api/api.spec.ts` | REST API checks (GET, POST, PUT, DELETE, 404) with Playwright's request fixture |

## Projects

Desktop Chrome, Firefox and Safari, mobile Chrome (Pixel 7) and mobile Safari (iPhone 14) for the UI suites, and a separate `api` project that runs without a browser.

Run one project: `npx playwright test --project=chromium`
