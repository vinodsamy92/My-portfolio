import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { experienceLabel } from '../../lib/years'

async function openAndHydrate(page: Page, path: string) {
  await page.goto(path)
  await page.waitForFunction(() => document.documentElement.dataset.hydrated === 'true')
}

async function expectNoSeriousAxe(page: Page) {
  const results = await new AxeBuilder({ page }).analyze()
  const serious = results.violations.filter(
    (violation) => violation.impact === 'serious' || violation.impact === 'critical',
  )
  expect(serious).toEqual([])
}

test('home shows the lenses, years, and skip link', async ({ page }) => {
  await openAndHydrate(page, '/')
  await expect(page).toHaveTitle(/Vinoth Periyasamy/)
  await expect(page.getByRole('heading', { level: 1, name: 'Why are you here?' })).toBeVisible()
  await expect(page.locator('body')).toContainText(
    `Senior Software Engineer · ${experienceLabel(new Date())}`,
  )
  await expect(page.getByRole('link', { name: 'Hiring?' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Have a project?' })).toBeVisible()
  const main = page.locator('main#main-content')
  await page.locator('a.skip-link').focus()
  await page.keyboard.press('Enter')
  await expect(main).toBeFocused()
})

test('home has no serious axe violations in light mode', async ({ page }) => {
  await openAndHydrate(page, '/')
  await expectNoSeriousAxe(page)
})

test('midnight ink mode has no serious axe violations', async ({ page }) => {
  await openAndHydrate(page, '/')
  await page.getByRole('button', { name: 'Midnight ink', exact: true }).click()
  await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark')
  await expectNoSeriousAxe(page)
})

test('design note renders the diagram and passes axe', async ({ page }) => {
  await openAndHydrate(page, '/read/adobe-interactive-demo-builder')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('playback surfaces')
  await expect(page.getByText('Fig. 03')).toBeVisible()
  await expect(page.getByText('[metric TBD]')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Back to the library' })).toBeVisible()
  await expectNoSeriousAxe(page)
})

test('ask refuses an out-of-scope question and cites an in-scope one', async ({ page }) => {
  await openAndHydrate(page, '/ask')
  await page.getByLabel('Question').fill('What is the weather in Tokyo tomorrow?')
  await page.getByRole('button', { name: 'Ask', exact: true }).click()
  await expect(page.getByText('That is not in my notes.')).toBeVisible()
  await page.getByLabel('Question').fill('Walk me through Adobe IDB')
  await page.getByRole('button', { name: 'Ask', exact: true }).click()
  await expect(page.getByText('Passages · no generation')).toBeVisible()
  await expect(page.getByRole('link', { name: /RFC-0002/ }).first()).toBeVisible()
})

test('contact form shows field errors and does not claim success', async ({ page }) => {
  await openAndHydrate(page, '/build#contact')
  await page.getByRole('button', { name: 'Send message' }).click()
  await expect(page.getByText('Check the highlighted fields')).toBeVisible()
  await expect(page.getByText('Message received')).toHaveCount(0)
})

test('contact route fails closed without mail keys', async ({ request }) => {
  const response = await request.post('/api/contact', {
    data: {
      name: 'Amina Shah',
      email: 'amina@example.com',
      subject: 'A commerce checkout',
      message: 'We need a senior engineer for a checkout rebuild this quarter.',
      leave_blank: '',
    },
  })
  expect(response.status()).toBe(503)
  const body = (await response.json()) as { code?: string }
  expect(body.code).toBe('not_configured')
})

test('unknown note is a branded 404', async ({ page }) => {
  const response = await page.goto('/read/not-a-real-note')
  expect(response?.status()).toBe(404)
  await expect(
    page.getByRole('heading', { name: 'This note is not in the library.' }),
  ).toBeVisible()
})

test('mobile menu opens and closes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await openAndHydrate(page, '/')
  await page.getByRole('button', { name: 'Menu' }).click()
  const dialog = page.getByRole('dialog', { name: 'Site menu' })
  await expect(dialog.getByRole('link', { name: 'Library' })).toBeVisible()
  await dialog.getByRole('button', { name: 'Close' }).click()
  await expect(dialog).toBeHidden()
})
