import { test, expect } from "@playwright/test";

test("navigation reaches primary pages", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("digital products");

  const menu = page.getByRole("button", { name: "Open navigation menu" });
  if (await menu.isVisible()) {
    await menu.focus();
    await page.keyboard.press("Enter");
    await page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "Work", exact: true }).click();
  } else {
    await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Work", exact: true }).click();
  }
  await expect(page).toHaveURL(/\/work$/);
});

test("dynamic project route renders", async ({ page }) => {
  await page.goto("/work/artizan");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Artizan");
  await expect(page.getByText(/demonstration data/i).first()).toBeVisible();
});

test("404 offers recovery", async ({ page }) => {
  await page.goto("/missing-page");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("isn’t part");
});

test("mobile menu is keyboard accessible", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.locator(".menu-button");
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("link", { name: "Home", exact: true }).last()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(menu).toBeFocused();
});
