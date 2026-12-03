import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mountAciWidget } from './widget.mjs';

function setup() {
  const children = [];
  const container = {
    append(...elements) { children.push(...elements); },
  };
  const document = {
    defaultView: { wpwlOptions: { style: 'plain' } },
    createElement(tag) {
      const listeners = {};
      return {
        tag, dataset: {},
        addEventListener(event, callback) { listeners[event] = callback; },
        emit(event) { listeners[event](); },
        remove() { children.splice(children.indexOf(this), 1); },
      };
    },
  };
  container.ownerDocument = document;
  const options = {
    container,
    checkoutId: 'example/id?value',
    expiresAt: new Date(Date.now() + 60_000).toISOString(),
    integrity: `sha384-${Buffer.alloc(48).toString('base64')}`,
    widgetScriptUrl: 'https://widget.example.invalid/v1/paymentWidgets.js',
    returnUrl: 'https://merchant.example.invalid/checkout-return',
    brands: ['GOOGLEPAY', 'APPLEPAY', 'VISA', 'MASTER'],
  };
  return { children, document, options };
}

test('mounts an ACI form and script using the checkout ID and configured values', async () => {
  const { children, document, options } = setup();
  options.googlePay = { gatewayMerchantId: 'example-entity-id' };
  const loaded = mountAciWidget(options);
  const [form, script] = children;
  assert.equal(form.className, 'paymentWidgets');
  assert.equal(form.action, options.returnUrl);
  assert.equal(form.dataset.brands, 'GOOGLEPAY APPLEPAY VISA MASTER');
  assert.deepEqual(document.defaultView.wpwlOptions, {
    style: 'plain', googlePay: { gatewayMerchantId: 'example-entity-id' },
  });
  const scriptUrl = new URL(script.src);
  assert.equal(scriptUrl.origin, 'https://widget.example.invalid');
  assert.equal(scriptUrl.pathname, '/v1/paymentWidgets.js');
  assert.equal(scriptUrl.searchParams.get('checkoutId'), 'example/id?value');
  assert.equal(script.integrity, options.integrity);
  assert.equal(script.crossOrigin, 'anonymous');
  await assert.rejects(mountAciWidget(options), /already mounted/);
  script.emit('load');
  await loaded;
});

test('fails closed for missing integrity, expired sessions and unsafe configuration', async () => {
  const { children, options } = setup();
  await assert.rejects(mountAciWidget({ ...options, integrity: '' }), /SRI/);
  await assert.rejects(mountAciWidget({ ...options, integrity: 'sha384-invalid' }), /SRI/);
  await assert.rejects(mountAciWidget({ ...options, expiresAt: '2000-01-01T00:00:00Z' }), /expired/);
  await assert.rejects(mountAciWidget({ ...options, expiresAt: 'not-a-date' }), /invalid expiry/);
  await assert.rejects(mountAciWidget({ ...options, checkoutId: '' }), /checkout ID/);
  await assert.rejects(mountAciWidget({ ...options, widgetScriptUrl: 'http://widget.example.invalid/v1/paymentWidgets.js' }), /HTTPS/);
  await assert.rejects(mountAciWidget({ ...options, widgetScriptUrl: 'https://widget.example.invalid/v1/paymentWidgets.js?x=y' }), /widget/);
  assert.equal(children.length, 0);
});

test('reports script loading failure and removes the incomplete widget', async () => {
  const { children, options } = setup();
  const loaded = mountAciWidget(options);
  children[1].emit('error');
  await assert.rejects(loaded, /could not be loaded/);
  assert.equal(children.length, 0);
});

test('accepts a session without an optional expiry', async () => {
  const { children, options } = setup();
  delete options.expiresAt;
  const loaded = mountAciWidget(options);
  children[1].emit('load');
  await loaded;
});
