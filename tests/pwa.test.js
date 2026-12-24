'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const dashboard = path.join(__dirname, '..', 'dashboard');

test('You-Studio exposes an installable Android-friendly web app manifest', () => {
  const html = fs.readFileSync(path.join(dashboard, 'index.html'), 'utf8');
  const manifest = JSON.parse(fs.readFileSync(path.join(dashboard, 'manifest.webmanifest'), 'utf8'));
  assert.match(html, /rel="manifest" href="\/manifest\.webmanifest"/);
  assert.equal(manifest.name, 'You-Studio — AI Video Studio');
  assert.equal(manifest.display, 'standalone');
  assert.ok(manifest.icons.some(icon => icon.src === '/app-icon.svg' && icon.purpose.includes('maskable')));
});

test('PWA service worker caches only the app shell and bypasses private API data', () => {
  const worker = fs.readFileSync(path.join(dashboard, 'sw.js'), 'utf8');
  assert.match(worker, /\/offline\.html/);
  assert.match(worker, /url\.pathname\.startsWith\('\/api\/'\)/);
  assert.match(worker, /Never cache API responses/);
  assert.match(worker, /request\.mode === 'navigate'/);
  assert.doesNotMatch(worker, /caches\.open\([^)]*\)\.then\(cache => cache\.put\(request/);
});

test('PWA install control and service worker registration are wired into the dashboard', () => {
  const html = fs.readFileSync(path.join(dashboard, 'index.html'), 'utf8');
  const script = fs.readFileSync(path.join(dashboard, 'pwa.js'), 'utf8');
  assert.match(html, /id="install-app-button"/);
  assert.match(html, /src="\/pwa\.js" defer/);
  assert.match(script, /beforeinstallprompt/);
  assert.match(script, /navigator\.serviceWorker\.register\('\/sw\.js'/);
});
