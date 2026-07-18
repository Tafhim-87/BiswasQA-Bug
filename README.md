# COMPLETE APPLICATION GUIDE - Biswas IT Firm Automation Testing Suite

## 📱 **FULL APPLICATION DOCUMENTATION**

---

# **HOW TO RUN AND OPERATE THIS APPLICATION**

## **🚀 QUICK START GUIDE**

### **Step 1: System Requirements**
```bash
# Required Software
- Node.js (v16 or higher)
- npm (v8 or higher)
- Git
- Chrome/Chromium browser
- 4GB RAM minimum (8GB recommended)
```

### **Step 2: Installation Process**

#### **Windows Users**
```bash
# 1. Open Command Prompt or PowerShell
# 2. Navigate to your project folder
cd C:\Users\YourName\website-automation

# 3. Install dependencies
npm install

# 4. Install Playwright browsers
npm run install:browsers

# If you get permission errors, run as Administrator
```

#### **Mac/Linux Users**
```bash
# 1. Open Terminal
# 2. Navigate to your project folder
cd ~/projects/website-automation

# 3. Install dependencies
npm install

# 4. Install Playwright browsers
npm run install:browsers

# 5. If permission issues occur:
sudo npm run install:browsers
```

### **Step 3: Environment Setup**
```bash
# Create .env file
echo "BASE_URL=https://biswasitfirm.com" > .env
echo "TEST_TIMEOUT=30000" >> .env
echo "HEADLESS=true" >> .env
```

---

## **📋 COMPLETE COMMAND REFERENCE**

### **Basic Commands**
| Command | Description | When to Use |
|---------|-------------|-------------|
| `npm install` | Install all dependencies | First time setup |
| `npm test` | Run all tests | Before committing code |
| `npm test` | Run all tests in headless mode | Daily testing |
| `npm run test:headed` | Run with visible browser | Debugging failures |
| `npm run test:ui` | Run with Playwright UI | Visual test debugging |
| `npm run report` | Generate and open report | After test execution |

### **Bug-Specific Commands**
| Command | Bug Tested | Description |
|---------|-----------|-------------|
| `npm run test:bug01` | Social Media Buttons | Test floating social icons |
| `npm run test:bug02` | Footer Links | Test footer service links |
| `npm run test:bug03` | Portfolio Buttons | Test "View More" buttons |
| `npm run test:bug04` | Digital Marketing Images | Test images and layout |
| `npm run test:bug05` | Video Carousel | Test video carousel |
| `npm run test:bug06` | Content Writing Images | Test image uniqueness |
| `npm run test:bug07` | Consultation Performance | Test page load time |
| `npm run test:bug08` | Mobile Navigation | Test mobile navigation |
| `npm run test:bug09` | Mobile Headings | Test heading alignment |

### **Advanced Commands**
| Command | Description |
|---------|-------------|
| `npm run test:parallel` | Run tests in parallel (faster) |
| `npm run test:chromium` | Run only on Chrome |
| `npm run test:firefox` | Run only on Firefox |
| `npm run test:webkit` | Run only on Safari |
| `npm run test:mobile` | Run only mobile tests |
| `npm run test:smoke` | Run critical tests only |
| `npm run test:debug` | Run in debug mode |
| `npm run codegen` | Record new test script |
| `npm run clean` | Remove test artifacts |

---

## **📖 DETAILED STEP-BY-STEP OPERATION**

### **Scenario 1: First Time User**

```bash
# 1. Open terminal/command prompt
# 2. Clone or create project
mkdir website-automation
cd website-automation

# 3. Copy package.json content (provided above)
# Create package.json file

# 4. Install everything
npm install
npm run install:browsers

# 5. Create test files (copy code from above)
# Create tests/ folder and all .spec.js files

# 6. Run your first test
npm run test:bug01

# 7. View results
# Test will run and show results in terminal
# If tests pass: ✅ All tests passed
# If tests fail: ❌ See error details

# 8. Generate full report
npm test
npm run report
```

