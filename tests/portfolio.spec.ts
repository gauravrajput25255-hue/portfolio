import { test, expect, type Page } from '@playwright/test'

// ---------------------------------------------------------------------------
// TEST 1 — Application startup & console/network health (TEST 6)
// ---------------------------------------------------------------------------
test.describe('Startup & browser quality', () => {
  test('loads without console errors or failed requests', async ({ page }) => {
    const consoleErrors: string[] = []
    const failedRequests: string[] = []

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    })
    page.on('requestfailed', (req) => {
      failedRequests.push(`${req.url()} — ${req.failure()?.errorText ?? 'unknown'}`)
    })
    page.on('response', (res) => {
      if (res.status() >= 400) failedRequests.push(`${res.url()} — HTTP ${res.status()}`)
    })

    await page.goto('/')
    await expect(page).toHaveTitle(/Gaurav Chauhan/i)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Gaurav Chauhan')

    // Allow late-loading assets / animations to settle.
    await page.waitForLoadState('networkidle')

    expect(consoleErrors, `Console errors:\n${consoleErrors.join('\n')}`).toHaveLength(0)
    expect(failedRequests, `Failed requests:\n${failedRequests.join('\n')}`).toHaveLength(0)
  })
})

// ---------------------------------------------------------------------------
// TEST 3 — Content validation (all CV data present)
// ---------------------------------------------------------------------------
test.describe('Content validation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('identity, title and company', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Gaurav Chauhan')
    await expect(page.locator('body')).toContainText('Junior Business Intelligence Developer')
    await expect(page.locator('#experience')).toContainText('Orion Credence Solutions')
    await expect(page.locator('#experience')).toContainText('February 2025 – Present')
  })

  test('every technical skill appears', async ({ page }) => {
    const skills = [
      'Power BI', 'DAX', 'Power Query', 'SQL Server', 'Data Modeling', 'Microsoft Excel',
      'Python', 'C++', 'Java',
      'Pandas', 'NumPy', 'Matplotlib',
      'MongoDB',
      'Git', 'VS Code', 'Jupyter Notebook',
    ]
    const skillsSection = page.locator('#skills')
    for (const s of skills) {
      await expect(skillsSection.getByText(s, { exact: true }).first()).toBeVisible()
    }
  })

  test('all seven experience responsibilities appear', async ({ page }) => {
    const responsibilities = [
      'Developed enterprise Power BI dashboards for fleet operations and environmental performance.',
      'Built interactive dashboards using Power BI, DAX, SQL and Power Query.',
      'Designed optimized star schema data models and semantic models.',
      'Created advanced DAX measures, calculated tables and KPIs.',
      'Integrated SQL Server data sources and automated reporting pipelines.',
      'Collaborated with stakeholders to gather requirements and deliver business intelligence solutions.',
      'Improved dashboard performance through optimized DAX and data modeling.',
    ]
    const exp = page.locator('#experience')
    for (const r of responsibilities) {
      await expect(exp.getByText(r, { exact: true })).toBeVisible()
    }
  })

  test('all three projects and their names appear', async ({ page }) => {
    const projects = page.locator('#projects')
    await expect(projects.getByText('Operational Performance Dashboard')).toBeVisible()
    await expect(projects.getByText('Fleet Emission Tracker Dashboard')).toBeVisible()
    await expect(projects.getByText('KPI Performance Dashboard')).toBeVisible()
  })

  test('education, CGPA, certifications and achievements', async ({ page }) => {
    await expect(page.locator('#education')).toContainText('Dronacharya College of Engineering')
    await expect(page.locator('#education')).toContainText('Bachelor of Technology')
    await expect(page.locator('#education')).toContainText('7.8')

    const certs = page.locator('#certifications')
    await expect(certs.getByText('Python Essentials')).toBeVisible()
    await expect(certs.getByText('Power BI Training')).toBeVisible()
    await expect(certs.getByText('SQL for Data Science')).toBeVisible()

    const ach = page.locator('#achievements')
    // These phrases appear in both the card title and its description, so match the first.
    await expect(ach.getByText(/200\+/).first()).toBeVisible()
    await expect(ach.getByText(/5-Star Python Badge/).first()).toBeVisible()
    await expect(ach.getByText(/First-Time Coders/).first()).toBeVisible()
  })

  test('contact details and links are present and correct', async ({ page }) => {
    const contact = page.locator('#contact')
    await expect(contact.getByText('+91 9588359371')).toBeVisible()
    await expect(contact.getByText('gauravrajput25255@gmail.com').first()).toBeVisible()

    await expect(contact.locator('a[href^="tel:+919588359371"]')).toHaveCount(1)
    await expect(contact.locator('a[href^="mailto:gauravrajput25255@gmail.com"]').first()).toBeVisible()
    await expect(
      contact.locator('a[href="https://linkedin.com/in/gaurav-chauhan2004/"]'),
    ).toBeVisible()
    await expect(contact.locator('a[href="https://github.com/Gaurav8683"]')).toBeVisible()
  })
})

