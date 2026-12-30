import { chromium } from "playwright";

const sites = [
  { name: "migration", url: "https://migration-rouge-three.vercel.app/" },
  // { name: "portfolio", url: "https://example.com" },
  // { name: "shop", url: "https://example.com/shop" },
] as const;

async function main(): Promise<void> {
  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1280, height: 720 },
  });

  for (const { name, url } of sites) {
    await page.goto(url, { waitUntil: "load" });
    await page.goto(url, { waitUntil: "networkidle" });
    await page.screenshot({ path: `public/${name}.png` });
    console.log(`Saved public/${name}.png`);
  }

  await browser.close();
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
