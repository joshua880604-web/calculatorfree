import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
import { ga4Bootstrap, ga4MeasurementId, ga4Origin } from '../src/lib/analytics';

const script = ga4Bootstrap({ origin: ga4Origin, indexable: true })!;
type Options = {
  origin?: string; path?: string; canonical?: string | null; robots?: string[];
  referrer?: string; ready?: string; dnt?: string; gpc?: boolean; optOut?: boolean;
};
function browser(options: Options = {}) {
  const requests: Record<string, unknown>[] = [];
  const listeners: (() => void)[] = [];
  const window: Record<string, any> = {
    location: { origin: options.origin ?? ga4Origin, pathname: options.path ?? '/savings-calculator', search: '?principal=123456', hash: '#calc=balance=765432' },
    ['ga-disable-' + ga4MeasurementId]: options.optOut,
  };
  const document = {
    readyState: options.ready ?? 'complete', title: 'Savings Calculator',
    referrer: options.referrer ?? 'https://example.com/private?balance=999#secret',
    querySelectorAll: () => (options.robots ?? ['index, follow']).map(content => ({ content })),
    querySelector: () => options.canonical === null ? null : { href: options.canonical ?? ga4Origin + '/savings-calculator' },
    createElement: () => ({}), head: { appendChild: (element: Record<string, unknown>) => requests.push(element) },
    addEventListener: (event: string, fn: () => void, settings: unknown) => {
      assert.equal(event, 'DOMContentLoaded'); assert.deepEqual(JSON.parse(JSON.stringify(settings)), { once: true }); listeners.push(fn);
    },
  };
  const context = { window, document, navigator: { doNotTrack: options.dnt, globalPrivacyControl: options.gpc }, URL };
  const run = () => runInNewContext(script, context);
  return { window, requests, listeners, run, commands: () => Array.from(window.dataLayer ?? [], (command: any) => JSON.parse(JSON.stringify(Array.from(command)))) };
}

test('GA4 is generated only for an indexable canonical production build', () => {
  assert.ok(script.includes(ga4MeasurementId));
  for (const config of [{ indexable: false, origin: ga4Origin }, { indexable: true }, { indexable: true, origin: 'https://preview.pages.dev' }]) assert.equal(ga4Bootstrap(config), undefined);
});
test('GA4 queues one sanitized page view for the confirmed stream and loads asynchronously', () => {
  const b = browser(); b.run(); b.run();
  assert.equal(b.requests.length, 1);
  assert.deepEqual(b.requests[0], { async: true, referrerPolicy: 'origin', src: 'https://www.googletagmanager.com/gtag/js?id=' + ga4MeasurementId });
  const commands = b.commands();
  assert.equal(commands.length, 4);
  assert.deepEqual(commands[2], ['config', ga4MeasurementId, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false }]);
  assert.deepEqual(commands[3], ['event', 'page_view', { send_to: ga4MeasurementId, page_location: ga4Origin + '/savings-calculator', page_referrer: 'https://example.com/', page_title: 'Savings Calculator' }]);
  assert.doesNotMatch(JSON.stringify(commands), /123456|765432|999|secret|balance|principal/);
});
test('GA4 waits until canonical, title and robots metadata have been parsed', () => {
  const b = browser({ ready: 'loading' }); b.run();
  assert.equal(b.requests.length, 0); assert.equal(b.listeners.length, 1);
  b.listeners[0](); assert.equal(b.requests.length, 1);
});
test('GA4 excludes preview, local, noncanonical, embed, data and noindex documents', () => {
  for (const options of [
    { origin: 'https://codex-test.pages.dev' }, { origin: 'http://localhost:3000' },
    { origin: 'https://calculatorfree.io' }, { path: '/embed/roi-calculator/' }, { path: '/data/example.csv' },
    { robots: ['index, follow', 'noindex, follow'] }, { robots: ['NONE'] },
    { canonical: null }, { canonical: 'invalid-url' }, { canonical: 'https://example.com/' },
    { canonical: ga4Origin + '/?balance=1000' }, { canonical: ga4Origin + '/#calc=x' },
  ]) {
    const b = browser(options); b.run(); assert.equal(b.requests.length, 0, JSON.stringify(options)); assert.equal(b.window.dataLayer, undefined);
  }
});
test('GA4 honors existing opt-out, Do Not Track and Global Privacy Control', () => {
  for (const options of [{ dnt: '1' }, { gpc: true }, { optOut: true }]) {
    const b = browser(options); b.run(); assert.equal(b.requests.length, 0); assert.equal(b.window.dataLayer, undefined);
  }
});
test('GA4 safely handles absent or invalid referrers', () => {
  for (const referrer of ['', 'not a URL']) {
    const b = browser({ referrer }); b.run(); assert.equal(b.commands()[3][2].page_referrer, '');
  }
});
