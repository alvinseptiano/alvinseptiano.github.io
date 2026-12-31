import { chromium, type Page } from "playwright";

const sites = [
  { name: "migration", url: "https://migration-rouge-three.vercel.app/" },
  { name: "trigonometry", url: "https://trigonometry-nine.vercel.app/" },
] as const;

async function waitForVisualReady(page: Page): Promise<void> {
  // Web fonts
  await page.evaluate(async () => {
    await document.fonts.ready;
  });

  // Images already in the DOM, except lazy ones that may never load
  await page.waitForFunction(() =>
    Array.from(document.images)
      .filter((img) => img.loading !== "lazy")
      .every((img) => img.complete),
  );
}

async function main(): Promise<void> {
  const browser = await chromium.launch();

  try {
    const page = await browser.newPage({
      viewport: { width: 1280, height: 720 },
      reducedMotion: "reduce",
      colorScheme: "dark",
    });

    for (const { name, url } of sites) {
      await page.goto(url, { waitUntil: "networkidle" });
      await waitForVisualReady(page);
      await page.screenshot({
        path: `public/${name}.png`,
        animations: "disabled", // finishes CSS transitions and finite animations
      });
      console.log(`Saved public/${name}.png`);
    }
  } finally {
    await browser.close();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
