import { test, expect } from '@playwright/test';

const SECTIONS = ['about', 'skills', 'experience', 'projects', 'education', 'contact'];
const LINKEDIN = 'https://www.linkedin.com/in/selvakumar-arumugam2002';
const GITHUB = 'https://github.com/SelvakumarArumugam1820';

const isMobileLayout = (page) => page.viewportSize().width <= 960;

/** Collect console errors and uncaught exceptions for the whole test. */
const trackErrors = (page) => {
    const errors = [];
    page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
    page.on('console', (m) => m.type() === 'error' && errors.push(`console: ${m.text()}`));
    return errors;
};

/** Scroll through the page so every whileInView reveal fires. */
const scrollThrough = async (page) => {
    await page.evaluate(async () => {
        const step = window.innerHeight * 0.6;
        for (let y = 0; y < document.body.scrollHeight; y += step) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 60));
        }
    });
    await page.waitForTimeout(1200);
};

const sectionInViewport = (page, id) =>
    page.evaluate((sid) => {
        const r = document.getElementById(sid).getBoundingClientRect();
        return r.top < window.innerHeight * 0.5 && r.bottom > 0;
    }, id);

test.describe('Portfolio', () => {
    test('homepage loads with correct SEO metadata and no console errors', async ({ page }) => {
        const errors = trackErrors(page);
        await page.goto('/');
        await expect(page).toHaveTitle(/Selvakumar Arumugam \| Full-Stack Mobile Developer/);
        await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Flutter/);
        await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /^https:\/\/.+og-image\.jpg$/);
        await expect(page.locator('h1')).toHaveCount(1);
        await expect(page.locator('h1')).toContainText('Selvakumar');
        await expect(page.locator('h1')).toContainText('Arumugam');
        await scrollThrough(page);
        expect(errors).toEqual([]);
    });

    test('hero portrait loads sharply with alt text', async ({ page }) => {
        await page.goto('/');
        const img = page.locator('#home img[alt*="Selvakumar Arumugam"]');
        await expect(img).toBeVisible();
        const { natural, rendered } = await img.evaluate(async (el) => {
            if (!el.complete) await new Promise((r) => el.addEventListener('load', r, { once: true }));
            return { natural: el.naturalWidth, rendered: el.getBoundingClientRect().width };
        });
        expect(natural).toBe(1086);
        // Source resolution comfortably exceeds display size (no upscaling blur), even at 2x DPR.
        expect(natural).toBeGreaterThanOrEqual(rendered * 2);
    });

    test('hero communicates name, title, CTAs and profiles', async ({ page }) => {
        await page.goto('/');
        const hero = page.locator('#home');
        await expect(hero.getByText('Full-Stack Mobile Developer')).toBeVisible();
        await expect(hero.getByText('Software Developer at Vaanam Technologies')).toBeVisible();
        await expect(hero.getByRole('link', { name: 'View Projects' })).toBeVisible();
        await expect(hero.getByRole('link', { name: 'Download Resume' })).toBeVisible();
        await expect(hero.getByRole('link', { name: 'LinkedIn profile' })).toHaveAttribute('href', LINKEDIN);
        await expect(hero.getByRole('link', { name: 'GitHub profile' })).toHaveAttribute('href', GITHUB);
    });

    test('"View Projects" CTA scrolls to the projects section', async ({ page }) => {
        await page.goto('/');
        await page.locator('#home').getByRole('link', { name: 'View Projects' }).click();
        await expect.poll(() => sectionInViewport(page, 'projects'), { timeout: 5000 }).toBe(true);
        expect(page.url()).toContain('#projects');
    });

    test('navbar uses the site logo (same image as the favicon), not initials', async ({ page, request }) => {
        await page.goto('/');
        const favicon = await page.locator('link[rel="icon"]').getAttribute('href');
        const logo = page.locator('header a[href="#home"] img');
        await expect(logo).toHaveAttribute('src', favicon);
        const { natural, w, h } = await logo.evaluate(async (el) => {
            if (!el.complete) await new Promise((r) => el.addEventListener('load', r, { once: true }));
            const r = el.getBoundingClientRect();
            return { natural: el.naturalWidth, w: r.width, h: r.height };
        });
        expect(natural).toBeGreaterThan(0);
        expect(Math.abs(w - h)).toBeLessThan(1); // square source, aspect ratio preserved
        await expect(page.locator('header').getByText('SA', { exact: true })).toHaveCount(0);
        expect((await request.get(favicon)).status()).toBe(200);
    });

    test('footer shows the plain copyright line', async ({ page }) => {
        await page.goto('/');
        const footer = page.locator('footer');
        await expect(footer).toContainText(`© ${new Date().getFullYear()} Selvakumar Arumugam. All rights reserved.`);
        await expect(footer).not.toContainText('Designed and built');
    });

    test('theme: dark navy by default, toggles to light and persists across reload', async ({ page }) => {
        const bodyBg = () =>
            page.evaluate(() => getComputedStyle(document.body).backgroundColor.match(/\d+/g).map(Number));

        await page.goto('/');
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
        const [r, g, b] = await bodyBg();
        expect(b).toBeGreaterThan(r); // navy, not neutral black
        expect(Math.max(r, g, b)).toBeLessThan(60);

        // icon shows the available action: in dark mode it offers "light"
        const toggle = page.getByTestId('theme-toggle');
        await expect(toggle).toBeVisible();
        await expect(toggle).toHaveAttribute('aria-label', 'Switch to light theme');

        await toggle.click();
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
        await expect(toggle).toHaveAttribute('aria-label', 'Switch to dark theme');
        expect(Math.min(...(await bodyBg()))).toBeGreaterThan(230); // ivory
        expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('light');
        await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#f8f6f1');

        await page.reload();
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

        await page.getByTestId('theme-toggle').click();
        await page.reload();
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    });

    test('theme: saved preference is applied before the app script runs (no flash)', async ({ page }) => {
        await page.addInitScript(() => localStorage.setItem('theme', 'light'));
        // abort the app bundle: whatever theme is set now came from the inline head script
        await page.route('**/src/main.jsx', (route) => route.abort());
        await page.route('**/assets/index-*.js', (route) => route.abort());
        await page.goto('/', { waitUntil: 'domcontentloaded' });
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    });

    test('hero: portrait starts level with the hero content (no excess top gap)', async ({ page }) => {
        await page.goto('/');
        await page.waitForTimeout(1600);
        const m = await page.evaluate(() => {
            const status = document.querySelector('#home p').getBoundingClientRect();
            const img = document.querySelector('#home img').getBoundingClientRect();
            const nav = document.querySelector('header').getBoundingClientRect();
            return { statusTop: status.top, imgTop: img.top, navBottom: nav.bottom, imgH: img.height };
        });
        expect(m.imgTop).toBeGreaterThan(m.navBottom); // never under the navbar
        if (page.viewportSize().width > 900) {
            // side-by-side layout: image top within 24px of the first line of hero content
            expect(Math.abs(m.imgTop - m.statusTop)).toBeLessThan(24);
            expect(m.imgH).toBeGreaterThan(400); // not solved by shrinking the photo
        }
    });

    test('resume downloads as a real PDF', async ({ page, request }) => {
        const res = await request.get('/Selvakumar_A_Resume.pdf');
        expect(res.status()).toBe(200);
        expect(res.headers()['content-type']).toContain('pdf');
        expect((await res.body()).subarray(0, 5).toString()).toBe('%PDF-');

        await page.goto('/');
        const [download] = await Promise.all([
            page.waitForEvent('download'),
            page.getByTestId('hero-resume').click(),
        ]);
        expect(download.suggestedFilename()).toBe('Selvakumar_A_Resume.pdf');
    });

    test('navigation reaches every section', async ({ page }) => {
        await page.goto('/');
        for (const id of SECTIONS) {
            if (isMobileLayout(page)) {
                await page.getByRole('button', { name: 'Open menu' }).click();
                const sheet = page.locator('#mobile-menu');
                await expect(sheet).toBeVisible();
                await sheet.locator(`a[href="#${id}"]`).click();
                await expect(sheet).toBeHidden();
            } else {
                await page.locator(`nav[aria-label="Primary"] a[href="#${id}"]`).click();
            }
            await expect.poll(() => sectionInViewport(page, id), { timeout: 5000, message: id }).toBe(true);
        }
    });

    test('mobile menu: toggles, locks scroll, closes on Escape', async ({ page }) => {
        test.skip(!isMobileLayout(page), 'mobile layout only');
        await page.goto('/');
        const toggle = page.getByRole('button', { name: 'Open menu' });
        await expect(toggle).toHaveAttribute('aria-expanded', 'false');
        await toggle.click();
        await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');
        await expect(page.locator('body')).toHaveClass(/menu-open/);
        await page.keyboard.press('Escape');
        await expect(page.locator('#mobile-menu')).toBeHidden();
        await expect(page.locator('body')).not.toHaveClass(/menu-open/);
    });

    test('no horizontal overflow anywhere on the page', async ({ page }) => {
        await page.goto('/');
        await scrollThrough(page);
        const { scrollW, clientW, offenders } = await page.evaluate(() => {
            const vw = document.documentElement.clientWidth;
            const bad = [];
            document.querySelectorAll('body *').forEach((el) => {
                const r = el.getBoundingClientRect();
                if (r.width && r.right > vw + 1) {
                    // ignore content intentionally clipped by an overflow:hidden ancestor
                    let p = el.parentElement;
                    let clipped = false;
                    while (p && p !== document.body) {
                        const s = getComputedStyle(p);
                        if (['hidden', 'clip'].includes(s.overflowX) && p.getBoundingClientRect().right <= vw + 1) {
                            clipped = true;
                            break;
                        }
                        p = p.parentElement;
                    }
                    if (!clipped && getComputedStyle(el).position !== 'fixed') bad.push(`${el.tagName}.${el.className}`);
                }
            });
            return { scrollW: document.documentElement.scrollWidth, clientW: vw, offenders: bad.slice(0, 5) };
        });
        expect(offenders).toEqual([]);
        expect(scrollW).toBeLessThanOrEqual(clientW);
    });

    test('external profile links are correct and open safely', async ({ page }) => {
        await page.goto('/');
        await scrollThrough(page);
        const links = await page.locator('a[target="_blank"]').evaluateAll((as) =>
            as.map((a) => ({ href: a.href, rel: a.rel }))
        );
        expect(links.length).toBeGreaterThan(0);
        for (const l of links) {
            expect(l.rel).toContain('noopener');
            expect([LINKEDIN, GITHUB, 'https://vaanamtech.com/']).toContain(l.href);
        }
        await expect(page.locator(`a[href="mailto:selvakumararu1820@gmail.com"]`).first()).toBeAttached();
        await expect(page.locator('a[href="tel:+919524615684"]')).toBeAttached();
    });

    test('LinkedIn opens in a new tab on desktop', async ({ page }) => {
        test.skip(isMobileLayout(page), 'desktop only (mobile uses app deep link)');
        await page.goto('/');
        const [popup] = await Promise.all([
            page.waitForEvent('popup'),
            page.locator('#home').getByRole('link', { name: 'LinkedIn profile' }).click(),
        ]);
        // the popup starts at about:blank; wait for the navigation to commit (not for LinkedIn to load)
        await popup.waitForURL(/linkedin\.com/, { waitUntil: 'commit', timeout: 15000 });
        await popup.close();
    });

    test('content matches the resume', async ({ page }) => {
        await page.goto('/');
        await scrollThrough(page);
        const body = page.locator('main');
        for (const text of [
            'Software Developer',
            'Vaanam Technologies',
            'May 2025 – Present',
            'Engineered 50+ production features for Flutter mobile and .NET Web API applications.',
            'Optimized SQL queries, reducing average response time by 30%',
            'Data Science Intern',
            'Ceasura Technologies',
            'Jan 2023 – Apr 2023',
            'improving forecast accuracy by 20%',
            'StudioMart 2.0',
            '2,500+',
            'Max-E Online Exam Portal',
            '500+',
            'Student Material Portal',
            'ASP.NET MVC',
            '300+',
            'Master of Computer Applications',
            'Anna University',
            '8.1',
            'Bachelor of Computer Applications',
            'Bharathidasan University',
            '7.8',
            'Claude 101',
            'Claude Code in Action',
            'Firebase Console',
            'Unit Testing',
        ]) {
            await expect(body.getByText(text, { exact: false }).first(), text).toBeAttached();
        }
        // removed content that the resume no longer supports
        await expect(body.getByText(/Ticket Reduction|MySQL|Photoshop|Azure|Stripe/)).toHaveCount(0);
    });

    test('basic accessibility checks', async ({ page }) => {
        await page.goto('/');
        await scrollThrough(page);
        const report = await page.evaluate(() => {
            const issues = [];
            document.querySelectorAll('img').forEach((i) => !i.hasAttribute('alt') && issues.push(`img without alt: ${i.src}`));
            document.querySelectorAll('a, button').forEach((el) => {
                const name = (el.getAttribute('aria-label') || el.textContent || '').trim();
                if (!name) issues.push(`unnamed ${el.tagName}: ${el.outerHTML.slice(0, 80)}`);
            });
            document.querySelectorAll('input, textarea').forEach((el) => {
                if (!document.querySelector(`label[for="${el.id}"]`)) issues.push(`unlabelled field: ${el.name}`);
            });
            const levels = [...document.querySelectorAll('h1,h2,h3,h4')].map((h) => +h.tagName[1]);
            levels.forEach((l, i) => i && l - levels[i - 1] > 1 && issues.push(`heading jump h${levels[i - 1]}→h${l}`));
            const ids = [...document.querySelectorAll('[id]')].map((e) => e.id);
            ids.filter((id, i) => ids.indexOf(id) !== i).forEach((id) => issues.push(`duplicate id: ${id}`));
            if (document.documentElement.lang !== 'en') issues.push('missing lang');
            return issues;
        });
        expect(report).toEqual([]);

        // keyboard: first Tab reaches the skip link, which moves focus target to <main>
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.keyboard.press('Tab');
        await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
    });

    test('reduced motion: content is immediately visible', async ({ browser }) => {
        const ctx = await browser.newContext({ reducedMotion: 'reduce' });
        const page = await ctx.newPage();
        await page.goto('http://localhost:4173/');
        await page.waitForTimeout(400);
        // far below the fold and never scrolled to: must still be fully visible
        const opacities = await page
            .locator('#experience li, #projects article, #contact form')
            .evaluateAll((els) => els.map((el) => +getComputedStyle(el.closest('li, article, div') ?? el).opacity));
        expect(Math.min(...opacities)).toBe(1);
        await ctx.close();
    });

    test('contact form validates required fields', async ({ page }) => {
        await page.goto('/#contact');
        const submit = page.getByRole('button', { name: /send message/i });
        await submit.click();
        const valid = await page.locator('#user_name').evaluate((el) => el.checkValidity());
        expect(valid).toBe(false);
        await page.fill('#user_email', 'not-an-email');
        expect(await page.locator('#user_email').evaluate((el) => el.checkValidity())).toBe(false);
    });
});
