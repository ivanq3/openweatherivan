import { expect, test } from '@playwright/test';

test('loads the weather list and opens a city forecast', async ({ page }) => {
  const cities = ['Belgrade', 'Nis', 'Munich', 'London', 'Madrid'];
  const errors: Error[] = [];
  page.on('pageerror', (error) => errors.push(error));

  await page.route('**/data/2.5/group?**', (route) =>
    route.fulfill({
      json: {
        list: cities.map((name) => ({
          name,
          wind: { speed: 3 },
          main: { temp: 17 },
          coord: { lat: 0, lon: 0 },
        })),
      },
    }),
  );
  await page.route('**/data/2.5/onecall?**', (route) => {
    const { searchParams } = new URL(route.request().url());
    expect(searchParams.get('lat')).toBe('51.51');
    expect(searchParams.get('lon')).toBe('-0.13');
    return route.fulfill({
      json: {
        hourly: Array.from({ length: 48 }, (_, hour) => ({
          dt: 1_700_000_000 + hour * 3600,
          temp: 17,
        })),
      },
    });
  });

  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'openweatherivan' })).toBeVisible();
  await expect(page.locator('app-weather-item')).toHaveCount(cities.length);
  await page.getByText('London', { exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Weather for London' })).toBeVisible();
  await expect(page.locator('mat-card')).toHaveCount(48);
  await page.getByRole('button', { name: 'Back To City Selection' }).click();
  await expect(page.getByRole('heading', { name: 'openweatherivan' })).toBeVisible();
  expect(errors).toEqual([]);
});
