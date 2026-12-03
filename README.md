# Payment client integration

Add a payment experience to your website or app.

## Who is this for?

For developers building a payment experience for a business using a platform provider. You can also use these guides if you work for the platform provider.

```mermaid
flowchart LR
    Platform["Your platform provider<br/>Provides checkout data and payment status"]
    Client["Website or app<br/>Displays checkout"]
    Shopper["Shopper<br/>Pays"]
    Payment["Payment provider<br/>Processes payment"]

    Platform -->|Checkout data and status| Client
    Shopper -->|Uses| Client
    Client -->|Opens payment form| Payment
```

**Your platform provider** is the business or team that provides and supports your integration. Ask them how to obtain checkout data and payment status.

## What are you building?

| I want to… | Start here |
| --- | --- |
| Add payments to a website | [Web guide](docs/web.md) |
| Add payments to an iOS or Android app | [Mobile guide](docs/mobile.md) |
| Accept card payments on Shopify | [Shopify guide](docs/shopify.md) |
| See code for a web payment form | [Widget example](examples/web-widget/README.md) |

**Shopify:** ACI's currently documented Shopify apps do not support Apple Pay or Google Pay. The separate web widget supports both when enabled by your platform provider.

## The important bits

1. Get checkout data from your platform provider.
2. Display the payment form or SDK to the shopper.
3. Ask your platform provider for payment status. A return to your site or app does **not** confirm payment.

Keep API keys and payment credentials out of client code. These guides cover the client experience, not backend API integration.
