---
layout: guide
title: Cashu
description: Learn the basics of Cashu.
nav_order: 2
parent: Ecash
grand_parent: How it works
permalink: /guide/how-it-works/ecash/cashu/
image: https://bitcoin.design/assets/images/guide/how-it-works/ecash/cashu_og.jpg
main_classes: -no-top-padding
---

<!--

Editor's notes

An introduction to Cashu.

Illustration sources: https://www.figma.com/community/file/1444347139219091325/bitcoin-design-community-ecash-images

-->

{% include picture.html
   image = "/assets/images/guide/how-it-works/ecash/cashu.jpg"
   retina = "/assets/images/guide/how-it-works/ecash/cashu@2x.jpg"
   mobile = "/assets/images/guide/how-it-works/ecash/cashu-mobile.jpg"
   mobileRetina = "/assets/images/guide/how-it-works/ecash/cashu-mobile@2x.jpg"
   alt-text = "ecash overview illustration"
   width = 1600
   height = 600
   layout = "full-width"
%}

# Cashu
Cashu is an [ecash protocol]({{ '/guide/how-it-works/ecash/introduction/' | relative_url }}) that operates on a model where any user can run their own solo mint, or join existing mints run by others. This makes Cashu an easy to deploy, flexible, and agile approach to managing bitcoin-backed ecash.

## Design best practices
This page is about the unique approach of Cashu to ecash. To learn more about design aspects, check out the [design best practices]({{ '/guide/how-it-works/ecash/design-best-practices/' | relative_url }}) page.

## Cashu mints

{% include picture.html
   image = "/assets/images/guide/how-it-works/ecash/cashumint.jpg"
   retina = "/assets/images/guide/how-it-works/ecash/cashumint@2x.jpg"
   mobile = "/assets/images/guide/how-it-works/ecash/cashumint-mobile.jpg"
   mobileRetina = "/assets/images/guide/how-it-works/ecash/cashumint-mobile@2x.jpg"
   alt-text = "An illustration of how users, ecash, and a Cashu mint interact."
   caption = "How a user interacts with a Cashu mint."
   modalImage = "/assets/images/guide/how-it-works/ecash/cashumint@2x.jpg"
   width = 800
   height = 500
   layout = "full-width"
%}

A Cashu mint operates simply and centrally. One entity (the mint) handles the entire process: issuing bitcoin-backed ecash tokens when users deposit bitcoin and redeeming them when users request withdrawals. This centralized model enables fast payments but requires trust in the mint’s integrity and security.

Cashu’s design prioritizes simplicity, modularity, and speed, relying on a single operator to manage all operations. Cashu supports minting and melting over lightning (both BOLT11 invoices and BOLT12 offers) as well as on-chain bitcoin payments on mints that enable them, and mints can issue tokens denominated in sats or other currency units such as USD or EUR.

#### Pros:

* **Quick and easy setup** - Ideal for those who need a simple, low-cost solution.

* **Cost-effective** - Fewer resources are required, making it an attractive option for smaller operations.

* **Modular protocol (NUTs)** - Wallets and mints share a small mandatory core and opt into advanced capabilities as needed.

#### Cons:

* **High risk** - With all control in the hands of one operator, the risks of loss or theft are much higher. Additionally, if the server goes offline, users lose access to the mint until it’s restored.

## Protocol specifications (NUTs)

