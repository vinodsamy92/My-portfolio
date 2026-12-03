import { mkdir } from 'node:fs/promises'
import { chromium } from '@playwright/test'

const base = process.env.BASE_URL ?? 'http://localhost:3000'
const out = 'docs/themes'

const shots = [
  { file: 'drafting-light-hero.png', path: '/', mode: 'light', theme: 'drafting' },
  {
    file: 'drafting-light-case.png',
    path: '/work/adobe-interactive-demo-builder',
    mode: 'light',
    theme: 'drafting',
  },
  { file: 'drafting-dark-hero.png', path: '/', mode: 'dark', theme: 'drafting' },
  {
    file: 'drafting-dark-case.png',
    path: '/work/adobe-interactive-demo-builder',
    mode: 'dark',
    theme: 'drafting',
  },
  { file: 'ledger-hero.png', path: '/?theme=ledger', mode: 'light', theme: 'ledger' },
  {
    file: 'ledger-case.png',
    path: '/work/adobe-interactive-demo-builder?theme=ledger',
    mode: 'light',
    theme: 'ledger',
  },
  { file: 'bench-hero.png', path: '/?theme=bench', mode: 'light', theme: 'bench' },
  {
    file: 'bench-case.png',
    path: '/work/adobe-interactive-demo-builder?theme=bench',
    mode: 'light',
    theme: 'bench',
  },
]

await mkdir(out, { recursive: true })
const browser = await chromium.launch()

async function shoot(shot, viewport) {
  const context = await browser.newContext({ viewport })
  await context.addInitScript(
    ({ mode, theme }) => {
      localStorage.setItem('vp-mode', mode)
      localStorage.setItem('vp-theme', theme)
    },
    { mode: shot.mode, theme: shot.theme },
  )
  const page = await context.newPage()
  await page.goto(base + shot.path, { waitUntil: 'networkidle' })
  await page.waitForTimeout(300)
  await page.screenshot({ path: `${out}/${shot.file}` })
  await context.close()
}

for (const shot of shots) {
  await shoot(shot, { width: 1440, height: 1100 })
}

await browser.close()
console.log('wrote screenshots to', out)
