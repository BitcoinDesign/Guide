---
layout: guide
title: New address type
description: How wallets can switch defaults and guide users when bitcoin adds a quantum-resistant address type.
nav_order: 2
parent: Quantum-ready wallet
permalink: /guide/quantum-ready-wallet/new-address-type/
main_classes: -no-top-padding -stacked-tables
image: https://bitcoin.design/assets/images/guide/quantum-ready-wallet/quantum-ready-wallet-address-preview.jpg
images_after_migration:
    - file: migration-complete
      alt: "Confirmation screen with a green check: 2 coins moved. 0.4710 BTC is in the new address type. 0.2485 BTC can move later. Next steps: Save updated backup, lets any app find your new addresses. Update saved addresses, exchanges, employer, regular payers. Replace donation address, it has been used before. We’ll keep watching your old addresses. Done button."
      caption: "Next steps after a migration, including where old addresses may still be saved."
    - file: payment-old-address
      alt: "Home screen with a balance of 0.7345 BTC. A notice: Payment to an old address. 0.0150 BTC arrived at Exchange withdrawals. To stop this, give the exchange a new address. Buttons: Move 0.0150 BTC, Copy new address. Send and Receive buttons. Activity: Received today, Old address, +0.0150. Moved to new address type last month, 0.4710."
      caption: "A payment to an address from before the migration, with the label that tells the user who sent it."
images_signing:
    - file: hardware-signing-progress
      alt: "Sign on your device. Sending 0.0500 BTC. An illustration of a signing device. Coin 2 of 3, about 1 min left, with a progress bar. Quantum-resistant signatures take longer. Keep your device connected. Nothing has been sent yet. Cancel button."
      caption: "Progress and an explanation while a signing device works."
    - file: signing-interrupted
      alt: "Sign on your device screen with an unplugged cable icon. Signing stopped. Your device disconnected at coin 2 of 3. Nothing has been sent. Coin 1, signed. Coin 2, not received, safe to sign again. Coin 3, waiting. Buttons: Reconnect and continue, Cancel payment."
      caption: "An interrupted signing session, with a safe way to continue."
---

<!--

Editor's notes

Part of the quantum-ready wallet reference design. See the editor's notes on the landing page
(guide/quantum-ready-wallet/landing-page.md) for status, to-dos and shared mock data.

-->

{% include picture.html
   image = "/assets/images/guide/quantum-ready-wallet/quantum-ready-wallet-address.jpg"
   retina = "/assets/images/guide/quantum-ready-wallet/quantum-ready-wallet-address@2x.jpg"
   mobile = "/assets/images/guide/quantum-ready-wallet/quantum-ready-wallet-address-mobile.jpg"
   mobileRetina = "/assets/images/guide/quantum-ready-wallet/quantum-ready-wallet-address-mobile@2x.jpg"
   alt-text = "The letters bc1z, the start of a possible new address type, in front of swirling streaks of blue, orange and white light."
   width = 1600
   height = 600
   layout = "full-width"
%}

# New address type
{:.no_toc}
---

<nav class="glossary-toc" markdown="1" aria-label="Table of contents">
* Table of contents
{:toc}
</nav>

---

This page covers Phase 1 of the [quantum-ready wallet]({{ '/guide/quantum-ready-wallet/' | relative_url }}) reference design. See the [assumptions]({{ '/guide/quantum-ready-wallet/#assumptions' | relative_url }}) for all phases. It assumes bitcoin has activated a new address type that can hold quantum-resistant spending conditions. As in the leading proposal of December 2026, called Waystone, each address can combine quantum-resistant ways to spend (SHRINCS) with ways to spend on a larger elliptic curve (P-521). Today's curve (secp256k1) can be added on top of either, but not used on its own. In this phase, the main job of the wallet is to switch defaults and help users move their coins, at a pace that makes sense for them.

## Switch the default

<div class="center" markdown="1">

{% include quantum-wallet-mockup.html
   name = "receive-new-address-type"
   alt-text = "Receive screen with a QR code, a New address type label and the address in groups of four characters. Copy and Share buttons. Below, an option: Use older address type, for senders that can’t pay to the new type."
   caption = "The new address type as the default, with a fallback for senders."
   ratio = "390 / 844"
   max-width = 250
   layout = "float-right-desktop"
%}

Make the new address type the default for receiving and for change. This is the single most important decision, as most users will never change it themselves.

