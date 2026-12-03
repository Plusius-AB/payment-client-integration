# Web payments

Show a payment form on your website using checkout data supplied by your platform provider.

```mermaid
sequenceDiagram
    actor Shopper
    participant Site as Your website
    participant Platform as Your platform provider
    participant Widget as Payment form

    Shopper->>Site: Start payment
    Site->>Platform: Request checkout
    Platform-->>Site: Checkout data
    Site->>Widget: Display payment form
    Shopper->>Widget: Pay
    Widget-->>Site: Return to website
    Site->>Platform: Request payment status
    Platform-->>Site: Current status
```

## Get started

1. Ask your platform provider how to securely obtain checkout data and payment status.
2. Obtain the ACI checkout ID and its script integrity hash from your platform provider.
3. Display the form using the [widget example](../examples/web-widget/README.md).
4. On return, ask your platform provider for the current payment status. A redirect is not confirmation; the payment may still be pending.

Do not put API keys in the browser or collect card details in your own forms. If a session is expired or has no integrity hash, contact your platform provider rather than automatically creating another payment.

## More detail

- [Payment form and supported brands](https://plusius.docs.oppwa.com/integrations/widget)
- [Widget appearance](https://plusius.docs.oppwa.com/integrations/widget/customization)
- [Script integrity and CSP](https://plusius.docs.oppwa.com/tutorials/pci#widgetCompliance)
- [Google Pay](https://plusius.docs.oppwa.com/integrations/widget/google-pay) and [Apple Pay](https://plusius.docs.oppwa.com/integrations/widget/apple-pay)

The payment provider's direct API examples are not your platform provider's checkout interface. Ask your platform provider for the right integration details.
