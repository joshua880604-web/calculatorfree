import test from 'node:test';
import assert from 'node:assert/strict';
import { sitemapEntries } from '../src/lib/seo';
import { sitemapGroups, sitemapResponse, sitemapSections } from '../src/lib/sitemaps';

const config = { origin: 'https://www.calculatorfree.io', indexable: true };

test('The four sitemaps partition every maintained URL exactly once without changing dates', () => {
  const groups = sitemapGroups(config);
  assert.deepEqual(groups.map(g => g.section), [...sitemapSections]);
  assert.deepEqual(groups.map(g => g.entries.length), [180, 168, 144, 13]);
  const entries = groups.flatMap(g => g.entries);
  assert.equal(new Set(entries.map(e => e.url)).size, entries.length);
  const sort = (a: { url: string }, b: { url: string }) => a.url.localeCompare(b.url);
  assert.deepEqual(entries.toSorted(sort), sitemapEntries(config).toSorted(sort));
});

test('Calculator pages, directory hubs, guides and terms have the intended ownership', () => {
  const groups = sitemapGroups(config);
  for (const [path, section] of [
    ['/amortization-calculator', 'calculators'], ['/scientific-calculator', 'calculators'],
    ['/guides/', 'guides'], ['/guides/credit-card-minimum-payment-and-payoff-time/', 'guides'],
    ['/glossary/', 'glossary'], ['/glossary/debt-to-income-ratio/', 'glossary'],
    ['/financial-calculator', 'pages'], ['/real-estate-calculator', 'pages'],
    ['/business-calculators', 'pages'], ['/about', 'pages'], ['/embed-resources', 'pages'],
  ]) {
    const group = groups.filter(g => g.entries.some(e => e.url === config.origin + path));
    assert.deepEqual(group.map(g => g.section), [section], path);
  }
});

test('The stable index points to the four child XML files, not the content pages', async () => {
  const response = sitemapResponse('index', config);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('Content-Type'), 'application/xml; charset=utf-8');
  const xml = await response.text();
  assert.match(xml, /<sitemapindex xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9">/);
  assert.deepEqual([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]),
    sitemapSections.map(section => `${config.origin}/sitemap-${section}.xml`));
  assert.doesNotMatch(xml, /<lastmod>|<url>/);
});

test('Child XML preserves canonical URLs and leaves unknown update dates absent', async () => {
  const xml = await sitemapResponse('calculators', config).text();
  assert.match(xml, /<urlset xmlns=/);
  assert.match(xml, /<url><loc>https:\/\/www.calculatorfree.io\/boat-loan-calculator<\/loc><lastmod>2026-12-31<\/lastmod><\/url>/);
  assert.match(xml, /<url><loc>https:\/\/www.calculatorfree.io\/amortization-calculator<\/loc><lastmod>2026-12-31<\/lastmod><\/url>/);
  assert.match(xml, /<url><loc>https:\/\/www.calculatorfree.io\/scientific-calculator<\/loc><\/url>/);
  assert.doesNotMatch(xml, /\.html<\/loc>|<priority>|<changefreq>/);
});

test('Missing origin and disabled indexing expose no URLs in the index or children', async () => {
  for (const preview of [{ indexable: false }, { origin: config.origin, indexable: false }]) {
    for (const section of ['index', ...sitemapSections] as const) {
      const xml = await sitemapResponse(section, preview).text();
      assert.doesNotMatch(xml, /<loc>|<lastmod>/);
    }
  }
});

test('Alternate origins and bare production host use the existing URL normalization', async () => {
  const alternate = { origin: 'https://finance.example', indexable: true };
  assert.match(await sitemapResponse('calculators', alternate).text(), /https:\/\/finance.example\/amortization-calculator.html<\/loc>/);
  const bare = { origin: 'https://calculatorfree.io', indexable: true };
  assert.match(await sitemapResponse('index', bare).text(), /https:\/\/www.calculatorfree.io\/sitemap-calculators.xml/);
});
