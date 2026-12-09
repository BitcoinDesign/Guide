---
layout: guide
title: Deadlines and recovery
description: How wallets can handle deadlines for older address types, recovery, early attacks and special setups.
nav_order: 3
parent: Quantum-ready wallet
permalink: /guide/quantum-ready-wallet/deadlines-and-recovery/
main_classes: -no-top-padding -stacked-tables
image: https://bitcoin.design/assets/images/guide/quantum-ready-wallet/quantum-ready-wallet-deadlines-preview.jpg
images_not_now:
    - file: reminder-not-now
      alt: "A sheet over the dimmed home screen, which shows a balance of 0.7195 BTC and a card: Move 3 coins by March 3, 2033. 0.2485 BTC is in older address types. The sheet asks: What’s holding you back? We’ll adjust reminders to fit. Options: My signing device doesn’t support it yet. Fees are too high, selected, with the note We’ll remind you when fees are lower. I’m waiting for someone else. I understand the risk. A note: You’ll see the date and amount again about 3 months before the deadline. Save button."
      caption: "Asking why, so reminders can respond instead of repeating. Dates are examples."
    - file: settings-reminders
      alt: "Quantum readiness settings. Receiving: New address type, recommended and selected, or Older address type, for senders that can’t pay to the new type. Deadlines: Payments to older address types stop, around March 2031. Older address types can’t be spent the usual way, around March 2033. A note: Estimates. They update as new blocks arrive. Reminders: Notifications switched on. Muted coins, still counted before a deadline: 1 coin."
      caption: "Deadlines, reminders and muted coins in one place. Dates are examples."
images_recovery:
    - file: dormant-wallet
      alt: "Welcome back screen, last opened May 2029. A highlighted card: 0.2485 BTC needs a recovery step. 3 coins in older address types can’t be spent the usual way since March 3, 2033. You may recover them with your recovery phrase. Button: Check recovery options. A row with a check mark: 0.4710 BTC is fine, moved to the new address type in 2029. Buttons: Go to wallet, What changed?"
      caption: "Checking a dormant wallet for affected coins before anything else. Dates are examples."
    - file: recovery-check
      alt: "Recover coins screen. 3 coins can be recovered, 0.2485 BTC. Salary 0.1200, Change 0.0970 and Birthday gift 0.0315, each marked Can be recovered. Fee about 18,000 sats, higher than a normal payment. You prove you know your recovery phrase. The proof is made on this device, and the phrase never leaves it. A note with a shield: Only enter your recovery phrase in this app or on your signing device. Button: Start recovery."
      caption: "Showing which coins can be recovered, and what it costs, before starting. The fee is an example."
    - file: recovery-not-possible
      alt: "Coin details for an imported key, 0.0040 BTC, imported March 2027, older address type. A card: This coin can’t be recovered. It came from an imported key, not your recovery phrase. Recovery only works for keys from a recovery phrase. If bitcoin adds another way, we’ll let you know. A row: What are my options? Footer: This coin stays in your wallet history."
      caption: "Being honest about a coin that can't be recovered. The coin is an example."
images_multi_key:
    - file: multi-key-rotation
      alt: "Family vault, 2 of 3. Move to new keys. Key holders ready, 1 of 3, with a progress bar. Alex’s phone: new key created. Jordan’s signing device: firmware update needed, with an Update button. Sam’s backup key: invited 3 days ago, with a Remind button. Then: 1, create the new setup. 2, everyone backs it up. 3, move funds, 2 of 3 sign. Footer: Funds stay where they are until every step is done."
      caption: "Coordinating key holders in a multi-key migration."
    - file: multi-key-holder-tasks
      alt: "Family vault, 2 of 3. Your part, Sam. Alex started moving the vault to new keys. A highlighted card: Step 2 of 4, create your new key, takes about 2 minutes, with a Create key button. Other steps: update the app, done. Back up your new key, after step 2. Sign the move, if asked, only 2 of 3 need to sign. Footer: Funds stay where they are until every step is done. Button: Message Alex."
      caption: "Each key holder sees their own steps."
---

<!--

Editor's notes

Part of the quantum-ready wallet reference design. See the editor's notes on the landing page
(guide/quantum-ready-wallet/landing-page.md) for status, to-dos and shared mock data.

