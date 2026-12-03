# Shopify card payments

Accept card payments inside Shopify checkout using the ACI Worldwide Card Payments app.

```mermaid
flowchart LR
    Shopper --> Checkout["Shopify checkout"]
    Checkout --> App["Card payments app"]
    App --> Provider["Payment provider"]
```

**Apple Pay and Google Pay are not supported by ACI's currently documented Shopify apps.** The app in this guide supports cards. The separate [web widget](web.md) supports both wallets when enabled by your platform provider.

## What you'll need

- A Shopify store and permission to install and configure payment apps.
- An enabled merchant account and supported card brands. Your platform provider arranges the payment configuration with Plusius.

## Set up the app

1. Install [ACI Worldwide Card Payments](https://apps.shopify.com/aci-worldwide-credit-cards) in Shopify and approve its requested permissions.
2. Open the app in Shopify Admin and copy the **Webhook URL** shown in its configuration. Send that URL to your platform provider; it is the payment app's notification address, not your storefront URL.
3. Your platform provider arranges for Plusius to configure the webhook and payment methods in ACI. You do not need access to the ACI portal.
4. Obtain your entity ID, API key and webhook decryption key from your platform provider using a secure channel. Enter them in the app's configuration, save, then select **Return to Shopify**.
5. In Shopify's payment settings, enable test mode before activating the app for testing. Select only the card brands your business can accept.
6. Confirm your store currency and any 3D Secure settings with your platform provider. Check that a successful and a declined payment produce the expected Shopify order status, then follow your platform provider's instructions to go live.

Keep credentials in the app's configuration, never in your Shopify theme or storefront code. Ask your platform provider for help if a payment method or notification is not working.