// ---------------------------------------------------------------------------
// TEST 2 — Navigation
// ---------------------------------------------------------------------------
test.describe('Navigation (desktop)', () => {
  test.skip(({ isMobile }) => !!isMobile, 'desktop-only nav test')

  test('nav links scroll to each section and sticky nav persists', async ({ page }) => {
    await page.goto('/')
    const sections = ['about', 'skills', 'experience', 'projects', 'education', 'achievements', 'contact']
    for (const id of sections) {
      await page.locator('header nav a[href="#' + id + '"]').first().click()
      await expect(page.locator('#' + id)).toBeInViewport({ ratio: 0.1 })
    }
    // Sticky header remains visible after scrolling.
    await expect(page.locator('header')).toBeVisible()
  })
})

test.describe('Navigation (mobile)', () => {
  test.skip(({ isMobile }) => !isMobile, 'mobile-only nav test')

  test('hamburger opens menu and links work', async ({ page }) => {
    await page.goto('/')
    const toggle = page.getByRole('button', { name: /open menu/i })
    await expect(toggle).toBeVisible()
    await toggle.click()
    const menu = page.locator('#mobile-menu')
    await expect(menu).toBeVisible()
    await menu.locator('a[href="#projects"]').click()
    await expect(page.locator('#projects')).toBeInViewport({ ratio: 0.05 })
  })
})

// ---------------------------------------------------------------------------
// TEST 4 — Interactions
// ---------------------------------------------------------------------------
test.describe('Interactions', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('project "View Details" opens and closes a modal', async ({ page }) => {
    await page.locator('#projects').getByRole('button', { name: /view details/i }).first().click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await expect(dialog).toContainText('Key Features')
    await dialog.getByRole('button', { name: /close project details/i }).click()
    await expect(dialog).toBeHidden()
  })

  test('resume download link points to the PDF and is reachable', async ({ page, request }) => {
    const link = page.locator('a[href="/Gaurav_Chauhan_Resume.pdf"]').first()
    await expect(link).toHaveAttribute('download', /\.pdf$/)
    const res = await request.get('/Gaurav_Chauhan_Resume.pdf')
    expect(res.status()).toBe(200)
    expect(res.headers()['content-type'] ?? '').toContain('pdf')
  })

  test('external social links open in new tab with rel=noopener', async ({ page }) => {
    const li = page.locator('a[href="https://linkedin.com/in/gaurav-chauhan2004/"]').first()
    await expect(li).toHaveAttribute('target', '_blank')
    await expect(li).toHaveAttribute('rel', /noopener/)
  })

  test('contact form shows validation errors, then accepts valid input', async ({ page }) => {
    const form = page.locator('#contact form')
    await form.getByRole('button', { name: /send message/i }).click()
    await expect(form.getByText('Please enter your name.')).toBeVisible()
    await expect(form.getByText('Please enter your email.')).toBeVisible()
    await expect(form.getByText('Please enter a message.')).toBeVisible()

    await form.getByLabel('Name').fill('Jane Tester')
    await form.getByLabel('Email').fill('not-an-email')
    await form.getByLabel('Message').fill('Hi there, I would like to connect about a BI role.')
    await form.getByRole('button', { name: /send message/i }).click()
    await expect(form.getByText('Please enter a valid email address.')).toBeVisible()

    // Fix email — no validation errors should remain.
    await form.getByLabel('Email').fill('jane@example.com')
    await expect(form.getByText('Please enter a valid email address.')).toBeHidden()
  })

  test('back-to-top button appears after scrolling and returns to top', async ({ page }) => {
    await page.locator('#contact').scrollIntoViewIfNeeded()
    const btn = page.getByRole('button', { name: /back to top/i })
    await expect(btn).toBeVisible()
    await btn.click()
    await expect(page.locator('#home')).toBeInViewport({ ratio: 0.2 })
  })
})