-->

{% include picture.html
   image = "/assets/images/guide/quantum-ready-wallet/quantum-ready-wallet-deadlines.jpg"
   retina = "/assets/images/guide/quantum-ready-wallet/quantum-ready-wallet-deadlines@2x.jpg"
   mobile = "/assets/images/guide/quantum-ready-wallet/quantum-ready-wallet-deadlines-mobile.jpg"
   mobileRetina = "/assets/images/guide/quantum-ready-wallet/quantum-ready-wallet-deadlines-mobile@2x.jpg"
   alt-text = "A glass hourglass in front of swirling streaks of light that bend around a dark center."
   width = 1600
   height = 600
   layout = "full-width"
%}

# Deadlines and recovery
{:.no_toc}
---

<nav class="glossary-toc" markdown="1" aria-label="Table of contents">
* Table of contents
{:toc}
</nav>

---

This page covers Phases 2 and 3 of the [quantum-ready wallet]({{ '/guide/quantum-ready-wallet/' | relative_url }}) reference design. These phases may never happen. See the [assumptions]({{ '/guide/quantum-ready-wallet/#assumptions' | relative_url }}) for all phases. The page also covers what to do if attacks look possible early, and setups that need special care.

## Phase 2 - Deadlines announced

If bitcoin adopts rules that phase out older address types or today's signatures, users will need to act before specific deadlines. This is when urgency is appropriate, as long as it is tied to real events. Such rules are a separate question from the new address type. The leading proposal for it takes no position on them.

Deadlines like these are set as block heights, not dates, so any date is an estimate. Show it as one, for example *"around March 2033"*, and update it as blocks arrive. Stop waiting for low fees well before a deadline, since a payment that the new rules don't allow will not confirm once the deadline passes, no matter what fee it pays. Get deadlines from app updates, not from messages or remote settings, which scammers can imitate.

### Escalate in stages

Match the urgency of reminders to the actual timeline. A good default:

1. **Announced:** An informational note with the dates and the coins affected, and a way to learn more in the app. This is a good moment to ask for permission to send notifications, explaining what they would be used for.
2. **12 months before:** A visible but dismissible reminder on the home screen.
3. **3 months before:** A stronger reminder, with a button that opens the migration flow.
4. **Final 4 weeks:** A prominent message each time the wallet is opened. If the user has enabled notifications, send one a week, and one a day in the final week.

{% include quantum-wallet-mockup.html
   name = "reminder-escalation"
   alt-text = "Four home screens with a balance of 0.7195 BTC and increasingly prominent reminders. 1, Announced: a quiet row, New rules: move 0.2485 BTC by March 3, 2033, with Learn more. 2, 12 months before: a card, Move 0.2485 BTC by March 3, 2033. 3 coins are in older address types, with Move now and Later buttons. 3, 3 months before: a highlighted card at the top, 84 days left. Move 0.2485 BTC by March 3, 2033. After that, these 3 coins can’t be spent the usual way, with a Move 0.2485 BTC button. 4, Final 4 weeks: a sheet over the dimmed home screen, 14 days left, with a close button. Move 0.2485 BTC by March 3, 2033. 3 coins are in older address types. After the deadline, recovery is slower and costs more, if possible at all. Buttons: Move now, Remind me tomorrow."
   strip = true
   caption = "Phase 2, only if bitcoin adopts a deadline. Urgency grows with the real date, and every stage names the date, the amount and the next step. Dates are examples."
%}

Many of the people most at risk rarely open their wallet. The first time a wallet is opened after a deadline is announced, show the date and the amount affected, no matter which stage it is.

Each stage should show the estimated date and the exact coins affected. This includes every coin that can only be spent with today's signatures, not only exposed ones. If the new address type arrives before quantum-resistant signatures, that may include coins already moved. It also includes coins in the new address type that have no quantum-resistant path. Avoid vague language like "soon" or "your funds are at risk", which do not help users decide what to do.

### Let users say "not now"

Users can have good reasons not to move yet. Their signing device may not support the new address type, a cosigner may be away, coins may be locked in a time-based setup, or the fee may be higher than the coins are worth. Without a way to say so, reminders turn into nagging that users learn to ignore.

Offer a "Not now" option that asks for the reason, and respond to it:

| Reason | Response |
|---|---|
| My signing device doesn't support it yet | Check for firmware updates, and remind the user once support is available. |
| Fees are too high | Remind the user when fees are lower. |
| I'm waiting for someone else | Show who the wallet is waiting for, and offer to remind them. |
| I understand the risk | Pause reminders until the next stage. |

A dismissal should only last until the next stage, so users see the date and amount again before the deadline. Keep the deadlines, reminder settings, and muted coins together in one place in settings, so users can check and change them. Even when a reminder is prominent, keep sending and receiving available.


{% include quantum-wallet-mockup-gallery.html pages = page.images_not_now %}

### Explain blocked payments

<div class="center" markdown="1">

{% include quantum-wallet-mockup.html
   name = "send-blocked-address-type"
   alt-text = "Send screen with an address entered and outlined. Below it, a card: Bitcoin no longer accepts payments to this address type. Since March 3, 2031, no wallet can send here. Ask the recipient for a newer address. Button: Copy request message. Amount: 0.0500 BTC. The send button is disabled and reads Can’t pay to this address."
   caption = "Explaining why a payment can't be made, and what to do instead. Dates are examples."
   ratio = "390 / 844"
   max-width = 250
   layout = "float-right-desktop"
%}

The first deadline may block payments *to* older address types. If a user tries to send to such an address, the send screen needs to explain why the payment can't be made and what to do, for example: *"Bitcoin no longer accepts payments to this address type. Ask the recipient for an address in a newer format."* Make clear that no wallet can make this payment, so users don't try another app. A ready-made request message helps, for example: *"Could you send me a new address? Bitcoin no longer accepts payments to the one you gave me."*

</div>

### Reach heirs and inactive users

Some users will not open their wallet during the migration period. Others hold bitcoin on behalf of family members. Wallets can help by offering reminders through other channels, such as calendar entries or email, and by including deadlines in materials meant for heirs. Keep such messages generic and free of links. A list of email addresses tied to wallet holdings is valuable to attackers, and deadline emails with links are an obvious template for phishing. See [inheritance wallet]({{ '/guide/inheritance-wallet/' | relative_url }}).

## Phase 3 - After a deadline

If spending with today's signatures is restricted, coins left behind may only be recoverable through a special process. One proposed approach lets owners prove they know the recovery phrase their keys were created from, without revealing it. It relies on the standard way most wallets have created keys since 2012 (BIP-32), so it would not cover every coin.

The details are not known yet, but some design implications are already clear:

