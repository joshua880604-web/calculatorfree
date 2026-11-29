import test from 'node:test';
import assert from 'node:assert/strict';
import { calculatorBreadcrumbs, pageBreadcrumbs, breadcrumbSchema } from '../src/lib/breadcrumbs';
import { calculators, routeFor } from '../src/lib/catalog';
import { categoryPages } from '../src/lib/category-pages';
import { calculatorSchema, categoryPageSchema } from '../src/lib/seo';
import { navigationHref } from '../src/lib/navigation';

const config = { origin: 'https://www.calculatorfree.io', indexable: true };

test('Calculator breadcrumbs preserve a real category parent and the actual current title', () => {
  const calc = calculators.find(c => c.id === 'amortization')!;
  const items = calculatorBreadcrumbs(calc, routeFor(calc.id));
  assert.deepEqual(items.map(i => i.name), ['Calculators', 'Mortgage & Housing', 'Amortization Calculator']);
  assert.deepEqual(items.map(i => navigationHref(i.path)), ['/financial-calculator', '/real-estate-calculator', '/amortization-calculator']);
});

test('All seven category directories have one ancestor, including the catalog real-estate directory', () => {
  assert.equal(categoryPages.length, 7);
  for (const page of categoryPages) {
    const items = pageBreadcrumbs(page.heading, page.path);
    assert.equal(items.length, 2);
    assert.equal(items.at(-1)!.name, page.heading);
    assert.equal(new Set(items.map(i => navigationHref(i.path))).size, items.length);
    const schema = categoryPageSchema(page, config)['@graph'].find(n => n['@type'] === 'BreadcrumbList');
    assert.deepEqual(schema, breadcrumbSchema(items, config));
  }
});

test('Calculator structured data uses the same labels and canonical destinations as navigation', () => {
  for (const calc of calculators.filter(c => c.id !== 'real-estate')) {
    const items = calculatorBreadcrumbs(calc, routeFor(calc.id));
    const data = calculatorSchema({ ...calc, intro: '', modes: [] }, config)['@graph'].find(n => n['@type'] === 'BreadcrumbList');
    assert.deepEqual(data, breadcrumbSchema(items, config));
    assert.equal(new Set(items.map(i => navigationHref(i.path))).size, items.length);
    assert.equal(breadcrumbSchema(items, config)!.itemListElement.at(-1)!.item, config.origin + navigationHref(routeFor(calc.id)));
  }
});

test('Information pages include their current names, while the main directory has no false parent', () => {
  for (const [name, path] of [['About', '/about.html'], ['Privacy', '/privacy.html'], ['Financial disclaimer', '/disclaimer.html'], ['Methodology', '/methodology.html']]) {
    assert.equal(pageBreadcrumbs(name, path).at(-1)!.name, name);
    assert.equal(pageBreadcrumbs(name, path).length, 2);
  }
  assert.equal(pageBreadcrumbs('Calculators', '/financial-calculator.html').length, 1);
  assert.equal(pageBreadcrumbs('Calculators', '/financial-calculator').length, 1);
});

test('No public origin or single-item path produces invented breadcrumb schema', () => {
  assert.equal(breadcrumbSchema(pageBreadcrumbs('About', '/about.html'), { indexable: false }), undefined);
  assert.equal(breadcrumbSchema(pageBreadcrumbs('Calculators', '/financial-calculator.html'), config), undefined);
});
