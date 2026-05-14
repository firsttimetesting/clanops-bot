const puppeteer = require("puppeteer-extra");
const StealthPlugin = require("puppeteer-extra-plugin-stealth");
const fs = require("fs");
const path = require("path");

puppeteer.use(StealthPlugin());

const CACHE_FILE = path.join(__dirname, "../data/fwa_clans.json");
const FWA_CLAN_LIST_URL = "https://cc.fwafarm.com/cc_n/clanlist.php";

let fwaTagSet = new Set();
let lastUpdatedAt = null;

function normalizeTag(tag) {
  return tag.replace("#", "").toUpperCase().trim();
}

async function refreshFwaList() {
  console.log("[FWA] Refreshing clan list...");

  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox"],
  });

  try {
    const page = await browser.newPage();

    await page.goto(FWA_CLAN_LIST_URL, {
      waitUntil: "networkidle2",
      timeout: 60000,
    });

    const debugText = await page.evaluate(() => document.body.innerText || "");
fs.mkdirSync(path.join(__dirname, "../debug"), { recursive: true });
fs.writeFileSync(path.join(__dirname, "../debug/fwa-page.txt"), debugText);

await page.screenshot({
  path: path.join(__dirname, "../debug/fwa-page.png"),
  fullPage: true,
});

console.log("[FWA] Debug page text saved to debug/fwa-page.txt");
console.log("[FWA] Debug screenshot saved to debug/fwa-page.png");

    const tags = await page.evaluate(() => {
      const bodyText = document.body.innerText || "";

      // Clash tags usually contain these allowed characters.
      const matches = bodyText.match(/#[0289PYLQGRJCUV]{3,}/gi) || [];

      return [...new Set(matches)];
    });

    fwaTagSet = new Set(tags.map(normalizeTag));
    lastUpdatedAt = new Date();

    fs.mkdirSync(path.dirname(CACHE_FILE), { recursive: true });

    fs.writeFileSync(
      CACHE_FILE,
      JSON.stringify(
        {
          updatedAt: lastUpdatedAt.toISOString(),
          tags: [...fwaTagSet],
        },
        null,
        2
      )
    );

    console.log(`[FWA] Cache updated: ${fwaTagSet.size} clans`);
  } finally {
    await browser.close();
  }
}

function loadCacheFromDisk() {
  try {
    const data = JSON.parse(fs.readFileSync(CACHE_FILE, "utf8"));

    fwaTagSet = new Set((data.tags || []).map(normalizeTag));
    lastUpdatedAt = data.updatedAt ? new Date(data.updatedAt) : null;

    console.log(`[FWA] Loaded ${fwaTagSet.size} clans from disk cache`);
  } catch {
    console.log("[FWA] No disk cache found, will fetch on first run");
  }
}

function findClanInFwaCache(tag) {
  const normalized = normalizeTag(tag);
  const found = fwaTagSet.has(normalized);

  return {
    tag: `#${normalized}`,
    found,
    lastUpdatedAt,
    source: "cc.fwafarm.com clan list",
    note: found
      ? "This clan was found in the cached FWA clan list."
      : "This clan was not found in the cached FWA clan list. Manual check recommended.",
  };
}

module.exports = {
  refreshFwaList,
  loadCacheFromDisk,
  findClanInFwaCache,
};