import { Builder } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";
import { strict as assert } from "node:assert";
import { after, before, describe, it } from "mocha";
import { config } from "../config/env.js";
import { LandingPage } from "../pages/landing.page.js";
const routes = [
  ["landing", "/", "Stuck on the"],
  ["login", "/login", "Good to have you."],
  ["signup", "/signup", "Signup / Role pick"],
  ["phone-verify", "/verify-phone", "Phone verify"],
  ["recovery", "/recovery", "Account recovery help"],
  ["session-expired", "/session-expired", "Session expired"],
  ["onboarding", "/onboarding", "Good to have you."],
  ["error", "/404", "404 / Error"],
  ["home-map", "/app", "What happened?"],
  ["choose-service", "/app/service", "Choose service"],
  ["tow-request", "/app/tow", "Get roadside help"],
  ["fuel-request", "/app/fuel", "Get roadside help"],
  ["price-estimate", "/app/estimate", "Price estimate"],
  ["finding-provider", "/app/searching", "Finding provider"],
  ["live-tracking", "/app/tracking", "Live tracking"],
  ["provider-details", "/app/provider", "Provider details / chat / call"],
  ["payment", "/app/payment", "Demo payment"],
  ["trip-complete", "/app/complete", "Trip complete + rating"],
  ["order-history", "/app/orders", "Order history"],
  ["order-detail", "/app/orders/:id", "Order detail / invoice"],
  ["saved-items", "/app/saved", "Saved places and vehicles"],
  ["kyc-upload", "/provider/kyc", "KYC upload"],
  ["verification-status", "/provider/verification", "Verification status"],
  ["provider-home", "/provider", "PROVIDER OPERATIONS"],
  ["incoming-job", "/provider/incoming", "Open requests"],
  ["active-navigation", "/provider/job", "Active job navigation"],
  ["job-completion", "/provider/complete", "Job completion"],
  ["earnings", "/provider/earnings", "Earnings"],
  ["payouts", "/provider/payouts", "Payout / bank details"],
  ["job-history", "/provider/history", "Job history"],
  ["admin-dashboard", "/admin", "Admin access required."],
  ["provider-approvals", "/admin/providers", "Admin access required."],
  ["admin-live-map", "/admin/map", "Admin access required."],
  ["pricing-zones", "/admin/pricing", "Admin access required."],
  ["user-management", "/admin/users", "Admin access required."],
  ["disputes", "/admin/disputes", "Admin access required."],
  ["profile", "/profile", "Profile"],
  ["settings", "/settings", "Settings"],
  ["notifications", "/notifications", "Notifications"],
  ["support", "/support", "Help / Support"],
  ["food-hub", "/food", "We can’t find that page"],
  ["restaurants", "/food/restaurants", "We can’t find that page"],
  ["menu", "/food/menu", "We can’t find that page"],
  ["instamart", "/food/instamart", "We can’t find that page"],
  ["cart", "/food/cart", "We can’t find that page"],
  ["swiggy-tracking", "/food/tracking", "We can’t find that page"],
];
let driver, page;
before(async () => {
  const options = new chrome.Options();
  if (config.headless)
    options.addArguments(
      "--headless=new",
      "--no-sandbox",
      "--disable-dev-shm-usage",
    );
  driver = await new Builder()
    .forBrowser("chrome")
    .setChromeOptions(options)
    .build();
  page = new LandingPage(driver, config.baseUrl);
});
after(async () => {
  if (driver) await driver.quit();
});
describe("deployed web routes", () => {
  it("WEB-FUNC-001 landing exposes the primary roadside action", async () => {
    await page.open("/");
    assert.equal(await page.hasHelpAction(), true);
  });
  for (const [id, path, expected] of routes) {
    it(`${id} renders the mapped route`, async () => {
      await page.open(path);
      const body = await page.bodyText();
      assert.ok(body.length > 20, `${path} rendered blank`);
      assert.ok(
        body.toLowerCase().includes(expected.toLowerCase()),
        `${path} missing: ${expected}`,
      );
    });
  }
});
