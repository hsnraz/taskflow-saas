import { test, expect } from '@playwright/test';

test('should add and complete a task', async ({ page }) => {
  await page.goto('http://localhost:5173');
  await page.fill('input[placeholder="Task title"]', 'Test Task');
  await page.fill('textarea[placeholder="Description (optional)"]', 'Test Description');
  await page.click('button:has-text("Add Task")');
  
  await expect(page.locator('h3:has-text("Test Task")')).toBeVisible();
  
  await page.click('button:has-text("Complete")');
  await expect(page.locator('h3:has-text("Test Task")')).toHaveClass(/line-through/);
});