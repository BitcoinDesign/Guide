---
layout: guide
title: Today
description: What wallets can do about quantum exposure before any change to bitcoin.
nav_order: 1
parent: Quantum-ready wallet
permalink: /guide/quantum-ready-wallet/today/
main_classes: -no-top-padding -stacked-tables
image: https://bitcoin.design/assets/images/guide/quantum-ready-wallet/quantum-ready-wallet-today-preview.jpg
images_move:
    - file: move-review-segwit
      alt: "Review screen. Moving 2 coins, 0.4710 BTC, to Your wallet, new SegWit address. Sent separately. Fee about 2,200 sats. A note: You may need to move these coins again when bitcoin adds a new address type. Until then, their keys stay hidden. Above the button: We will never ask for your recovery phrase. Buttons: Move coins, Cancel."
      caption: "In Phase 0, coins move to a SegWit address, and the flow says they may need to move again."
    - file: sweep-paper-wallet
      alt: "Paper wallet screen. Found on this key: 0.0230 BTC, 1 coin, November 2017. A notice: Move it into your wallet. Your recovery phrase can’t restore this key, and future recovery may not cover it. To Your wallet, with a check mark, new address. Fee about 1,100 sats. Above the buttons: Don’t use this paper wallet again afterwards. Buttons: Move to my wallet, Cancel."
      caption: "Sweeping a paper wallet into a wallet with a recovery phrase. The coin is an example."
---

<!--

Editor's notes

Part of the quantum-ready wallet reference design. See the editor's notes on the landing page
(guide/quantum-ready-wallet/landing-page.md) for status, to-dos and shared mock data.

-->

{% include picture.html
   image = "/assets/images/guide/quantum-ready-wallet/quantum-ready-wallet-today.jpg"
   retina = "/assets/images/guide/quantum-ready-wallet/quantum-ready-wallet-today@2x.jpg"
   mobile = "/assets/images/guide/quantum-ready-wallet/quantum-ready-wallet-today-mobile.jpg"
   mobileRetina = "/assets/images/guide/quantum-ready-wallet/quantum-ready-wallet-today-mobile@2x.jpg"
   alt-text = "A glossy, shield-shaped badge floating in front of swirling streaks of blue, orange and white light."
   width = 1600
   height = 600
   layout = "full-width"
%}

# Today
{:.no_toc}
---

<nav class="glossary-toc" markdown="1" aria-label="Table of contents">
* Table of contents
{:toc}
</nav>

---

This page covers Phase 0 of the [quantum-ready wallet]({{ '/guide/quantum-ready-wallet/' | relative_url }}) reference design: the time before any change to bitcoin. See the [assumptions]({{ '/guide/quantum-ready-wallet/#assumptions' | relative_url }}) for all phases. Most exposure comes from how coins were used, not from their address type. This means wallets can make a real difference today.

## Stop creating new exposure

<div class="center" markdown="1">

{% include quantum-wallet-mockup.html
   name = "send-used-address"
   alt-text = "Review screen. You send 0.0500 BTC. To bc1q 9x4f, shortened, 7k2m. Fee 850 sats. A notice: This address was used before. Its public key is visible. Ask the recipient for a new address. Button: Copy request. At the bottom: Send anyway, Cancel."
   caption = "A gentle warning when paying to an address that has been spent from."
   ratio = "390 / 844"
   max-width = 250
   layout = "float-right-desktop"
%}

- **Avoid address reuse.** Generate a new address for every payment request, and always send change to a new address. See [address reuse]({{ '/guide/glossary/address/#address-reuse' | relative_url }}).
- **Warn before paying to an address that has been spent from.** Coins sent there land on an address whose public key is already visible. A short note helps, for example: *"This address has already been used to send bitcoin. Ask the recipient for a new address."* Make asking for a new address the main action, and sending anyway the secondary one. Checking an address requires looking up its history. Some wallet backends can't do this, and others reveal the lookup to a server, so weigh the privacy cost.
- **Protect extended public keys.** An [extended public key]({{ '/guide/glossary/#extended-public-key-xpub-ypub-zpub' | relative_url }}) reveals all public keys of a wallet, including future ones. Only share it with services when needed, and look up individual addresses instead where possible. If it has already been shared, moving coins within the same wallet doesn't hide their keys from that service. Offer to create a new wallet or account instead.
- **Send to future address types.** Accept any valid SegWit address, including versions that don't exist yet, as described in [BIP-350](https://github.com/bitcoin/bips/blob/master/bip-0350.mediawiki). Users can then pay to new address types as soon as they exist.

