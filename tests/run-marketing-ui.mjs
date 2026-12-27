import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { pathToFileURL } from "node:url";
import fs from "node:fs";
import { randomBytes } from "node:crypto";
const output = process.env.MARKETING_QA_DIR || "/tmp/jd-cinematic-qa";
fs.mkdirSync(output, { recursive: true });
const { chromium } = await import(
  pathToFileURL(process.env.UI_PLAYWRIGHT_PATH).href
);
const base = "http://127.0.0.1:3024",
  portal = process.env.PORTAL_QA_ORIGIN || "";
const server = spawn(
  process.execPath,
  [
    "node_modules/next/dist/bin/next",
    "start",
    "--hostname",
    "127.0.0.1",
    "--port",
    "3024",
  ],
  {
    env: {
      ...process.env,
      NODE_ENV: "production",
      APP_ORIGIN: base,
      JWT_SECRET: randomBytes(48).toString("hex"),
      NEXT_TELEMETRY_DISABLED: "1",
    },
    stdio: "ignore",
  },
);
let browser;
const report = [];
async function consent(context) {
  await context.addInitScript(() =>
    localStorage.setItem(
      "gdpr_cookie_consent",
      JSON.stringify({
        version: "1.0",
        timestamp: new Date().toISOString(),
        categories: { essential: true, analytics: false, marketing: false },
      }),
    ),
  );
}
try {
  let ready = false;
  for (let i = 0; i < 100; i++) {
    try {
      ready = (await fetch(base)).ok;
    } catch {}
    if (ready) break;
    await new Promise((r) => setTimeout(r, 400));
  }
  assert.ok(ready, "Production server ready");
  browser = await chromium.launch({
    headless: true,
    ...(process.env.UI_CHROMIUM_PATH
      ? { executablePath: process.env.UI_CHROMIUM_PATH }
      : {}),
  });
  for (const lang of ["ar", "fr", "nl"])
    for (const width of [320, 390, 768, 1440]) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        reducedMotion: "reduce",
        serviceWorkers: "block",
      });
      await consent(context);
      if (portal)
        await context.route(portal + "/**", (route) => {
          assert.equal(route.request().method(), "GET");
          return route.fulfill({
            contentType: "text/html",
            body: "<h1>Isolated registration handoff</h1>",
          });
        });
      const p = await context.newPage();
      const failures = [];
      p.on("pageerror", (e) => failures.push(e.message));
      const response = await p.goto(base + "/" + lang);
      assert.equal(response.status(), 200);
      const initialHtml = await response.text();
      assert.ok(initialHtml.includes('class="jd-cinema '), "Localized homepage content is rendered before hydration");
      assert.ok(initialHtml.includes('type="application/ld+json"'), "Structured data is rendered before hydration");
      const downloads = p.locator("#driver-app-downloads");
      const android = downloads.getByRole("link", { name: /Android.*APK/ });
      assert.equal(await android.getAttribute("href"), "https://github.com/infojouwdriver-commits/jd/releases/download/android-direct/jouw-driver.apk");
      const ios = downloads.getByRole("link", { name: /App Store/ });
      assert.equal(await ios.getAttribute("href"), "https://apps.apple.com/be/app/jouw-driver/id6827506924");
      assert.ok(await ios.getByText({ar: "تحميل للآيفون", fr: "Télécharger pour iPhone", nl: "Download voor iPhone"}[lang], {exact: true}).isVisible());
      assert.ok(await downloads.evaluate(el => {
        const options = el.querySelector(".jd-app-download-options");
        return options.scrollWidth <= options.clientWidth + 1;
      }), "Download cards fit the viewport");
      assert.equal(await p.locator("#experience[data-kinetic]").count(), 0);
      assert.equal(await p.locator(".jd-kinetic-motion").count(), 0);
      assert.equal(await p.locator("#experience").getByRole("heading").count(), 6);
      assert.equal(await p.locator(".jd").getAttribute("lang"), lang);
      assert.equal(await p.locator("html").getAttribute("dir"), lang === "ar" ? "rtl" : "ltr");
      const fits = await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      );
      if (!fits) {
        await p.screenshot({
          path: output + "/overflow-" + lang + "-" + width + ".png",
          fullPage: true,
        });
        fs.writeFileSync(
          output + "/overflow.json",
          JSON.stringify(
            await p.evaluate(() => ({
              width: innerWidth,
              scrollWidth: document.documentElement.scrollWidth,
              nodes: [...document.querySelectorAll("body *")]
                .map((e) => ({
                  tag: e.tagName,
                  cls: e.className,
                  rect: e.getBoundingClientRect().toJSON(),
                }))
                .filter(
                  (e) => e.rect.right > innerWidth + 1 || e.rect.left < -1,
                )
                .slice(0, 50),
            })),
            null,
            2,
          ),
        );
      }
      assert.ok(fits, "No horizontal overflow");
      // Clipping an ancestor must never conceal an overflowing control or label.
      const clipped = await p.locator(".jd-header a, .jd-header button, .jd-button, .jd-faq summary").evaluateAll((nodes) =>
        nodes.filter((e) => {
          const r = e.getBoundingClientRect();
          return r.width > 0 && (r.left < -1 || r.right > innerWidth + 1 || e.scrollWidth > e.clientWidth + 1);
        }).map((e) => ({ text: e.textContent, rect: e.getBoundingClientRect().toJSON(), scroll: e.scrollWidth, client: e.clientWidth })),
      );
      assert.deepEqual(clipped, [], "Controls and labels fit without clipping");

      await p.screenshot({ path: output + "/header-" + lang + "-" + width + ".png" });
      assert.equal(await p.locator("h1").count(), 1);
      assert.equal(
        await p.locator("link[rel=canonical]").getAttribute("href"),
        "https://jouww.com/" + lang,
      );
      assert.equal(await p.locator("link[rel=alternate][hreflang]").count(), 4);
      assert.ok(
        (
          await p.locator('script[type="application/ld+json"]').textContent()
        ).includes("FAQPage"),
      );
      const structured = JSON.parse(await p.locator('script[type="application/ld+json"]').textContent());
      const logo = structured["@graph"].find((entry) => entry["@type"] === "Organization").logo;
      const logoResponse = await p.request.get(base + new URL(logo).pathname);
      assert.equal(logoResponse.status(), 200, "Organization logo resolves publicly");
      assert.ok(logoResponse.headers()["content-type"].startsWith("image/"));
      for (const href of await p
        .locator('.jd a[href^="#"]')
        .evaluateAll((nodes) => nodes.map((n) => n.getAttribute("href"))))
        assert.ok(await p.locator(href).count(), "Anchor resolves " + href);
      assert.equal(
        await p.locator(".jd-feature-list a").getAttribute("href"),
        portal + "/driver-login",
      );
      assert.equal(
        await p.locator(".jd-company>.jd-text-link").getAttribute("href"),
        portal + "/login?portal=company",
      );
      await p.locator(".jd-faq summary").first().click();
      assert.ok(
        await p
          .locator(".jd-faq details")
          .first()
          .evaluate((e) => e.open),
      );
      await p.locator(".jd-faq summary").first().press("Enter");
      assert.equal(
        await p
          .locator(".jd-faq details")
          .first()
          .evaluate((e) => e.open),
        false,
      );
      if(width===390){
        const counts=p.locator('.jd-estimate input');
        await counts.first().fill('2');
        await counts.last().fill('2');
        const total=p.locator('.jd-estimate output bdi');
        assert.equal((await total.first().innerText()).replace(/[^0-9]/g,''),'5000');
        assert.equal((await total.last().innerText()).replace(/[^0-9]/g,''),'6050');
      }
      const register = p.locator(".jd-price button");
      await register.click();
      if (portal) {
        await p.waitForURL(portal + "/register-company?lang=" + lang);
      } else {
        const dialog = p.getByRole("dialog");
        await dialog.waitFor({ state: "visible" });
        assert.ok(await dialog.locator("input").count());
        const bounds = await dialog.evaluate((e) => {
          const r = e.getBoundingClientRect();
          return r.left >= 0 && r.right <= innerWidth + 1 && r.top >= 0 && r.bottom <= innerHeight + 1 && e.scrollWidth <= e.clientWidth + 1;
        });
        assert.ok(bounds, "Registration fits the mobile viewport");
        const stepNumbersFit = await dialog.locator(".cr-steps li > span").evaluateAll((steps) => {
          const box = document.querySelector(".cr-dialog").getBoundingClientRect();
          const rects = steps.map((step) => step.getBoundingClientRect());
          return rects.length === 4 && rects.every((r, i) => r.left >= box.left && r.right <= box.right && rects.every((other, j) => i === j || r.right <= other.left + 1 || other.right <= r.left + 1));
        });
        assert.ok(stepNumbersFit, "All four registration steps remain visible and separate");
        await p.screenshot({ path: output + "/registration-" + lang + "-" + width + ".png" });
        await p.keyboard.press("Escape");
        await dialog.waitFor({ state: "hidden" });
        await p.waitForFunction(
          (button) => document.activeElement === button,
          await register.elementHandle(),
        );
      }
      assert.deepEqual(failures, []);
      await p.screenshot({
        path: output + "/" + lang + "-" + width + ".png",
        fullPage: width === 1440,
      });
      if(portal && width===390){
        const invite=await context.newPage();
        await invite.goto(base+'/'+lang+'#invite-ABC123DEF456');
        await invite.waitForURL(portal+'/register-company?lang='+lang+'#invite-ABC123DEF456');
      }
      report.push({ locale: lang, width, reducedMotion: true, pass: true });
      await context.close();
    }
  const moods = ["arrival", "company", "fleet", "accounts", "belgium", "future"];
  for (const lang of ["ar", "fr", "nl"]) {
    for (const [width, height] of [[320, 568], [390, 844], [768, 1024], [1440, 900]]) {
      const context = await browser.newContext({ viewport: { width, height } });
      await consent(context);
      if (portal) await context.route(portal + "/**", (route) =>
        route.fulfill({ contentType: "text/html", body: "<h1>Isolated registration handoff</h1>" }));
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.goto(base + "/" + lang);
      const cinema = page.locator("#experience[data-kinetic]");
      await cinema.waitFor();
      const distance = await cinema.evaluate((node) =>
        node.offsetHeight - node.querySelector(".jd-kinetic-stage").offsetHeight);
      const active = cinema.locator("[data-active]");
      const motion = cinema.locator(".jd-kinetic-motion");
      const orbit = cinema.locator(".jd-kinetic-orbit i").first();
      let finalPosition;
      for (const [index, mood] of moods.entries()) {
        const y = distance * (index + 0.4) / moods.length;
        await page.evaluate((top) => scrollTo({ top, behavior: "instant" }), y);
        await page.waitForFunction((name) => {
          const article = document.querySelector(".jd-kinetic-beat[data-active]");
          const title = article?.querySelector(".jd-kinetic-title");
          const drops = [...(article?.querySelectorAll("[data-drop]") ?? [])];
          return article?.dataset.mood === name && title && drops.length > 0 &&
            drops.every((node) => !node.style.transform && !node.style.opacity);
        }, mood);
        assert.equal(await active.getByRole("heading").count(), 1);
        assert.equal(await cinema.getByRole("heading").count(), 1);
        const metrics = await active.evaluate((node) => {
          const stage = node.parentElement.getBoundingClientRect();
          const copy = node.querySelector(".jd-kinetic-copy").getBoundingClientRect();
          const control = node.parentElement.querySelector(".jd-kinetic-controls").getBoundingClientRect();
          return { top: stage.top, header: document.querySelector(".jd-header").getBoundingClientRect().bottom,
            fits: copy.top >= stage.top && copy.bottom <= control.top && copy.left >= 0 && copy.right <= innerWidth };
        });
        assert.ok(Math.abs(metrics.top - metrics.header) <= 1, "The stage stays under the fixed header");
        assert.ok(metrics.fits, lang + "/" + width + "/" + height + "/" + mood + " content fits");
        if (mood === "fleet") {
          const colors = await active.locator(".jd-kinetic-title > span").evaluateAll((nodes) =>
            nodes.map((node) => getComputedStyle(node).color));
          assert.deepEqual(colors, ["rgb(255, 255, 255)", "rgb(125, 159, 255)", "rgb(196, 160, 255)"]);
          assert.equal(await active.locator(".jd-kinetic-light").evaluate((node) => getComputedStyle(node).backgroundColor), "rgb(8, 15, 38)");
        }
        if ([390, 1440].includes(width)) {
          await page.screenshot({path: output + "/kinetic-" + lang + "-" + width + "-" + mood + ".png"});
        }
        finalPosition = y;
      }
      const firstTransform = await orbit.evaluate((node) => getComputedStyle(node).transform);
      await page.waitForFunction((transform) => getComputedStyle(document.querySelector(".jd-kinetic-orbit i")).transform !== transform, firstTransform);
      assert.ok(Math.abs(await page.evaluate(() => scrollY) - finalPosition) < 1, "Ambient motion runs with stationary scroll");

      await motion.click();
      assert.equal(await cinema.getAttribute("data-motion"), "paused");
      // CSS changes immediately, but the compositor can have a pending pause.
      const frozen = await orbit.evaluate(async (node) => {
        if (getComputedStyle(node).animationPlayState !== "paused") throw Error("Orbit is still running");
        const animations = node.getAnimations();
        if (!animations.length) throw Error("Orbit animation missing");
        await Promise.all(animations.map(animation => animation.ready));
        if (animations.some(animation => animation.playState !== "paused")) throw Error("Orbit did not pause");
        return getComputedStyle(node).transform;
      });
      await page.waitForTimeout(140);
      assert.equal(await orbit.evaluate((node) => getComputedStyle(node).transform), frozen);
      await page.evaluate((top) => scrollTo({ top, behavior: "instant" }), distance / 2 - 20);
      await page.waitForSelector('.jd-kinetic-beat[data-mood="fleet"][data-active]');
      await motion.click();
      assert.equal(await cinema.getAttribute("data-motion"), "playing");

      await page.evaluate((top) => scrollTo({ top, behavior: "instant" }), finalPosition);
      const action = active.getByRole("button");
      await action.waitFor();
      assert.ok(await active.getByRole("img", { name: "JOUW DRIVER" }).isVisible());
      await action.click();
      if (portal) await page.waitForURL(portal + "/register-company?lang=" + lang);
      else await page.getByRole("dialog").waitFor();
      assert.deepEqual(errors, [], "No cinematic page errors");
      await context.close();
      report.push({ locale: lang, width, height, animated: true, pass: true });
    }
  }
  for (const width of [390, 1440]) {
    const context = await browser.newContext({viewport: {width, height: 900}});
    await consent(context);
    const page = await context.newPage();
    for (const route of ['/about', '/contact']) {
      const response = await page.goto(base + route);
      assert.equal(response.status(), 200);
      const language = page.getByRole('combobox', {name: 'Language'});
      const main = page.locator('main').first();
      const heading = main.getByRole('heading', {level: 1});
      assert.ok(await heading.isVisible());
      const navigation = main.getByRole('navigation', {name: 'Pages'});
      const about = navigation.locator('a[href="/about"]');
      const labels = new Set();
      for (const locale of ['nl', 'en', 'ar', 'fr']) {
        const previous = await about.textContent();
        await language.selectOption(locale);
        await page.waitForFunction(
          (old) => document.querySelector('main nav a[href="/about"]').textContent !== old,
          previous,
        );
        labels.add(await about.textContent());
        assert.equal(await main.getAttribute('dir'), locale === 'ar' ? 'rtl' : 'ltr');
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));

      }
      assert.equal(labels.size, 4);
      assert.equal(await main.locator('form').count(), route === '/contact' ? 1 : 0);
      if (route === '/contact') {
        for (const href of ['mailto:jouw2023@gmail.com', 'tel:+32465555596', 'https://wa.me/32465555596'])
          assert.ok(await main.locator(`a[href="${href}"]`).isVisible());
        let submission;
        await page.route('**/contact/submit', async request => {
          submission=request.request().postDataJSON();
          await request.fulfill({json:{success:true}});
        });
        await main.getByLabel('Nom',{exact:true}).fill('Synthetic Visitor');
        await main.getByLabel('Adresse e-mail',{exact:true}).fill('visitor@example.invalid');
        await main.getByLabel('Motif',{exact:true}).selectOption('billing');
        await main.getByLabel('Votre message',{exact:true}).fill('Message de test sans données personnelles.');
        await main.getByRole('button',{name:'Envoyer le message'}).click();
        await main.getByRole('status').filter({hasText:'Nous avons reçu votre message.'}).waitFor();
        assert.equal(submission.topic,'billing');
        assert.equal(submission.language,'fr');
      }
      await Promise.all([
        page.waitForURL(base + '/about'),
        main.getByRole('navigation', {name: 'Pages'}).getByRole('link', {name: 'À propos'}).click(),
      ]);
      report.push({publicInfo: route, width, locales: 4, pass: true});
    }
    await page.goto(base+'/privacy-policy?lang=en');
    await page.getByRole('heading',{name:'Privacy policy',exact:true}).waitFor();
    for(const [language,locale] of [['Nederlands','nl'],['العربية','ar'],['Français','fr']]){
      await page.getByRole('link',{name:language,exact:true}).click();
      await page.waitForURL(base+'/'+locale+'/legal/privacy');
      assert.equal(await page.locator('main').first().getAttribute('dir'),locale==='ar'?'rtl':'ltr');
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    }
    await page.getByRole('link',{name:'Politique relative aux cookies',exact:true}).click();
    await page.waitForURL(base+'/fr/legal/cookies');
    await page.getByRole('heading',{name:'Politique relative aux cookies',exact:true}).waitFor();
    report.push({publicInfo:'/privacy-policy',width,locales:4,pass:true});
    await context.close();
  }
  const staticContext = await browser.newContext({ javaScriptEnabled: false });
  const staticPage = await staticContext.newPage();
  await staticPage.goto(base + "/nl");
  assert.equal(await staticPage.locator("#experience").getByRole("heading").count(), 6);
  assert.ok(await staticPage.locator('a[href="#platform"]').first().count());
  await staticContext.close();
  report.push({ noJavaScript: true, pass: true });
  fs.writeFileSync(output + "/report.json", JSON.stringify(report, null, 2));
  console.log(
    "PASS kinetic scenes, stationary motion, pause and reverse scroll, 3 locales × 4 viewports, registration, SEO and reduced motion",
  );
} finally {
  fs.writeFileSync(output + "/report.json", JSON.stringify(report, null, 2));
  await browser?.close();
  server.kill("SIGTERM");
}