Cashu is specified through open documents called [NUTs](https://cashubtc.github.io/nuts/) (Notation, Usage, and Terminology). Designers do not need to memorize every specification, but understanding how the protocol splits mandatory foundations from optional features helps when designing mint details, payment flows, and recovery screens:

* **Mandatory core (NUT-00 to NUT-06 and NUT-20)** - Covers blind signatures, mint keys, keysets and fees, swapping, minting, melting, mint metadata, and mandatory signatures on mint quotes (which protect deposits from theft and enable deposit recovery). With Keysets V3, Cashu uses BLS12-381 blind signatures so anyone with a mint's public key can verify a proof offline.
* **Payment methods (NUT-23, NUT-25, NUT-30)** - Standardizes minting and melting via BOLT11 invoices, reusable BOLT12 offers, and on-chain bitcoin addresses.
* **Payment requests & web payments (NUT-18, NUT-24, NUT-26)** - Enables receiver-initiated Cashu payment requests (including compact Bech32m `creqB` encoding for QR codes and NFC) and in-band HTTP `402 Payment Required` (`X-Cashu`) micropayments for web APIs and AI agents.
* **Spending conditions & privacy (NUT-10, NUT-28)** - Supports Taproot-inspired Nutroot spending conditions (locking tokens to public keys, multisig, timelocks, or hash locks) and Pay-to-Blinded-Key (P2BK) so mints cannot link repeated locked spends to the same recipient.
* **Backup, recovery & reliability (NUT-07, NUT-08, NUT-09, NUT-13, NUT-17, NUT-19, NUT-27, NUT-29)** - Covers deterministic seed backups, encrypted Nostr mint-list backups, real-time WebSocket updates, overpaid lightning fee returns, cached responses for crash recovery, and batched minting.
* **Mint authentication (NUT-21, NUT-22)** - Allows gated or rate-limited mints to authenticate registered users once and issue single-use blind authentication tokens so everyday transactions remain private within the mint's user set.

## When to use Cashu

* **Rapid deployment and simple integration** - Great for projects that need to be launched quickly with minimal setup. Cashu has lightweight libraries across Rust, TypeScript, Swift, Kotlin, Go, and Python.

* **Localized or small community solutions** - Independent mints can be operated by trusted local entities to serve their communities, based on existing trust relationships and customized to local needs.

* **In-person tap-to-pay and point-of-sale** - Direct bearer-token exchange over NFC lets merchants accept contactless bitcoin payments with minimal hardware and instant settlement.

* **Embedded wallets in chat, web, and hardware apps** - Because Cashu requires no node or channel management on the client, it fits cleanly inside messengers, web apps, browser extensions, and low-power embedded devices.

* **Programmable micropayments and AI agents** - HTTP `402` (`X-Cashu`) enables pay-per-request APIs, search, media streaming, and autonomous agent payments without accounts or API keys.

## Products that use Cashu

### Wallets
- [Bey Wallet](https://www.bey.cash/)
- [Blitz](https://github.com/BlitzWallet/BlitzWallet) (lightning wallet with Cashu integration)
- [Cashu.me](https://cashu.me/) (web PWA and native iOS / Android)
- [Cashu Pixel](https://github.com/swedishfrenchpress/cashu-pixel-rs) (dedicated Raspberry Pi touchscreen hardware wallet)
- [Macadamia](https://macadamia.cash/)
- [Minibits](https://www.minibits.cash/)
- [Sovran](https://sovran.money/)
- [Zeus](https://github.com/ZeusLN/zeus) (lightning wallet with Cashu integration)

### Point-of-sale and merchant tools
- [BTCNutServer](https://github.com/cashubtc/BTCNutServer) (Cashu plugin for BTCPay Server)
- [Numo](https://numopay.org/) (Android NFC tap-to-pay point-of-sale)
- [Orchard](https://github.com/cashubtc/orchard) (web application for Cashu mint management)

### Services and tools
- [Athenut](https://athenut.com/) (pay-per-query private search)
- [Cashu-brrr](https://brrr.gandlaf.com/) (printable physical ecash banknotes)
- [Cashu Decode](https://decode.8333.space/) (V4 token decoder and editor)
- [Cashu Redeem](https://redeem.cashu.me/) (redeem Cashu tokens directly to any lightning wallet)
- [npub.cash](https://npub.cash/) (lightning addresses backed by Cashu)
- [Routstr](https://github.com/routstr) and [402forDummies](https://402fordummies.dev/) (HTTP 402 / `X-Cashu` AI and API micropayments)
- [Shopstr](https://shopstr.store/) (Nostr marketplace with built-in Cashu wallet)

For a comprehensive list of products and services that use Cashu visit [Awesome Cashu](https://github.com/cashubtc/awesome-cashu).

## Cashu resources
- [Cashu Website](https://cashu.space/)
- [Cashu Protocol Specifications (NUTs)](https://cashubtc.github.io/nuts/)
- [Cashu Documentation](https://docs.cashu.space/)
- [Cashu Development Kit (CDK)](https://cashudevkit.org/)
- [Coco](https://github.com/cashubtc/coco) and [cashu-ts](https://cashu-ts.dev/) (TypeScript wallet toolkits)
- [Internet Mint Finder](https://imf.gg/) (mint health checks and Nostr reviews)
- [Round Robin Auditor](https://audit.8333.space/) and [MintRadar](https://mintradar.org/) (mint auditing and uptime monitoring)
- [Cashu Only Mint List](https://cashumints.space/)

---

Next, learn how [Fedimint]({{ '/guide/how-it-works/ecash/fedimint' | relative_url }}) works.

{% include next-previous.html
   previousUrl = "/guide/how-it-works/ecash/introduction/"
   previousName = "Introduction"
   nextUrl = "/guide/how-it-works/ecash/fedimint/"
   nextName = "Fedimint"
%}