</div>

## Show exposure per coin

<div class="center" markdown="1">

{% include quantum-wallet-mockup.html
   name = "coin-list"
   alt-text = "Coin list screen. 5 coins, 0.7195 BTC. A highlighted card: 2 coins need attention. Their public keys are visible. Moving them hides the keys again. Button: Move 2 coins. The list shows Savings and Donations marked Needs attention, Salary marked Taproot, key visible, and two coins with no label."
   caption = "Exposure labels in the coin list, with a direct way to act."
   ratio = "390 / 844"
   max-width = 250
   layout = "float-right-desktop"
%}

Help users understand which of their coins are exposed, without alarming them about coins that are fine. A simple approach uses three levels, shown in the coin list and on each coin's detail screen.

</div>

| Level | Applies to | Label and action |
|---|---|---|
| Needs attention | Very early coins sent directly to a public key (P2PK) or to a bare multi-key script, and coins whose public key has been revealed by an earlier spend | A clear label, an explanation, and a one-tap option to move the coins |
| Informational | [Taproot]({{ '/guide/glossary/address/#taproot-address---p2tr' | relative_url }}) addresses | A neutral note, no warning color, no prompt to move |
| None | SegWit and older addresses that have never been spent from | No label today |

These levels describe *exposure*: whether a coin's public key is visible today. Later, address type and signature type matter too. Rules that phase out today's signatures would affect every coin that can only be spent with them, including ones whose keys were never revealed. The table below shows how the guidance for each kind of coin changes across phases.

| Coin | Phase 0 | Phase 1 | Phases 2 and 3 |
|---|---|---|---|
| Needs attention | Move now | Move first | Move before deadline |
| Taproot | Info only | Can wait | Move before deadline |
| SegWit and older, never spent from | No label | Can wait | Move before deadline |
| New address type, with a quantum-resistant path | - | No action | No action |
| New address type, elliptic curve only | - | Move | Move. Deadlines for older types don't apply, but switching off P-521 would. |

Coins in the new address type are only safe from future rule changes if they can also be spent with a quantum-resistant signature. A wallet should never create coins without such a path (see [new address type]({{ '/guide/quantum-ready-wallet/new-address-type/#always-include-a-quantum-resistant-path' | relative_url }})), but it may find them in imported wallet setups.

<div class="center" markdown="1">

{% include quantum-wallet-mockup.html
   name = "coin-detail-taproot"
   alt-text = "Coin screen. 0.1200 BTC, Salary, June 2025. Address type Taproot. Address bc1p 7ra2, shortened, q0hd. Confirmations 78,210. A neutral note with an info icon: Public key visible. A future bitcoin upgrade may protect coins like this without moving them. Nothing to do now. Button: Learn more."
   caption = "A neutral note on a Taproot coin, with no prompt to act."
   ratio = "390 / 844"
   max-width = 250
   layout = "float-right-desktop"
%}

For coins that need attention, a fix already exists: moving them to a new address puts them behind a key that hasn't been revealed yet. The old key stays visible, but no longer controls any coins. In Phase 0, the destination needs to be an address type that hides the public key, such as a new native SegWit (P2WPKH) address. Moving coins to a new Taproot address would leave them exposed at rest, so wallets that only use Taproot need a second address type for this. Coins moved now may need to move again once bitcoin adds a new address type. Say so in the flow, for example: *"You may need to move these coins again when bitcoin adds a new address type. Moving now hides their keys until then."*

For Taproot coins, experts disagree on whether moving them is worth it today, since a future upgrade may make it possible to protect them without moving. The leading proposal for an upgrade, as of December 2026, doesn't include such a way, so revisit this note as proposals develop. For now, a suitable note could read:

*"Taproot addresses show their public key on the blockchain. A future bitcoin upgrade may make it possible to protect coins like this one without moving them. There's nothing you need to do right now."*