As with SegWit and Taproot, some services may not be able to send to the new address type at first. Keep a fallback option to show an older address type when a sender does not support the new one. See [address compatibility]({{ '/guide/glossary/address/#address-compatibility' | relative_url }}). If a [deadline]({{ '/guide/quantum-ready-wallet/deadlines-and-recovery/' | relative_url }}) blocks payments to older address types, remove this fallback before it, and use only the new type for change.

</div>

## Always include a quantum-resistant path

In the leading proposal, an address of the new type can hold several ways to spend. A quantum-resistant path uses SHRINCS, on its own or together with a signature on a larger elliptic curve (P-521). An elliptic curve path uses P-521 alone. Either one can add a signature with today's curve (secp256k1) on top, which can only add security. The elliptic curve path keeps payments small, and can support extended public keys once there are standards for the larger curve.

But P-521 is not quantum-resistant, and may need to be switched off one day. Bitcoin won't require addresses to include a quantum-resistant path, so it's up to wallets. Coins without one could then only be protected by taking them from their owners, or not at all.

- **Never create an address without a quantum-resistant path.** This applies to receiving, change, and migration.
- **Check wallet setups you import.** If a [descriptor]({{ '/guide/glossary/#output-script-descriptor' | relative_url }}) has no quantum-resistant path, explain the risk and offer to move the coins to a setup that has one.
- **Make the backup cover every path,** including the quantum-resistant one that may rarely be used.
- **Keep the model simple for users.** An everyday way to sign, and a quantum-resistant backup that is always there, is enough for most people. They don't need the names of the methods.
- **Check signing devices.** Only let users rely on the new address type once their signing device can sign with the quantum-resistant path.
- **Let users test the backup path.** A path that is never used may turn out not to work when it's finally needed, for example because a key or wallet setup detail is missing from the backup. Signing devices can check this by creating a quantum-resistant signature that the wallet verifies, without sending anything. For extra certainty, offer an optional small payment through that path, and show its cost.

### Choose how to sign

Which combination to sign with is a decision for the wallet, not for each payment.

| Approach | Trade-off |
|---|---|
| Everyday signing with the elliptic curve path, quantum-resistant backup | Lowest fees, and can work with extended public keys. Payments use the larger signatures only if the elliptic curve path is switched off. |
| Quantum-resistant and elliptic curve signatures together | Higher fees. Stays safe if either one fails, including mistakes in new signing software. |
| Adding today's curve on top of any of these | About 64 bytes more per signature. May reassure users and teams who trust today's curve the most. Quantum-resistant signatures with today's curve, without P-521, are also possible. |

Whichever the wallet picks, describe it in plain words, such as everyday signing and a quantum-resistant backup.

## Guide migration

Offer a migration flow that shows:

1. Which coins would move, starting with the most exposed. Coins in older address types that are not exposed can move later, but would need to move before any [deadline]({{ '/guide/quantum-ready-wallet/deadlines-and-recovery/' | relative_url }}).
2. The estimated fee, with the option to wait for lower fees.
3. Whether coins move together or separately. By default, move coins separately if they have different labels or sources, or if any came from a public address like a donation page. Otherwise, move them together to save fees. Explain the privacy trade-off and let users change it.
4. A summary after completion, with next steps such as saving an updated backup and updating saved addresses.

{% include quantum-wallet-mockup.html
   name = "migration-flow"
   alt-text = "Four screens of a migration flow. 1, Move to the new address type. Start with coins whose keys are visible. Needs attention, 2 coins, 0.4710, selected. Taproot, 1 coin, optional, 0.1200. Other coins, 2 coins, can move later, 0.1285. Review 2 coins button. 2, When should this happen? No rush. Quiet times cost less. Now, next block, 4,200 sats. Within a day, recommended, 1,100 sats, selected. When fees are low, could take a week, 600 sats. Continue button. 3, Together or separately? Moving coins together shows they belong to the same person. Together, lowest fee, links the 2 coins. Separately, spread over a few hours, more private, about 1,100 sats more, selected. Total fee 2,200 sats. Confirm and sign button. 4, Your coins are on their way. 2 transactions over the next few hours. We’ll let you know when they confirm. Sending 0.4710 BTC. Move later 0.2485 BTC. Keep your recovery phrase. It still restores this wallet, including the new addresses. Done button."
   strip = true
   caption = "Phase 1. Most exposed coins first, a clear fee choice, an honest privacy trade-off, and a reminder to keep the backup."
%}

Encourage users to migrate early and when fees are low. If deadlines are announced later, many users may try to move at the same time, which can push fees up. Small coins are affected most. In some cases, the fee to move a small coin may be higher than its value.

