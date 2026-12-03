const mountedContainers = new WeakSet();

function validIntegrity(value) {
  if (typeof value !== 'string') return false;
  const match = /^(sha256|sha384|sha512)-([A-Za-z0-9+/]+={0,2})$/.exec(value);
  if (!match) return false;
  try {
    const bytes = atob(match[2]);
    return bytes.length === { sha256: 32, sha384: 48, sha512: 64 }[match[1]];
  } catch {
    return false;
  }
}

export async function mountAciWidget({ container, checkoutId, integrity, expiresAt, widgetScriptUrl, returnUrl, brands, googlePay }) {
  if (!container) {
    throw new Error('A container is required');
  }
  if (mountedContainers.has(container)) {
    throw new Error('A widget is already mounted in this container');
  }
  if (typeof checkoutId !== 'string' || !checkoutId.trim()) {
    throw new Error('An ACI checkout ID is required');
  }
  if (expiresAt !== undefined) {
    const expiry = Date.parse(expiresAt);
    if (!Number.isFinite(expiry) || expiry <= Date.now()) {
      throw new Error('The session is expired or has an invalid expiry');
    }
  }
  if (!validIntegrity(integrity)) {
    throw new Error('A valid per-session SRI hash is required');
  }
  const scriptUrl = new URL(widgetScriptUrl);
  if (scriptUrl.protocol !== 'https:' || scriptUrl.username || scriptUrl.password ||
      scriptUrl.pathname !== '/v1/paymentWidgets.js' || scriptUrl.search || scriptUrl.hash) {
    throw new Error('A configured HTTPS widget script URL is required');
  }
  const resultUrl = new URL(returnUrl);
  if (resultUrl.protocol !== 'https:' || resultUrl.username || resultUrl.password) {
    throw new Error('A configured HTTPS return URL is required');
  }
  if (!Array.isArray(brands) || !brands.length ||
      brands.some((brand) => typeof brand !== 'string' || !/^[A-Za-z0-9_-]+$/.test(brand))) {
    throw new Error('At least one configured payment brand is required');
  }

  scriptUrl.searchParams.set('checkoutId', checkoutId);
  const form = container.ownerDocument.createElement('form');
  form.className = 'paymentWidgets';
  form.action = resultUrl.href;
  form.dataset.brands = brands.join(' ');

  const script = container.ownerDocument.createElement('script');
  script.src = scriptUrl.href;
  script.integrity = integrity;
  script.crossOrigin = 'anonymous';

  if (googlePay) {
    const view = container.ownerDocument.defaultView;
    view.wpwlOptions = { ...view.wpwlOptions, googlePay };
  }

  mountedContainers.add(container);
  try {
    await new Promise((resolve, reject) => {
      script.addEventListener('load', resolve, { once: true });
      script.addEventListener('error', () => reject(new Error('The provider widget script could not be loaded')), { once: true });
      container.append(form, script);
    });
  } catch (error) {
    form.remove();
    script.remove();
    mountedContainers.delete(container);
    throw error;
  }
}