</div>

For [coin control]({{ '/guide/glossary/#coin-control' | relative_url }}) users, the exposure level can be one more attribute alongside labels and amounts. For users who do not manage individual coins, a summary on the wallet's security or settings screen is enough.

## Work out which coins are exposed

A coin needs attention if any public key that can spend it has been revealed. To check this, a wallet can look at four things:

1. **The output type.** Coins sent directly to a public key (P2PK) or to a bare multi-key script always show their keys. Taproot outputs show their output key, which is informational in Phase 0.
2. **The history of each key, not just the address.** A key is revealed once any output that uses it has been spent. If the same key is used in several addresses, as in some older wallets and with imported keys, spending from one reveals it for all of them. This includes spends that were broadcast but replaced or never confirmed.
3. **The whole script.** Spending from a multi-key address reveals every key in the script. Spending a Taproot output through one of its hidden paths reveals the keys on that path, and the key the Taproot address was built from.
4. **What the wallet has shared.** When the wallet exports an extended public key or wallet setup, or signs a message, store that fact and treat the affected keys as revealed. [Wallet labels](https://github.com/bitcoin/bips/blob/master/bip-0329.mediawiki) can carry a note like this when exporting, though there is no standard field for it yet.

Some exposure is invisible to the wallet. Examples are extended public keys shared from another app, payment details given to a coordinator, keys imported elsewhere, and keys known to lightning peers. Say this plainly where exposure is explained, for example: *"This is based on what this wallet knows. If you shared your wallet details with other apps or services, they may see more."*

## Help users move exposed coins

When a user opens an old wallet, restores a backup, or has coins that need attention, offer to move them to a new address of a type that hides the public key. Show the fee, and explain that combining several coins in one transaction can reveal that they belong to the same person. See [wallet privacy]({{ '/guide/how-it-works/wallet-privacy/' | relative_url }}).

Coins from paper wallets, imported keys, and old wallets without a recovery phrase are not necessarily exposed. But if future recovery rules rely on recovery phrases, these coins may have no recovery path. Offer to sweep them into a wallet that has one.

{% include quantum-wallet-mockup-gallery.html pages = page.images_move %}

## Explain without alarming

<div class="center" markdown="1">

{% include quantum-wallet-mockup.html
   name = "quantum-readiness-info"
   alt-text = "Quantum readiness screen. Bitcoin is preparing for quantum computers. They may one day break today’s signatures. Nobody knows when. A box: What you need to do. Nothing right now. Your wallet will guide you when new options arrive. A checklist: No coins need attention. Recovery phrase backed up. Ready for new address types. A note with a shield icon: Only enter your recovery phrase in this app or on your signing device. Link: Read more about quantum risk."
   caption = "An info page in settings, shown for a wallet with no coins that need attention."
   ratio = "390 / 844"
   max-width = 250
   layout = "float-right-desktop"
%}

Most users need very little information right now: there is nothing they need to do yet, and their wallet will guide them when new options are available. Wallets can say this, and point to any coins that need attention:

*"Bitcoin is preparing for future quantum computers. Your wallet will guide you when new options are available. Right now, only the coins marked in your wallet need attention."*

Place this kind of information in settings or a help page, and only surface it in the main interface when a user has coins that need attention. It is also a good place for a standing reminder about where the recovery phrase belongs. See [protect users from scams]({{ '/guide/quantum-ready-wallet/#protect-users-from-scams' | relative_url }}).

</div>

## Proofs of ownership (optional)

Some tools and proposals let users create a timestamped proof today, without moving coins. Some prove that a user controls their current addresses, others link those addresses to future quantum-resistant keys. This could help users keep access to their coins later, but only if bitcoin's future rules recognize such proofs.

There are also risks. A proof made with today's signatures can reveal the public key of an address that was hidden, and many tools depend on a third party to store the proofs. For now, this is at most an advanced feature for cautious users, best placed in settings.

---

{% include next-previous.html
   previousUrl = "/guide/quantum-ready-wallet/"
   previousName = "Quantum-ready wallet"
   nextUrl = "/guide/quantum-ready-wallet/new-address-type/"
   nextName = "New address type"
%}
