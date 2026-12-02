import assert from 'node:assert/strict';
import { startBuiltSite } from '../tests/helpers/site-server.mjs';

const site = await startBuiltSite();
try {
  const sitemap = await fetch(site.origin + '/sitemap.xml');
  assert.equal(sitemap.status, 200);
  const paths = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(match => new URL(match[1]).pathname);
  const queue = new Set(['/', ...paths]);
  const titles = new Set();
  const descriptions = new Set();
  const issues = [];
  const images = new Set();
  for (const path of queue) {
    const response = await fetch(site.origin + path, { redirect: 'manual' });
    assert.equal(response.status, 200, path);
    const html = await response.text();
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(title && !titles.has(title), `Missing or duplicate title: ${path}`);
    assert.ok(description && !descriptions.has(description), `Missing or duplicate description: ${path}`);
    titles.add(title);
    descriptions.add(description);
    const decoded = value => value.replace(/&(?:amp|quot|apos|#x27|lt|gt);/g, 'x');
    if (decoded(title).length < 50 || decoded(title).length > 60) issues.push(`${path} title length ${decoded(title).length}`);
    if (decoded(description).length < 140 || decoded(description).length > 155) issues.push(`${path} description length ${decoded(description).length}`);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, path);
    assert.ok(html.includes(`rel="canonical" href="https://websynk.in${path}"`), path);
    assert.ok(html.includes('property="og:title"') && html.includes('name="twitter:card"'), path);
    const image = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
    if (image) images.add(new URL(image).pathname);
    else issues.push(`${path} missing social image`);
    const noindex = /<meta name="robots" content="[^"]*noindex/.test(html);
    if (paths.includes(path) === noindex) issues.push(`${path} sitemap and indexability disagree`);
    if (/THOUGHTFULLY DIFFERENT|THE EVERYDAY EDIT|Make room for good things|The everyday collection|\[ADD [A-Z ]+\]/i.test(html)) issues.push(`${path} public placeholder or template text`);
    for (const match of html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)) JSON.parse(match[1]);
    for (const match of html.matchAll(/<a\b[^>]* href="(\/[^"<>]*)"/g)) {
      const url = new URL(match[1], site.origin);
      if (url.origin === site.origin && !url.pathname.split('/').at(-1)?.includes('.')) queue.add(url.pathname);
    }
    console.log(path, title);
  }
  assert.equal((await fetch(site.origin + '/seo-check-missing/', {
    redirect: 'manual',
  })).status, 404);
  for (const image of images) assert.equal((await fetch(site.origin + image, {redirect:'manual'})).status, 200, image);
  console.log(`Checked ${queue.size} pages and the 404 response.`);
  if (issues.length) {
    console.error(issues.join('\n'));
    process.exitCode = 1;
  }
} finally {
  await site.stop();
}