// ---------------------------------------------------------------------------
// TEST 5 — Responsive (no horizontal overflow across breakpoints)
// ---------------------------------------------------------------------------
test.describe('Responsive layout', () => {
  const sizes = [
    { name: '1440x900', width: 1440, height: 900 },
    { name: '1280x800', width: 1280, height: 800 },
    { name: '768x1024', width: 768, height: 1024 },
    { name: '390x844', width: 390, height: 844 },
    { name: '320x700', width: 320, height: 700 },
  ]

  for (const s of sizes) {
    test(`no horizontal overflow at ${s.name}`, async ({ page }) => {
      await page.setViewportSize({ width: s.width, height: s.height })
      await page.goto('/')
      await page.waitForLoadState('networkidle')
      const overflow = await page.evaluate(() => {
        const d = document.documentElement
        return d.scrollWidth - d.clientWidth
      })
      // Allow 1px rounding tolerance.
      expect(overflow, `horizontal overflow of ${overflow}px at ${s.name}`).toBeLessThanOrEqual(1)
    })
  }
})

// ---------------------------------------------------------------------------
// TEST 7 — Final visual inspection (screenshots)
// ---------------------------------------------------------------------------
test.describe('Screenshots', () => {
  // Scroll-reveal sections start at opacity:0 and animate in via IntersectionObserver.
  // A full-page capture renders beyond the viewport without firing those observers,
  // so we scroll through the page first to trigger every reveal, then return to top.
  async function triggerReveals(page: Page) {
    await page.evaluate(async () => {
      const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
      const step = Math.round(window.innerHeight * 0.4)
      // Two thorough passes down the page so every IntersectionObserver fires.
      for (let pass = 0; pass < 2; pass++) {
        for (let y = 0; y <= document.documentElement.scrollHeight; y += step) {
          window.scrollTo(0, y)
          await sleep(90)
        }
        window.scrollTo(0, document.documentElement.scrollHeight)
        await sleep(200)
      }
      window.scrollTo(0, 0)
      await sleep(400)
    })
    // Wait until all sections have animated to full opacity (reveal complete).
    await page
      .waitForFunction(
        () => {
          const ids = ['about', 'skills', 'experience', 'projects', 'education', 'certifications', 'achievements', 'contact']
          return ids.every((id) => {
            const sec = document.getElementById(id)
            if (!sec) return false
            const child = sec.querySelector('h2, [class*="card-base"]') as HTMLElement | null
            if (!child) return true
            return parseFloat(getComputedStyle(child).opacity) > 0.95
          })
        },
        { timeout: 8000 },
      )
      .catch(() => void 0)
  }

  async function fullShot(page: Page, file: string) {
    await page.waitForLoadState('networkidle')
    await triggerReveals(page)
    await page.screenshot({ path: `test-results/screenshots/${file}`, fullPage: true })
  }

  test('desktop screenshots', async ({ page, isMobile }) => {
    test.skip(!!isMobile, 'desktop project only')
    await page.goto('/')
    await fullShot(page, 'desktop-home.png')
    await page.locator('#projects').scrollIntoViewIfNeeded()
    await page.waitForTimeout(600)
    await page.locator('#projects').screenshot({ path: 'test-results/screenshots/desktop-projects.png' })
    await page.locator('#contact').screenshot({ path: 'test-results/screenshots/desktop-contact.png' })
  })

  test('mobile screenshots', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile project only')
    await page.goto('/')
    await fullShot(page, 'mobile-home.png')
    await page.getByRole('button', { name: /open menu/i }).click()
    await page.waitForTimeout(400)
    await page.screenshot({ path: 'test-results/screenshots/mobile-nav.png' })
  })
})
