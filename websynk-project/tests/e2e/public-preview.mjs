import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium, expect } from '@playwright/test';
import { industries, industryPath, serviceCatalogue } from '../../apps/dashboard/lib/catalogue.ts';

const catalogue = serviceCatalogue.flatMap(group => group.items);
const publicPaths = ['/', '/services/', '/about/', '/industries/', '/process/', '/contact/',
  ...new Set(catalogue.map(item => item.href)), ...industries.map(item=>industryPath(item.slug))];
const auditPaths = process.env.E2E_INDUSTRIES ? publicPaths.filter(path=>path.startsWith('/industries/')) : publicPaths;

const origin = process.env.E2E_ORIGIN || 'http://127.0.0.1:3100';
const directory = 'tests/artifacts/redesign';
await mkdir(directory, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.E2E_CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
});
try {
  const page = await browser.newPage();
  await page.route('https://www.googletagmanager.com/**', route => route.fulfill({ body: '' }));
  const snapshots = new Map();
  const links = new Set();
  for (const path of auditPaths) {
    await page.setViewportSize({ width: 1440, height: 960 });
    const response = await page.goto(origin + path, { waitUntil: 'domcontentloaded' });
    assert.equal(response?.status(), 200, path);
    assert.equal(await page.locator('h1').count(), 1, path);
    assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), 'https://websynk.in' + path);
    if (path.startsWith('/industries/') && path !== '/industries/') {
      assert.equal(await page.locator('[data-journey]').count(),1,path);
      assert.equal(await page.getByRole('heading',{name:'Illustrative visitor journey',exact:true}).count(),0,path);
      assert.ok(await page.locator('main a[href*="/contact/?package="]').count(),path);
    }
    if (path.startsWith('/services/') && path !== '/services/') {
      assert.ok(await page.locator('main img, main aside ol').count(), `${path} visual`);
      const enquiry = page.locator('main a[href*="/contact/?"]').first();
      assert.ok(await enquiry.count(), `${path} enquiry`);
      const item = catalogue.find(item => item.href === path);
      if (item?.enquire) assert.match(await page.locator('meta[name="robots"]').getAttribute('content'), /noindex/);
    }
    snapshots.set(path, await page.locator('[id]').evaluateAll(nodes => nodes.map(node => node.id)));
    for (const href of await page.locator('a[href]').evaluateAll(nodes => nodes.map(node => node.href))) {
      const url = new URL(href);
      if (url.origin === origin) links.add(url.pathname + url.search + url.hash);
    }
    for (const width of [1440, 390, 320, 768, 1024]) {
      await page.setViewportSize({ width, height: 960 });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${path} overflow at ${width}`);
      const representative = ['/', '/services/', '/services/seo-content/', '/services/technical-seo/', '/services/google-ads/', '/services/meta-ads/', '/services/white-label-outsourcing/', '/industries/real-estate/', '/industries/healthcare/', '/industries/manufacturing/', '/industries/saas/'].includes(path);
      if ((width === 1440 || width === 390) && (!process.env.E2E_REPRESENTATIVE || representative)) {
        await page.locator('img[loading="eager"], header img').evaluateAll(images => Promise.all(images.map(image => image.decode())));
        const name = path.split('/').filter(Boolean).join('-') || 'home';
        await page.screenshot({ path: `${directory}/${name}-${width}.png`, fullPage: true, caret: 'initial' });
      }
    }
    console.log(path);
  }
  for (const target of links) {
    const url = new URL(target, origin);
    if (!snapshots.has(url.pathname)) {
      const response = await page.request.get(url.href, { maxRedirects: 0 });
      assert.ok([200, 301, 307, 308].includes(response.status()), target);
    } else if (url.hash) {
      assert.ok(snapshots.get(url.pathname).includes(decodeURIComponent(url.hash.slice(1))), target);
    }
  }
  assert.equal((await page.request.get(origin + '/services/no-such-service/')).status(), 404);
  assert.equal((await page.request.get(origin + '/industries/no-such-industry/')).status(), 404);
  const sitemap = await (await page.request.get(origin + '/sitemap.xml')).text();
  const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1]);
  const pricingRedirect = await page.request.get(origin+'/pricing/',{maxRedirects:0});
  assert.equal(pricingRedirect.status(),308);
  assert.equal(pricingRedirect.headers().location,'/contact/#consultation');
  assert.ok(!sitemapUrls.includes('https://websynk.in/pricing/'));
  assert.ok(![...links].some(href=>href.startsWith('/pricing/')));
  assert.equal(new Set(sitemapUrls).size,sitemapUrls.length,'duplicate sitemap URLs');
  const retiredSeo = '/services/seo-services/';
  const retainedSeo = '/services/seo-content/';
  for (const alias of [retiredSeo,'/seo-services-greater-noida/']) {
    const redirect = await page.request.get(origin+alias,{maxRedirects:0});
    assert.equal(redirect.status(),308,alias);
    assert.equal(redirect.headers().location,retainedSeo,alias);
  }
  assert.ok(!sitemapUrls.includes('https://websynk.in'+retiredSeo));
  assert.ok(![...links].some(href=>href.startsWith(retiredSeo)));
  await page.goto(origin+retainedSeo+'#seo-services');
  await page.locator('#seo-services').waitFor({state:'visible'});
  await page.getByRole('link',{name:'Bring this brief to your consultation'}).click();
  assert.equal(await page.locator('#enquiry-service').inputValue(),'SEO and local search');
  await page.goto(origin+'/contact/?package=SEO%20Services#consultation');
  assert.equal(await page.locator('#enquiry-service').inputValue(),'SEO and local search');
  for (const item of industries) assert.ok(sitemap.includes('<loc>https://websynk.in'+industryPath(item.slug)+'</loc>'));
  for (const item of catalogue) {
    assert.equal(sitemap.includes(`<loc>https://websynk.in${item.href}</loc>`), !item.enquire, item.href);
  }
  await page.setViewportSize({width:1440,height:960});
  await page.goto(origin+'/industries/',{waitUntil:'networkidle'});
  for (const width of [1440,390]) {
    await page.setViewportSize({width,height:960});
    if (width===390) await page.locator('summary[aria-controls="agency-mobile-navigation"]').click();
    const nav=page.getByRole('navigation',{name:width===390?'Mobile navigation':'Main navigation'});
    const toggle=nav.getByLabel('Toggle industries menu');
    if (width===1440) await toggle.hover();
    else await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded','true');
    const hrefs=await nav.locator('[data-industry-directory] a').evaluateAll(anchors=>anchors.map(anchor=>anchor.getAttribute('href')));
    assert.deepEqual(hrefs,industries.map(item=>industryPath(item.slug)));
    await nav.getByLabel('Toggle industries menu').focus();
    await page.keyboard.press('Escape');
  }
  await page.goto(origin+'/industries/manufacturing/',{waitUntil:'domcontentloaded'});
  await page.getByRole('link',{name:'Plan Your Manufacturing Catalogue'}).first().click();
  assert.equal(await page.locator('#enquiry-service').inputValue(),'Manufacturing');
  await page.locator('#enquiry-name').fill('Preview Check');
  await page.locator('#enquiry-phone').fill('9999912345');
  await page.locator('#enquiry-project').fill('A sample enquiry about a searchable industry catalogue.');
  await page.locator('input[name="consent"]').check();
  await page.getByRole('button',{name:'Continue to WhatsApp'}).click();
  const draft=await page.getByRole('link',{name:'Open WhatsApp draft'}).getAttribute('href');
  assert.match(new URL(draft).searchParams.get('text'),/Manufacturing/);
  console.log(`Verified ${auditPaths.length} pages and ${links.size} internal targets, industry menus and enquiry preselection.`);
} finally {
  await browser.close();
}
