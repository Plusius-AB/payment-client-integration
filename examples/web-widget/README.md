# Web widget example

Display an ACI payment form using checkout data from your platform provider.

```mermaid
flowchart LR
    Platform["Your platform provider"] -->|Checkout data| Website
    Website -->|Open| Widget["Payment form"]
    Shopper -->|Pay| Widget
    Website -->|Check payment status| Platform
```

## Use the example

Get an authorized checkout ID and integrity hash from your platform provider. Configure the widget URL, return URL and payment brands in your application, not from shopper input.

```js
import { mountAciWidget } from './widget.mjs';

await mountAciWidget({
  container: document.querySelector('#checkout'),
  checkoutId: checkoutIdFromPlatformProvider,
  integrity: integrityFromPlatformProvider,
  widgetScriptUrl: configuredWidgetScriptUrl,
  returnUrl: configuredReturnUrl,
  brands: ['VISA', 'MASTER', 'APPLEPAY', 'GOOGLEPAY'],
  googlePay: {
    gatewayMerchantId: configuredEntityId,
    merchantId: configuredGoogleMerchantId, // Required for live payments.
  },
});
```

The example requires an ACI checkout ID, its integrity hash, an HTTPS widget script URL ending in `/v1/paymentWidgets.js`, and an HTTPS return URL. If your platform provider supplies an expiry, pass it as `expiresAt` so the example can reject expired checkout data. Script-loading errors are reported.

## Apple Pay and Google Pay

- **Apple Pay:** Include `APPLEPAY` in `brands`. Your site must use HTTPS and have the required domain registration and certificates. The button appears on compatible devices. See the [Apple Pay guide](https://plusius.docs.oppwa.com/integrations/widget/apple-pay).
- **Google Pay:** Include `GOOGLEPAY` and provide `gatewayMerchantId`. Live payments also require a Google `merchantId` and website approval. See the [Google Pay guide](https://plusius.docs.oppwa.com/integrations/widget/google-pay).

Ask your platform provider for the supported brands and configuration. Omit a wallet brand and its settings if it isn't enabled for your business.

A loaded form or return to your site does not confirm payment. Ask your platform provider for the payment status.

## More detail

- [Web integration guide](../../docs/web.md)
- [Payment form configuration](https://plusius.docs.oppwa.com/integrations/widget)
- [Script integrity and CSP](https://plusius.docs.oppwa.com/tutorials/pci#widgetCompliance)

Run the example tests with Node.js 20 or later:

```powershell
node --test examples\web-widget\widget.test.mjs
```

The tests use a fake DOM. Test the actual widget, payment authentication and return flow in your integration.