### **Scenario 2: Daily Testing Routine**

```bash
# Morning: Run smoke tests (quick check)
npm run test:smoke

# If smoke tests pass, run full suite
npm test

# Check specific bug that was fixed
npm run test:bug03

# Generate report for team
npm run report
```

### **Scenario 3: Debugging Failed Tests**

```bash
# 1. Run test in headed mode (see browser)
npm run test:headed

# 2. Run in debug mode (step through)
npm run test:debug

# 3. Run with UI inspector
npm run test:ui

# 4. Run specific test with trace
npx playwright test tests/bug-03-portfolio-buttons.spec.js --trace on
```

### **Scenario 4: CI/CD Pipeline Operation**

```bash
# In CI environment (GitHub Actions/Jenkins)
# This runs automatically, but you can trigger manually:

# 1. Set CI environment
export CI=true

# 2. Install with CI optimizations
npm ci

# 3. Run tests
npm test

# 4. Results will be in:
# - playwright-report/ (HTML)
# - test-results.json (JSON)
# - test-results/ (screenshots/videos)
```

---

## **📊 UNDERSTANDING TEST RESULTS**

### **Test Output Examples**

#### **✅ SUCCESSFUL TEST**
```bash
Running 5 tests using 1 worker
  ✓ tests/bug-01-social-buttons.spec.js:15 › Bug 01 - Floating Social Media Buttons › should have visible social media buttons with correct links (2.1s)
  ✓ tests/bug-02-footer-links.spec.js:12 › Bug 02 - Footer "Our Services" Links › should have correct href attributes (1.8s)
  ✓ tests/bug-03-portfolio-buttons.spec.js:18 › Bug 03 - Portfolio "View More" Buttons › should find portfolio items (3.2s)
  ✓ tests/bug-04-digital-marketing-images.spec.js:15 › Bug 04 - Digital Marketing Page Images › all images should load (4.5s)
  ✓ tests/bug-05-video-carousel.spec.js:20 › Bug 05 - Video Carousel › video carousel should be present (5.1s)

  5 passed (12.3s)
```

#### **❌ FAILED TEST**
```bash
Running 5 tests using 1 worker
  ✗ tests/bug-01-social-buttons.spec.js:15 › Bug 01 - Floating Social Media Buttons › should have visible social media buttons with correct links (2.1s)

  Error: expect(received).toBe(expected)

  Expected: "https://facebook.com/biswasitfirm"
  Received: ""

  18 |     const href = await button.getAttribute('href');
  19 |     // EXPECTATION: href should point to the correct URL
> 20 |     expect(href).toBe(link.expectedUrl);
     |                  ^
  21 |   }
  22 | });

  Screenshots: test-results/bug-01-social-buttons-failed-1.png
  Video: test-results/bug-01-social-buttons-failed-1.webm
  Trace: test-results/bug-01-social-buttons-failed-1.zip
```

### **Test Report Understanding**

```bash
# Open HTML report
npm run report

# Report shows:
# 1. Summary: Pass/Fail/Skipped counts
# 2. Each test with duration
# 3. Failures with stack traces
# 4. Screenshots on failure
# 5. Video recordings
# 6. Network logs
# 7. Console logs
```

---

## **🛠️ TROUBLESHOOTING GUIDE**

### **Common Issues and Solutions**

#### **Issue 1: "Playwright not found"**
```bash
# Solution
npm install @playwright/test
npx playwright install
```

#### **Issue 2: "Tests timing out"**
```bash
# Increase timeout in playwright.config.js
timeout: 60000,  # Increase from 30000

# Or run with increased timeout
npx playwright test --timeout=60000
```

#### **Issue 3: "Browser not launching"**
```bash
# Reinstall browsers
npx playwright install --force

# Check if browsers are installed
npx playwright install --list
```

#### **Issue 4: "Permission denied" (Linux/Mac)**
```bash
# Fix permissions
sudo chown -R $(whoami) ~/.cache/ms-playwright/
npm run install:browsers
```

