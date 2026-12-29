import { expect, test } from "@playwright/test";
import { home, sections } from "../src/pagesData";

test("Portada y consultas desde el menú", async ({ page, baseURL }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", response => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });
  await page.goto("./");
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => document.fonts.check('40px Anton'))).toBe(true);
  await expect(page.locator(".signature span")).toHaveText(["Disfruta", "Aprende", "Compite"]);
  await expect(page.locator(".signature .ball")).toHaveCount(2);
  await expect(page.locator("main a, main button, main p, .poster path.soon")).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    home.heading,
  );
  for (const section of sections) {
    const menu = page.getByRole("button", { name: "Abrir menú" });
    if (await menu.isVisible()) await menu.click();
    await page.locator("nav").getByText(section.label, { exact: true }).click();
    await expect(page).toHaveURL(new URL(`.${section.path}`, baseURL).href);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      section.heading,
    );
    await expect(page.locator("main p")).toHaveText(section.description);
    await expect(page.locator("[aria-current]")).toHaveText(section.label);
    await page.getByText("Volver al inicio").click();
  }
  expect(errors).toEqual([]);
});

test("Menú por teclado y reducción de movimiento", async ({ page, baseURL }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  const button = page.getByRole("button");
  await page.keyboard.press("Tab");
  if (await button.isVisible()) {
    await page.keyboard.press("Tab");
    await expect(button).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(button).toHaveAccessibleName("Cerrar menú");
    await page.keyboard.press("Tab");
    await expect(page.getByText("Inicio", { exact: true })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(button).toBeFocused();
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await button.click();
  }
  await expect(page.locator("nav a").first()).toHaveCSS(
    "transition-duration",
    "0s",
  );
  await page.getByText("Resultados", { exact: true }).first().click();
  await expect(page).toHaveURL(new URL("resultados/", baseURL).href);
});

test("Enlaces sin scripts, reflujo y metadatos", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 320, height: 640 },
  });
  for (const section of [home, ...sections]) {
    await page.goto(`.${section.path}`);
    await expect(page.locator(".brand")).toHaveAccessibleName(
      "Liga Club Santiago 2027, tenis de mesa, inicio",
    );
    await expect(page).toHaveTitle(/Liga Club Santiago 2027$/);
    await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute(
      "content", "Liga Club Santiago 2027",
    );
    const publicUrl = new URL(`.${section.path}`, 'https://juanirg.github.io/LigaClubSantiago2027/');
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", publicUrl.href);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content", "https://juanirg.github.io/LigaClubSantiago2027/liga-2027.png",
    );
    await expect(page.locator("nav a:visible")).toHaveCount(5);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      "noindex",
    );
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      await page.title(),
    );
    await expect(
      page.locator('meta[property="og:description"]'),
    ).toHaveAttribute("content", section.description);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(320);
  }
  await page.close();
});
