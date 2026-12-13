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
  ["onboarding", "/onboarding", "Role onboarding"],
  ["error", "/404", "404 / Error"],
  ["home-map", "/app", "Home map"],
  ["choose-service", "/app/service", "Choose service"],
  ["tow-request", "/app/tow", "Tow request"],
  ["fuel-request", "/app/fuel", "Fuel request"],
  ["price-estimate", "/app/estimate", "Price estimate"],
  ["finding-provider", "/app/searching", "Finding provider"],
  ["live-tracking", "/app/tracking", "Live tracking"],
  ["provider-details", "/app/provider", "Provider details / chat / call"],
  ["payment", "/app/payment", "Payment"],
  ["trip-complete", "/app/complete", "Trip complete + rating"],
  ["order-history", "/app/orders", "Order history"],
  ["order-detail", "/app/orders/:id", "Order detail / invoice"],
  ["saved-items", "/app/saved", "Saved places and vehicles"],
  ["kyc-upload", "/provider/kyc", "KYC upload"],
  ["verification-status", "/provider/verification", "Verification status"],
  ["provider-home", "/provider", "Provider home"],
  ["incoming-job", "/provider/incoming", "Incoming job"],
  ["active-navigation", "/provider/job", "Active job navigation"],
  ["job-completion", "/provider/complete", "Job completion"],
  ["earnings", "/provider/earnings", "Earnings"],
  ["payouts", "/provider/payouts", "Payout / bank details"],
  ["job-history", "/provider/history", "Job history"],
  ["admin-dashboard", "/admin", "Admin dashboard"],
  ["provider-approvals", "/admin/providers", "Provider approvals"],
  ["admin-live-map", "/admin/map", "Admin live map"],
  ["pricing-zones", "/admin/pricing", "Pricing and zones"],
  ["user-management", "/admin/users", "User management"],
  ["disputes", "/admin/disputes", "Orders and disputes"],
  ["profile", "/profile", "Profile"],
  ["settings", "/settings", "Settings"],
  ["notifications", "/notifications", "Notifications"],
  ["support", "/support", "Help / Support"],
  ["food-hub", "/food", "Food and Groceries hub"],
  ["restaurants", "/food/restaurants", "Restaurant search / list"],
  ["menu", "/food/menu", "Restaurant menu"],
  ["instamart", "/food/instamart", "Instamart browse / search"],
  ["cart", "/food/cart", "Cart and checkout"],
  ["swiggy-tracking", "/food/tracking", "Swiggy order tracking"],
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
