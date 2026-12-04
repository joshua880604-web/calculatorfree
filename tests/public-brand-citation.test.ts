import test from 'node:test';
import assert from 'node:assert/strict';
import {hasDisallowedReference} from '../scripts/check-public-brand.mjs';
import {mkdtempSync, mkdirSync, copyFileSync, writeFileSync, readFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';

const page = 'out/credit-card-minimum-payment-calculator.html';
const url = 'https://www.calculator.net/credit-card-calculator.html';
const labels = ['Calculator.net credit-card page', 'Calculator.net: credit-card calculator'];

test('Public-brand scan allows only the exact reviewed citation in the credit page and its RSC', () => {
  const html = '<th>' + labels[0] + '</th><a href="' + url + '">' + labels[1] + '</a>';
  assert.equal(hasDisallowedReference(page, html), false);
  let rsc = JSON.stringify({headers: labels, href: url, children: labels[1]});
  for (let depth = 0; depth < 3; depth++) {
    assert.equal(hasDisallowedReference(page, rsc), false);
    assert.equal(hasDisallowedReference(page + '.txt', rsc), false);
    rsc = JSON.stringify(rsc);
  }
});

test('Public-brand scan rejects unapproved URLs including suffixes of the approved citation', () => {
  for (const target of [url + '?ref=other', url + '#other', url + '/extra', url + '.evil', 'https://www.calculator.net/', 'https://www.calculator.net/loan-calculator.html', 'https://evil.example/?u=' + url]) {
    assert.equal(hasDisallowedReference(page, '<a href="' + target + '">Other</a>'), true, target);
    assert.equal(hasDisallowedReference(page + '.txt', JSON.stringify({href: target})), true, target);
  }
  assert.equal(hasDisallowedReference(page, '<p>calculator.net recommends this</p>'), true);
});

test('Public-brand scan still rejects the approved reference in all other output locations', () => {
  for (const file of ['out/index.html', 'out/coast-fire-calculator.html', 'out/_next/static/chunk.js', 'out/other.json', 'out/sitemap.xml', 'out/credit-card-minimum-payment-calculator/index.html']) {
    assert.equal(hasDisallowedReference(file, JSON.stringify({href: url})), true, file);
  }
});

test('Public-brand scan preserves detection of escaped and encoded domains', () => {
  for (const domain of ['calculator.net', 'calculator\\u002enet', 'calculator\\x2enet', 'calculator%2enet', 'calculator&#46;net', 'calculator&#x2e;net']) {
    assert.equal(hasDisallowedReference(page, '<p>' + domain + '</p>'), true, domain);
    assert.equal(hasDisallowedReference('out/other.js', JSON.stringify(domain)), true, domain);
  }
});

test('The real finalize-static import entry runs the brand scan and fails on an unapproved exported file', () => {
  const root = mkdtempSync(join(tmpdir(), 'credit-brand-gate-'));
  try {
    mkdirSync(join(root, 'scripts'));
    mkdirSync(join(root, 'out'));
    mkdirSync(join(root, 'docs/financial-clone/evidence'), {recursive: true});
    copyFileSync(new URL('../scripts/check-public-brand.mjs', import.meta.url), join(root, 'scripts/check-public-brand.mjs'));
    const entry = join(root, 'scripts/finalize-static.mjs');
    writeFileSync(entry, "await import('./check-public-brand.mjs');\n");
    writeFileSync(join(root, 'out/credit-card-minimum-payment-calculator.html'), '<a href="' + url + '">' + labels[1] + '</a>');
    assert.match(execFileSync(process.execPath, [entry], {cwd: root, encoding: 'utf8'}), /Public export domain check passed/);
    const evidence = join(root, 'docs/financial-clone/evidence/public-brand-scan.json');
    assert.equal(JSON.parse(readFileSync(evidence, 'utf8')).passed, true);
    writeFileSync(join(root, 'out/unrelated.js'), JSON.stringify({href: url}));
    assert.throws(() => execFileSync(process.execPath, [entry], {cwd: root, encoding: 'utf8', stdio: 'pipe'}), /Disallowed reference domain/);
    const failure = JSON.parse(readFileSync(evidence, 'utf8'));
    assert.equal(failure.passed, false);
    assert.deepEqual(failure.violations, ['out/unrelated.js']);
  } finally {
    rmSync(root, {recursive: true, force: true});
  }
});