- **Detect dormant wallets.** When a wallet is opened for the first time in 6 months or more, or for the first time since a new reminder stage started, check for affected coins first and explain the situation before showing anything else, as in [escalate in stages](#escalate-in-stages).
- **Provide a guided recovery flow.** If recovery is possible, it will likely be more complex and expensive than a regular transaction.
- **Keep the recovery phrase in the wallet.** Recovery will be a prime target for phishing. If it involves the recovery phrase, that should only happen in the wallet or on the signing device. See [protect users from scams]({{ '/guide/quantum-ready-wallet/#protect-users-from-scams' | relative_url }}).
- **Be honest about coins that cannot be recovered.** Coins sent directly to a public key (P2PK), imported keys, and paper wallets may not have a recovery path. For small coins, recovery may cost more than the coin is worth.


{% include quantum-wallet-mockup-gallery.html pages = page.images_recovery %}

## If attacks look possible early

Quantum attacks could start to look possible before bitcoin has a new address type or any deadlines. This is the most likely moment for panic, and the phases in this design don't cover it. Wallets can prepare a plan in advance:

- **Prioritize exposed coins.** Offer to move coins that need attention first, then decide how to handle Taproot coins based on expert guidance at the time.
- **Confirm quickly.** Default to fees that confirm soon, and stop delayed or scheduled sending. A transaction that waits a long time leaves its keys visible for longer.
- **Don't combine coins carelessly.** Keep public coins, such as donations, apart from private savings, even under time pressure.
- **Communicate once, calmly.** Show a single in-app message with what is known, what is not, and what the user can do. Do not include links.
- **Ship changes in app updates.** Scammers will imitate urgent messages and remote warnings, so the wallet's own behavior should only change through updates.

### If the elliptic curve path is switched off

In the leading proposal, spending with the elliptic curve (P-521) path in the new address type can be switched off by a later upgrade. A mechanism called *Tripwire* would also switch it off automatically if someone publicly shows they can break P-521, though an attacker could choose not to. Unlike the deadlines above, this could happen at any block, without months of notice. Coins with a quantum-resistant path stay spendable, but every payment from then on uses the larger signatures. Wallets should be ready for this from the start:

- **Switch automatically.** Sign with the quantum-resistant path as soon as the switch-off happens, without asking the user to choose.
- **Re-sign waiting payments.** Unconfirmed, scheduled, or partly signed transactions that use the elliptic curve path will not confirm anymore. Prepare them again, and tell the user what changed.
- **Explain the cost once.** Payments cost more and signing takes longer. Say so calmly in the send flow, without implying that coins are in danger.
- **Learn about it from the blockchain or an app update,** never from messages, which scammers can imitate.

## Setups that need special care

### Multi-key wallets

[Multi-key]({{ '/guide/how-it-works/private-key-management/multi-key/' | relative_url }}) wallets need every key holder to be involved. Migrating means updating each signing device, creating a new wallet setup with new keys, backing it up, and moving the funds. Signing devices may get quantum-resistant features at different times. Only create the new setup once enough devices can sign with its quantum-resistant path, not just its elliptic curve path.

The two paths also behave differently with several keys. Signatures on the elliptic curve path can be combined into one, as with today's keys. Quantum-resistant signatures can't, so the quantum-resistant path needs each key holder's signature separately, which makes payments through it larger.

Treat this as a coordinated process, with an overview of which key holders have completed which steps. The [shared wallet]({{ '/guide/shared-wallet/' | relative_url }}) and [inheritance wallet]({{ '/guide/inheritance-wallet/making-changes/' | relative_url }}) reference designs show related patterns for making changes to a multi-key setup.


Common problems need a plan:

- **A key holder doesn't respond.** If the others can still sign together, they can create the new setup with a replacement key and move the funds, like [replacing a signing key]({{ '/guide/inheritance-wallet/making-changes/#replacing-davids-signing-key' | relative_url }}) in the inheritance wallet. Make clear to everyone what changes.
- **A signing device will never support the new address type.** Suggest replacing it, and treat the replacement like any other key change.
- **A deadline approaches before everyone is ready.** Show the date in the overview, and highlight who the group is waiting for.

Give each key holder their own view of what they need to do, not only the person coordinating. A migration is also a good moment for everyone to check their backups.

{% include quantum-wallet-mockup-gallery.html pages = page.images_multi_key %}

### Lightning

The keys of public [lightning]({{ '/guide/glossary/#lightning-network' | relative_url }}) channels are shared with the network while the channel is open. Making lightning quantum-resistant needs changes to both bitcoin and the lightning protocol, and there is no agreed approach yet. Migration will likely involve closing and reopening channels, which wallets and [lightning service providers]({{ '/guide/how-it-works/lightning-services/' | relative_url }}) could largely handle in the background. Channels rely on transactions signed in advance. If a deadline blocks payments to older address types, those transactions may stop working, so channels should be closed or upgraded before it.

### Time-based and inheritance setups

Setups with [custom spending conditions]({{ '/guide/how-it-works/custom-spending-conditions/' | relative_url }}), such as time-based recovery paths, may depend on address types that get phased out. Transactions signed in advance, for example for vaults or inheritance, may also stop working after a deadline. Prompt owners to rebuild these setups and sign such transactions again, and make sure the instructions for heirs reflect the new setup. Coins that can only be spent after a deadline need attention early.

### Custodial services

Much of the bitcoin exposed through address reuse is held by a small number of large custodians. They can fix this without any change to bitcoin, by rotating to new addresses. Custodial products can tell users what steps they are taking, which helps build trust.

Exchanges and payment processors also affect self-custody users. They need to accept withdrawals to the new address type early, so users have somewhere to receive. They also hold saved withdrawal addresses and extended public keys for merchants, which need to be updated after migration.

---

{% include next-previous.html
   previousUrl = "/guide/quantum-ready-wallet/new-address-type/"
   previousName = "New address type"
   nextUrl = "/guide/how-it-works/"
   nextName = "How it works"
%}
