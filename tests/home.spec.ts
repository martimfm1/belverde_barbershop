import { test, expect } from "@playwright/test";
test("home navigation and booking", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Cortes\s*Belverde/);
  await expect(page.getByRole("navigation", { name: "Navegação principal" })).toBeVisible();
  await page.getByRole("link", { name: "Ver serviços e preços" }).click();
  await expect(page.locator("#servicos")).toBeInViewport();
  await expect(page.getByRole("heading", { name: "Degradé" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Como chegar" })).toHaveAttribute("href", /google.com\/maps/);
  await expect(page.getByRole("link", { name: "Marcar horário" })).toHaveAttribute("href", /wa.me\/351937069424/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
});
