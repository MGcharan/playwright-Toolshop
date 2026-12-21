# 🛒 Playwright-Toolshop | E-Commerce Automation Testing

End-to-end automation test suite for [Practice Software Testing - Toolshop](https://practicesoftwaretesting.com) built with **Playwright + TypeScript**.

This project covers UI testing, API testing, Page Object Model (POM), fixtures, network mocking, and CI/CD with GitHub Actions.

---

## 🛠 Tech Stack

- **Framework:** Playwright
- **Language:** TypeScript
- **Design Pattern:** Page Object Model (POM)
- **CI/CD:** GitHub Actions
- **Browser:** Chromium (headless)
- **Test Data:** Dynamic fixtures with `generateUser()`

---

## 📋 Test Cases (15 Total)

### 🔐 Authentication (Serial)

| TC# | Test Case | Type |
|-----|-----------|------|
| TC001 | Register new user with unique email | UI |
| TC002 | Register with existing email (negative) | UI |
| TC003 | Login with valid credentials | UI |
| TC004 | Login with invalid password (negative) | UI |

### 🔍 Product Search & Checkout (Serial)

| TC# | Test Case | Type |
|-----|-----------|------|
| TC005 | Search product by keyword | UI |
| TC006 | Add product to cart | UI |
| TC007 | Verify cart items and quantity | UI |
| TC008 | Checkout - Login step | UI |
| TC009 | Complete payment and place order | UI |

### 🌐 API Testing & Mocking (Serial)

| TC# | Test Case | Type |
|-----|-----------|------|
| TC010 | GET all products - verify status 200 | API |
| TC011 | GET single product by ID | API |
| TC012 | POST register new user - verify status 201 | API |
| TC013 | POST add product to cart (authenticated) | API |
| TC014 | Mock API - empty product list | Mock |
| TC015 | Mock API - abort image loading | Mock |

---

## 📁 Project Structure

```
playwright-Toolshop/
├── tests/
│   ├── Register.spec.ts        # TC001-TC009 (Auth + Checkout)
│   └── api.spec.ts             # TC010-TC015 (API + Mocking)
├── pages/
│   └── LoginPage.ts            # Page Object Model
├── test-data/
│   └── users.ts                # Test fixtures (generateUser)
├── .github/
│   └── workflows/
│       └── playwright.yml      # CI/CD pipeline
├── playwright.config.ts        # Playwright configuration
├── package.json
└── README.md
```

---

## ⚙️ Configuration Highlights

```typescript
// playwright.config.ts
{
  testIdAttribute: 'data-test',    // Custom test ID attribute
  baseURL: 'https://practicesoftwaretesting.com',
  headless: true,                   // For CI/CD
  navigationTimeout: 60000,
  screenshot: 'only-on-failure',
  trace: 'on-first-retry',
}
```

---

## 🚀 How to Run

```bash
# Clone the repo
git clone https://github.com/MGcharan/playwright-Toolshop.git
cd playwright-Toolshop

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install --with-deps

# Run all tests
npx playwright test

# Run with UI mode
npx playwright test --ui

# Run specific test file
npx playwright test tests/Register.spec.ts
npx playwright test tests/api.spec.ts

# View HTML report
npx playwright show-report
```

---

## 🔄 CI/CD Pipeline

GitHub Actions runs automatically on every push to `main` branch.

- ✅ Installs Node.js 18
- ✅ Installs dependencies (`npm ci`)
- ✅ Installs Playwright browsers
- ✅ Runs all tests in headless mode
- ✅ Uploads test report as artifact

**Pipeline Status:** ![Playwright Tests](https://github.com/MGcharan/playwright-Toolshop/actions/workflows/playwright.yml/badge.svg)

---

## 📚 Key Concepts Covered

| Concept | Implementation |
|---------|---------------|
| **Page Object Model** | `pages/LoginPage.ts` - Locators + Actions separated |
| **Fixtures** | `test-data/users.ts` - Random user data with `generateUser()` |
| **Serial Execution** | `test.describe.serial()` for dependent test flows |
| **API Testing** | `request` fixture for GET, POST with auth headers |
| **Network Mocking** | `page.route()` with `fulfill()` and `abort()` |
| **Custom Test ID** | `testIdAttribute: 'data-test'` in config |
| **Assertions** | `toBeVisible()`, `toHaveURL()`, `toBeTruthy()`, `toContainText()` |
| **Waits** | `waitForURL()`, `waitForLoadState()` - no `waitForTimeout` |

---

## 👨‍💻 Author

**Giri Charan M**
- GitHub: [@MGcharan](https://github.com/MGcharan)
- Role: QA Automation Engineer
- Tools: Playwright | Cypress | TypeScript | JavaScript

---

## 📄 License

This project is for learning and portfolio purposes.