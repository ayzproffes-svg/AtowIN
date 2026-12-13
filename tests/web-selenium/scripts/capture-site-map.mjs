import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Builder, By, until } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";
import { config } from "../config/env.js";

const routes = [
  ["landing", "/"],
  ["login", "/login"],
  ["signup", "/signup"],
  ["phone-verify", "/verify-phone"],
  ["recovery", "/recovery"],
  ["session-expired", "/session-expired"],
  ["onboarding", "/onboarding"],
  ["error", "/404"],
  ["home-map", "/app"],
  ["choose-service", "/app/service"],
  ["tow-request", "/app/tow"],
  ["fuel-request", "/app/fuel"],
  ["price-estimate", "/app/estimate"],
  ["finding-provider", "/app/searching"],
  ["live-tracking", "/app/tracking"],
  ["provider-details", "/app/provider"],
  ["payment", "/app/payment"],
  ["trip-complete", "/app/complete"],
  ["order-history", "/app/orders"],
  ["order-detail", "/app/orders/site-map-sample"],
  ["saved-items", "/app/saved"],
  ["kyc-upload", "/provider/kyc"],
  ["verification-status", "/provider/verification"],
  ["provider-home", "/provider"],
  ["incoming-job", "/provider/incoming"],
  ["active-navigation", "/provider/job"],
  ["job-completion", "/provider/complete"],
  ["earnings", "/provider/earnings"],
  ["payouts", "/provider/payouts"],
  ["job-history", "/provider/history"],
  ["admin-dashboard", "/admin"],
  ["provider-approvals", "/admin/providers"],
  ["admin-live-map", "/admin/map"],
  ["pricing-zones", "/admin/pricing"],
  ["user-management", "/admin/users"],
  ["disputes", "/admin/disputes"],
  ["profile", "/profile"],
  ["settings", "/settings"],
  ["notifications", "/notifications"],
  ["support", "/support"],
  ["food-hub", "/food"],
  ["restaurants", "/food/restaurants"],
  ["menu", "/food/menu"],
  ["instamart", "/food/instamart"],
  ["cart", "/food/cart"],
  ["swiggy-tracking", "/food/tracking"],
];
const outDir = join(process.cwd(), "docs", "site-map", "screenshots");
mkdirSync(outDir, { recursive: true });
const options = new chrome.Options().addArguments(
  "--headless=new",
  "--no-sandbox",
  "--disable-dev-shm-usage",
  "--window-size=1440,1000",
);
const driver = await new Builder()
  .forBrowser("chrome")
  .setChromeOptions(options)
  .build();
driver.manage().setTimeouts({ pageLoad: 20000, script: 10000 });
const rows = [];
try {
  for (const [id, path] of routes) {
    await driver.get(`${config.baseUrl}${path}`);
    await driver.wait(
      async () =>
        ((await driver.findElement(By.css("body")).getText()) || "").length >
        12,
      8000,
    );
    const text = await driver.findElement(By.css("body")).getText();
    const heading = (await driver.findElements(By.css("h1")))[0];
    const title = heading ? await heading.getText() : "No page heading";
    const controls = await driver.executeScript(
      `return [...document.querySelectorAll('button,a,input,select,textarea')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height}).map(e=>e.getAttribute('aria-label')||e.innerText||e.labels?.[0]?.innerText||e.placeholder||e.tagName.toLowerCase()).filter(Boolean).slice(0,12)`,
    );
    const filename = `${id}.png`;
    writeFileSync(
      join(outDir, filename),
      Buffer.from(await driver.takeScreenshot(), "base64"),
    );
    rows.push({
      id,
      path,
      title: title || text.slice(0, 60).replaceAll("\n", " "),
      controls: controls.join(", ") || "No interactive controls",
      filename,
    });
    console.log(`Captured ${id}: ${title}`);
  }
} finally {
  await driver.quit();
}
const table = rows
  .map(
    (r) =>
      `| ${r.id} | [${r.path}](${r.path}) | ${r.title.replaceAll("|", "/")} | ${r.controls.replaceAll("|", "/")} | ![${r.id}](site-map/screenshots/${r.filename}) |`,
  )
  .join("\n");
writeFileSync(
  join(process.cwd(), "docs", "SITE_MAP.md"),
  `# AtowIN interface sitemap\n\nLive screen inventory captured against ${config.baseUrl} at ${new Date().toISOString()}. Screenshots are viewport captures from the deployed HTTPS app. Admin/customer/provider restricted views are captured in the signed-out state unless a role session is supplied. Swiggy screens remain hidden while its feature flag is off.\n\n| Screen ID | Route | Visible heading | Visible controls | Screenshot |\n|---|---|---|---|---|\n${table}\n\n## Notes\n\n- Screens marked with placeholder copy are route previews, not implemented workflows.\n- Google authentication requires a real test account; this automation does not attempt to automate the Google login form.\n- Payment buttons are demo simulations and do not process money.\n`,
);
