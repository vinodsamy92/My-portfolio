import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { experienceLabel } from '../../lib/years'

async function openAndHydrate(page: Page, path: string) {
  await page.goto(path)
  await page.waitForFunction(() => document.documentElement.dataset.hydrated === 'true')
}

test('home exposes the skip link, main landmark, and computed years', async ({ page }) => {
  await openAndHydrate(page, '/')
  await expect(page).toHaveTitle(/Vinoth Periyasamy/)
  await expect(page.getByRole('heading', { level: 1, name: /Vinoth/ })).toBeVisible()
  await expect(page.locator('body')).toContainText(`Senior · ${experienceLabel(new Date())}`)
  const main = page.locator('main#main-content')
  await expect(main).toBeVisible()
  await page.locator('a.skip-link').focus()
  await page.keyboard.press('Enter')
  await expect(main).toBeFocused()
})

test('home has no serious axe violations in light mode', async ({ page }) => {
  await openAndHydrate(page, '/')
  const results = await new AxeBuilder({ page }).analyze()
  const serious = results.violations.filter(
    (violation) => violation.impact === 'serious' || violation.impact === 'critical',
  )
  expect(serious).toEqual([])
})

test('midnight ink mode has no serious axe violations', async ({ page }) => {
  await openAndHydrate(page, '/')
  await page.getByRole('button', { name: 'Midnight ink', exact: true }).click()
  await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark')
  const results = await new AxeBuilder({ page }).analyze()
  const serious = results.violations.filter(
    (violation) => violation.impact === 'serious' || violation.impact === 'critical',
  )
  expect(serious).toEqual([])
})

test('theme query selects Field Ledger before paint', async ({ page }) => {
  await page.goto('/?theme=ledger')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'ledger')
  await page.goto('/?theme=bench')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'bench')
})

test('case study renders the architecture figure and passes axe', async ({ page }) => {
  await openAndHydrate(page, '/work/adobe-interactive-demo-builder')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Interactive Demo Builder')
  await expect(page.getByText('Fig. 03')).toBeVisible()
  await expect(page.getByText('[metric TBD]')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Back to the register' })).toBeVisible()
  const results = await new AxeBuilder({ page }).analyze()
  const serious = results.violations.filter(
    (violation) => violation.impact === 'serious' || violation.impact === 'critical',
  )
  expect(serious).toEqual([])
})

test('contact form shows field errors and does not claim success', async ({ page }) => {
  await openAndHydrate(page, '/#contact')
  await page.getByRole('button', { name: 'Send message' }).click()
  await expect(page.getByText('Check the highlighted fields')).toBeVisible()
  await expect(page.getByText('Message received')).toHaveCount(0)
  await expect(page.getByRole('link', { name: /vinodsamymf@gmail.com/ }).first()).toBeVisible()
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

test('unknown sheet is a branded 404', async ({ page }) => {
  const response = await page.goto('/work/not-a-real-sheet')
  expect(response?.status()).toBe(404)
  await expect(page.getByRole('heading', { name: 'This sheet is not in the set.' })).toBeVisible()
})

test('mobile index opens and closes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await openAndHydrate(page, '/')
  await page.getByRole('button', { name: 'Index' }).click()
  const dialog = page.getByRole('dialog', { name: 'Site index' })
  await expect(dialog.getByRole('link', { name: /Work/ })).toBeVisible()
  await dialog.getByRole('button', { name: 'Close' }).click()
  await expect(dialog).toBeHidden()
})