Waiting for low fees is good advice while quantum attacks are a distant risk. If [on-spend attacks]({{ '/guide/how-it-works/quantum-risk/#two-kinds-of-attacks' | relative_url }}) start to look plausible, a transaction that waits a long time to confirm leaves its public key exposed for longer, so revisit this default.

## Show progress and handle problems

<div class="center" markdown="1">

{% include quantum-wallet-mockup.html
   name = "migration-partly-done"
   alt-text = "Moving coins screen. 1 of 2 moves confirmed, 0.4210 of 0.4710 BTC, with a progress bar. Savings, confirmed yesterday, 0.4210. Donations, 0.0500. Sent 2 days ago. Not confirmed yet, the fee is too low. Speed up button, about 1,400 sats. Your coins are safe while it waits. This coin’s key is now visible, so it’s best to finish the move. Also open on 1 other device, which knows about this move."
   caption = "A migration that is partly done, with one payment stuck."
   ratio = "390 / 844"
   max-width = 250
   layout = "float-right-desktop"
%}

A migration often involves several transactions, signed and confirmed over hours or days. Users need to see where things stand, and what to do if something goes wrong.

| State | What to show |
|---|---|
| Scheduled | Which transactions will be sent, and roughly when. |
| Sent | The amount on its way, and that it is waiting for confirmation. Avoid saying coins have moved before they are confirmed. |
| Stuck | That the fee is too low for current conditions, with an option to [speed it up]({{ '/guide/glossary/#replace-by-fee-rbf' | relative_url }}). |
| Partly done | Which coins have moved and which have not, with a way to continue. |
| Canceled or failed | That no coins were lost, which transactions were not sent, and how to try again. Only transactions that haven't been sent can be canceled. A sent transaction can only be replaced by one with a higher fee. If it revealed the coins' keys, suggest finishing the move soon. |

Two details deserve extra care. First, if transactions are sent later, something has to send them. That is either the app running in the background, which is unreliable on phones, or a server that holds the signed transactions, which has privacy and trust costs. A server can't raise the fee of a transaction it holds, and anyone who receives the transaction can broadcast it until the coins are spent elsewhere. Be clear with users about which one your wallet uses.

Second, if the same wallet is open on another device, that device needs to know about the migration. Otherwise it may show outdated balances, or try to spend coins that are already on their way.

A simple model helps with both. Treat the blockchain and the pool of unconfirmed transactions as the source of truth, and store only the plan: which coins to move, the transactions waiting to be signed, and when to send them. Set aside the coins in the plan so they aren't spent elsewhere, and share the plan with the user's other devices, encrypted. If the wallet is restored partway through, rebuild the progress from the blockchain and drop plans whose coins have already moved.

</div>

## Handle small coins

<div class="center" markdown="1">

{% include quantum-wallet-mockup.html
   name = "small-coin"
   alt-text = "Coin details for Old change, 1,800 sats, January 2020, older address type. Moving it costs more than it’s worth. The fee today is about 2,200 sats. A switch, turned on: Move when fees are low, together with other coins. After March 3, 2033, it may only be recoverable through a slower, more expensive process. Mute reminders for this coin button."
   caption = "Being honest when a coin is worth less than the fee to move it. The coin and date are examples."
   ratio = "390 / 844"
   max-width = 250
   layout = "float-right-desktop"
%}

Moving a coin costs a fee, no matter how small the coin is. When fees are high, the fee can come close to the value of a small coin, or even exceed it.

- Show the fee next to the value of the coins being moved.
- When the fee is half the coin's value or more, suggest waiting for lower fees, or moving small coins together, and explain the privacy trade-off.
- When the fee is more than the coin's value, say so, and let users mute reminders about it. For example: *"Moving this coin would cost more than it's worth. We won't remind you about it."* Muted coins are still included in the totals shown in [deadline reminders]({{ '/guide/quantum-ready-wallet/deadlines-and-recovery/#escalate-in-stages' | relative_url }}).
- Encourage users to move small coins during quiet periods, well before any deadline.

</div>

## Keep watching old addresses

Others may keep paying to a user's old addresses long after migration. Exchanges with saved withdrawal addresses, employers, donation pages, and old payment requests are common examples. Keep watching older addresses after migration, show incoming payments clearly, and offer to move them.

After migration, remind users where their old addresses might still be saved, for example: *"Update your address with exchanges, your employer, and anyone who pays you regularly."* Addresses that are reused on purpose, such as donation addresses, are better replaced with new ones, or with [silent payments]({{ '/guide/how-it-works/silent-payments/' | relative_url }}) once they support the new address type. Today's silent payments use Taproot outputs, which show their public key.