#### **Issue 5: "Tests failing on CI"**
```bash
# Use CI-specific configuration
export CI=true
export PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1
npm ci
npx playwright install --with-deps
npm test
```

#### **Issue 6: "Slow test execution"**
```bash
# Run in parallel
npm run test:parallel

# Run only needed tests
npm run test:bug01

# Use fewer browsers
npx playwright test --project=chromium
```

---

## **📁 FILE STRUCTURE EXPLANATION**

```
website-automation/
│
├── 📄 package.json              # Project configuration and dependencies
├── 📄 playwright.config.js      # Playwright test configuration
├── 📄 .env.example              # Environment variables template
├── 📄 .gitignore                # Git ignore rules
│
├── 📄 README.md                 # Main documentation
├── 📄 SETUP-GUIDE.md            # Detailed setup instructions
├── 📄 BUG-FIX-GUIDE.md          # Bug fixing guide
│
├── 📁 fixtures/                 # Test data
│   └── 📄 test-data.js          # URLs and test data
│
├── 📁 tests/                    # All test files
│   ├── 📄 bug-01-social-buttons.spec.js
│   ├── 📄 bug-02-footer-links.spec.js
│   ├── 📄 bug-03-portfolio-buttons.spec.js
│   ├── 📄 bug-04-digital-marketing-images.spec.js
│   ├── 📄 bug-05-video-carousel.spec.js
│   ├── 📄 bug-06-content-writing-images.spec.js
│   ├── 📄 bug-07-consultation-performance.spec.js
│   ├── 📄 bug-08-mobile-navigation.spec.js
│   └── 📄 bug-09-mobile-headings.spec.js
│
├── 📁 utils/                    # Helper functions
│   └── 📄 helpers.js            # Utility functions
│
├── 📁 .github/                  # GitHub Actions
│   └── 📁 workflows/
│       └── 📄 playwright.yml    # CI/CD pipeline
│
└── 📁 test-results/             # Generated test results
    ├── 📁 playwright-report/    # HTML reports
    ├── 📄 test-results.json     # JSON results
    ├── 📁 screenshots/          # Failed test screenshots
    └── 📁 videos/              # Failed test videos
```

---

## **🎯 USE CASES AND SCENARIOS**

### **Use Case 1: Developer Testing**
```bash
# Before pushing code
npm test

# If you fixed a specific bug
npm run test:bug03

# Debug your fix
npm run test:headed

# Check all browsers
npm run test:chromium
npm run test:firefox
```

### **Use Case 2: QA Testing**
```bash
# Full regression suite
npm test

# Quick sanity check
npm run test:smoke

# Mobile testing
npm run test:mobile

# Generate test report for management
npm run report
```

### **Use Case 3: CI/CD Pipeline**
```bash
# Automated testing in GitHub Actions
# Runs when:
# 1. Code is pushed
# 2. Pull request is created
# 3. Scheduled (daily)
# 4. Manually triggered
```

### **Use Case 4: Performance Monitoring**
```bash
# Monitor page load times
npm run test:bug07

# Check for visual regressions
npm run test:ui

# Generate performance report
npm run report
```

---

## **📈 MONITORING AND REPORTING**

### **Weekly Report Generation**
```bash
# Run all tests
npm test

# Generate HTML report
npm run report

# Export JSON report
# test-results.json is automatically created

# Share report
# playwright-report/ folder can be hosted on web server
```

### **Dashboard View**
```bash
# Install playwright-dashboard
npm install -D @playwright/test --with-deps playwright-dashboard

# Run with dashboard
npx playwright test --reporter=html,json
npx playwright-dashboard
```

---

## **🔒 SECURITY CONSIDERATIONS**

### **Never Commit Sensitive Data**
```bash
# Check .gitignore includes:
.env
test-results/
playwright-report/
node_modules/
```

### **Environment Variables**
```bash
# Use .env for sensitive data
BASE_URL=https://biswasitfirm.com
API_KEY=your_secret_key_here
TEST_USER=test_user
TEST_PASSWORD=test_password

# Never commit .env file
echo ".env" >> .gitignore
```

