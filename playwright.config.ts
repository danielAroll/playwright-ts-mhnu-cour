import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  /* ב־CI לא מאפשרים test.only */
  forbidOnly: !!process.env.CI,

  /* ניסיונות חוזרים ב־CI */
  retries: process.env.CI ? 2 : 0,

  /* מספר וורקרים */
  workers: process.env.CI ? 1 : 2,

  /* דוח HTML ברירת מחדל */
  reporter: 'html',

  /* הגדרות ברירת מחדל לכל הטסטים */
  use: {
    trace: 'on-first-retry',
    screenshot:'on',
    video:'on-first-retry',
    headless: process.env.CI? true:false,
  },

  /* דפדפנים שונים */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ], 

});