{% include quantum-wallet-mockup-gallery.html pages = page.images_after_migration %}

## Expect larger transactions

Quantum-resistant signatures are much larger than today's signatures. How much a payment from the new address type costs depends on how it is signed:

| Way of spending | Signature size | Simple payment |
|---|---|---|
| Today's signatures, for comparison | About 64 to 72 bytes | About 150 vB |
| Elliptic curve (P-521) | 131 bytes | A little more than today |
| Quantum-resistant (SHRINCS), with a reliable signature count | 548 to 4,615 bytes | From about 290 vB |
| Quantum-resistant (SHRINCS), without one | Up to 5,777 bytes | About 1,600 vB |
| Combined | The sum of the signatures used. Today's curve adds about 64 bytes. | |

A simple payment here means one coin in, and a payment plus change out. Sizes are rough estimates from early discussions, and fees scale with them.

Use the expected way of spending when estimating fees and choosing coins. Moving coins *into* the new address type is not affected as much, since that transaction is still signed with today's signatures.

Larger transactions also affect signing devices that exchange data through QR codes or NFC. They may need more QR codes, animated codes, or more time to transfer.

Explain higher fees in the [send flow]({{ '/guide/daily-spending-wallet/sending/' | relative_url }}) where they occur, so they don't come as a surprise.

## Expect slower signing

When spending from the new address type, creating quantum-resistant signatures on a signing device may take from a few seconds to several minutes for some methods, especially the larger ones, depending on the device. Today's signing flows assume this is instant. Show progress, explain why it takes longer, say what happens if the user cancels, and make sure users do not disconnect devices too early. If signing is interrupted, say what was signed, that nothing was sent, and let users continue where they left off.


{% include quantum-wallet-mockup-gallery.html pages = page.images_signing %}

## Update backups

<div class="center" markdown="1">

{% include quantum-wallet-mockup.html
   name = "backup-stateful-keys"
   alt-text = "Backup screen: How your new keys work. Keep your recovery phrase. Two things are different. Sign from one device at a time: your keys count their signatures on this device. Payments cost more after a restore: a restored wallet uses a larger signature type to stay safe. The updated backup lets any app find your new addresses. Buttons: Save wallet backup, Continue."
   caption = "Explaining what changes about backups, without casting doubt on them."
   ratio = "390 / 844"
   max-width = 250
   layout = "float-right-desktop"
%}

Some quantum-resistant signature methods must count how many signatures a key has made. SHRINCS, in the leading proposal, makes its smallest signatures this way. If a device loses that count, for example after restoring from an older backup, signing again with the small signatures can put funds at risk. This changes how backups work:

- A recovery phrase may still restore the keys, but the wallet needs to avoid reusing an old count after restoring. SHRINCS switches to its larger, slower signatures after restoring to stay safe.
- Wallets that sign day to day with the elliptic curve path don't need the count for everyday payments. The quantum-resistant path is then a backup, and its larger signatures are acceptable.
- Save the new count before a signature leaves the device, on storage that can't be rolled back to an older version. The [SHRINCS guidance](https://github.com/SHRINCS/shrincs-bip/blob/main/docs/state.md) rules out ordinary files, databases, cloud storage, and the blockchain as the only copy. Signing devices can keep a small check value and let the companion app store the count.
- Never reusing addresses also avoids most of the risk of signing twice with the same count.
- If a wallet is open on several devices that sign with the same keys, each needs its own share of signatures, or has to use the larger signature type. One option is a separate quantum-resistant key for each device. Devices that don't sign can still show balances and prepare payments. The details depend on which method bitcoin adopts.
- A recovery phrase only restores coins in the new address type if the restoring app knows where to look. Until there is a standard way to find them, back up the wallet setup (descriptor) as well, even for single-key wallets.
- Payments signed with and without the count look different on the blockchain, and may reveal how many signatures a key has made. This is still being worked on.
- It is not settled how quantum-resistant keys are derived from a recovery phrase. SHRINCS keys can't be derived from an extended public key like today's keys. If one quantum-resistant key is used across many addresses, spending through it could link them. Back up the wallet setup until there is a standard.
- Backups that include wallet setup details, such as for multi-key wallets, need to be updated after migration. An older backup may not know about the new addresses.

Explain this in simple terms, without making users doubt their existing backups.

</div>

---

{% include next-previous.html
   previousUrl = "/guide/quantum-ready-wallet/today/"
   previousName = "Today"
   nextUrl = "/guide/quantum-ready-wallet/deadlines-and-recovery/"
   nextName = "Deadlines and recovery"
%}