---

## **📚 LEARNING RESOURCES**

### **For Beginners**
1. **Start with**: `npm run test:smoke`
2. **Learn basics**: Read comments in test files
3. **Practice**: Modify `test-data.js` with real URLs
4. **Understand**: Check `playwright-report/` after each run

### **For Advanced Users**
1. **Custom tests**: Modify test files for new features
2. **Configuration**: Update `playwright.config.js`
3. **CI/CD**: Customize `.github/workflows/playwright.yml`
4. **Reporting**: Integrate with Slack/Teams/Jira

---

## **🚨 EMERGENCY PROCEDURES**

### **When Tests Fail in Production**
```bash
# 1. Identify which test failed
npm test

# 2. Check if it's a flaky test
npm run test:headed  # Rerun with visual browser

# 3. Get detailed error
npx playwright test tests/failed-test.spec.js --trace on

# 4. Check if website is down
curl -I https://biswasitfirm.com

# 5. Skip specific test temporarily
# Add @skip tag to the test
```

### **Rollback Procedure**
```bash
# If tests show breaking changes
git log  # Find previous working commit
git checkout <previous-commit>
npm test  # Verify tests pass
git push origin main  # Revert changes
```

---

## **📝 FINAL QUICK REFERENCE CARD**

### **Most Used Commands**
```bash
# 1. Setup
npm install && npm run install:browsers

# 2. Test
npm test

# 3. Specific Bug
npm run test:bug01

# 4. Report
npm run report

# 5. Clean
npm run clean
```

### **File Locations**
- **Tests**: `tests/*.spec.js`
- **Config**: `playwright.config.js`
- **Reports**: `playwright-report/index.html`
- **Screenshots**: `test-results/*.png`
- **Videos**: `test-results/*.webm`
- **Logs**: `test-results.json`

### **Environment Variables**
```bash
BASE_URL=https://biswasitfirm.com
CI=false
HEADLESS=true
TEST_TIMEOUT=30000
```

---

## **🎉 SUCCESS INDICATORS**

### **Everything is Working When:**
1. ✅ All tests pass with ✅ in terminal
2. ✅ Report shows 100% pass rate
3. ✅ No errors in console
4. ✅ Screenshots look correct
5. ✅ CI pipeline passes
6. ✅ Tests complete under 5 minutes
7. ✅ Website behaves as expected

---

## **🚀 NEXT STEPS**

### **After Setup Success**
1. **Run Full Test Suite**: `npm test`
2. **Review Report**: `npm run report`
3. **Fix Failures**: Check error details
4. **Update Tests**: Add new test cases
5. **Integrate CI**: Push to GitHub
6. **Monitor**: Check daily test runs

### **Contact Support**
- **Issue Tracker**: GitHub Issues
- **Documentation**: README.md
- **Team Chat**: Slack/Teams channel
- **Email**: qa-team@biswasitfirm.com

---

# **APPLICATION OVERVIEW**

## **What This App Does**
This is an automated testing application that checks 9 specific bugs on the Biswas IT Firm website. It uses Playwright to simulate user interactions and verify that the website works correctly.

## **Why You Need This**
1. **Saves Time**: Tests run automatically in minutes instead of hours of manual testing
2. **Catch Bugs Early**: Finds issues before users do
3. **Consistent Testing**: Always tests the same way
4. **Detailed Reports**: Shows exactly what failed and why
5. **CI Integration**: Tests automatically with every code change

## **Who Uses This**
- **Developers**: Test their code before pushing
- **QA Team**: Verify bug fixes
- **Project Managers**: Check quality status
- **CI/CD**: Automatic testing pipeline

## **Key Features**
1. 9 specific bug tests
2. Cross-browser testing
3. Mobile testing
4. Performance testing
5. Visual testing
6. Detailed reports
7. CI/CD ready
8. Easy to extend

---

**Thank you for using the Biswas IT Firm Automation Testing Suite!** 🎉

*Last Updated: 2025*