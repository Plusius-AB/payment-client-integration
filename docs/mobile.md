# Mobile payments

Add a payment experience to an iOS or Android app using checkout data supplied by your platform provider.

```mermaid
sequenceDiagram
    actor Shopper
    participant App as Your app
    participant Platform as Your platform provider
    participant SDK as Payment SDK

    Shopper->>App: Start payment
    App->>Platform: Request checkout
    Platform-->>App: Checkout data
    App->>SDK: Open payment screen
    Shopper->>SDK: Pay
    SDK-->>App: Return to app
    App->>Platform: Request payment status
    Platform-->>App: Current status
```

## Get started

1. Ask your platform provider how to securely obtain checkout data and payment status.
2. Obtain the ACI checkout ID from your platform provider.
3. Follow the [mobile SDK guide](https://plusius.docs.oppwa.com/integrations/mobile-sdk) to install the SDK and present the payment screen.
4. After the SDK returns control, ask your platform provider for payment status. An SDK callback or app return is not confirmation.

Keep API keys out of your app and use the SDK's payment screens rather than building your own card-entry form. The payment provider documents native iOS and Android support; check hybrid compatibility with your platform provider.

## More detail

- [Ready-to-use checkout screens](https://plusius.docs.oppwa.com/integrations/mobile-sdk/prebuilt-ui)
- [iOS and Android setup](https://plusius.docs.oppwa.com/integrations/mobile-sdk/first-integration)
- [Asynchronous payment flows](https://plusius.docs.oppwa.com/integrations/mobile-sdk/prebuilt-ui/asynchronous-payments) — check that the instructions apply to your SDK version.
