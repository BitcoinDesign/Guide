---
layout: guide
title: Quantum-ready wallet
description: UX reference design for a bitcoin wallet that reduces quantum exposure today and guides users through moving to quantum-resistant (post-quantum) address types.
nav_order: 9.5
has_children: true
last_reference_design: true
permalink: /guide/quantum-ready-wallet/
main_classes: -no-top-padding -stacked-tables
image: https://bitcoin.design/assets/images/guide/quantum-ready-wallet/quantum-ready-wallet-preview.jpg
---

<!--

Editor's notes

Reference design for a wallet that helps users reduce their exposure to quantum attacks today,
and prepares for a migration to quantum-resistant address types and signatures.
Background: /guide/how-it-works/quantum-risk/
Discussion: https://github.com/BitcoinDesign/Guide/issues/1133

This is a concept exploration. The protocol changes it assumes are not final. Keep the
assumptions section up to date as proposals change. Last reviewed 2026-12-18, against the
Waystone proposal posted on Delving Bitcoin on 2026-12-17 and its first 11 replies:
https://delvingbitcoin.org/t/waystone-bitcoin-cryptography-upgrade-proposal/3789
Waystone uses P2MR (BIP-360) with one leaf type, where each key has a type: P-521, SHRINCS, or
both, each optionally with secp256k1 added. It has no Tripwire, and a SHRINCS backup is optional.
These pages use "quantum-resistant path" for a spending path with SHRINCS, and "elliptic curve
path" for one with P-521 only.

To do:
- The app screens are HTML mockups, not images. Each screen is a file in
  _includes/quantum-wallet-mockups/, embedded with _includes/quantum-wallet-mockup.html (single
  screens, strips and do/don't snippets) or _includes/quantum-wallet-mockup-gallery.html
  (galleries). Styles are in _sass/minima/article/_quantum-wallet-mockup.scss. They are made for
  these pages only, not a general component system. Edit wording directly in those files, and keep
  it in sync with the alt text on the page. The phase timeline works the same way
  (_includes/diagrams/ and _sass/minima/article/_diagram.scss).
- A Figma prototype, plus remaining screens: home with a subtle Phase 0 notice, testing the
  quantum-resistant path, restoring a
  wallet after Phase 1, and error states (fee spike before a scheduled send, not enough funds
  for the fee, broadcast failure).
- Dates in the mockups (March 3, 2031 and March 3, 2033) are examples, chosen to show two
  separate deadlines as in BIP-361. Real deadlines would be block heights, so dates are estimates.
- Mock data is shared across screens: 5 coins, 0.7195 BTC. Savings 0.4210 and Donations 0.0500
  have been spent from. Salary 0.1200 is Taproot. Change 0.0970 and Birthday gift 0.0315 are
  SegWit. Moving the two coins that need attention costs about 2,200 sats in total, so rounded
  totals don't change. The small-coin and old-address screens add one example coin each, and the
  info screen shows a wallet with no coins that need attention.

-->

{% include picture.html
   image = "/assets/images/guide/quantum-ready-wallet/quantum-ready-wallet.jpg"
   retina = "/assets/images/guide/quantum-ready-wallet/quantum-ready-wallet@2x.jpg"
   mobile = "/assets/images/guide/quantum-ready-wallet/quantum-ready-wallet-mobile.jpg"
   mobileRetina = "/assets/images/guide/quantum-ready-wallet/quantum-ready-wallet-mobile@2x.jpg"
   alt-text = "An app icon with the bitcoin symbol inside two orbiting rings, like an atom, in front of swirling streaks of light that bend around a dark center."
   width = 1600
   height = 600
   layout = "full-width"
%}

# Quantum-ready wallet
{:.no_toc}
---

<nav class="glossary-toc" markdown="1" aria-label="Table of contents">
* Table of contents
{:toc}
</nav>

---

Quantum computers may one day be able to calculate private keys from public keys, which would let attackers take coins whose public key is visible. Nobody knows when this will be possible, and bitcoin's response is still being worked out. The background is explained on the [quantum and cryptographic risk]({{ '/guide/how-it-works/quantum-risk/' | relative_url }}) page.

This reference design explores how a wallet can help users through this transition. It focuses on two questions:

1. What can wallets do today, before any change to bitcoin?
2. How can wallets guide users through a migration that may take years?

One insight shapes the whole design. Most of the value in bitcoin could move to new address types within weeks, but moving every small coin would take months of block space. Even so, the bigger bottleneck is people, followed by fees for small coins. Most users will not act unless their wallet makes it easy, clear, and timely. That puts wallet design at the center of the problem.

{% include tip/open.html color="blue" label="Note" icon="info" %}

This is a rapidly evolving topic. The protocol changes this design is based on are proposals, not final decisions, and details will change. This design was last reviewed in December 2026.

{% include tip/close.html %}

## Assumptions

This design is a concept exploration. It assumes a possible sequence of events, based on proposals discussed in the bitcoin community. The background for each phase is explained in [how bitcoin might respond]({{ '/guide/how-it-works/quantum-risk/' | relative_url }}#how-bitcoin-might-respond).

- **Phase 0 - Today.** No changes to bitcoin. Wallets can only reduce exposure with existing tools. See [today]({{ '/guide/quantum-ready-wallet/' | relative_url }}today/).
- **Phase 1 - New address type.** Bitcoin activates a new address type that can hold quantum-resistant spending conditions and hides them until spending. In the leading proposal, called [Waystone](https://delvingbitcoin.org/t/waystone-bitcoin-cryptography-upgrade-proposal/3789), it offers [quantum-resistant signatures]({{ '/guide/how-it-works/quantum-risk/' | relative_url }}#quantum-resistant-signatures) from the start, plus signatures on a [larger elliptic curve]({{ '/guide/how-it-works/quantum-risk/' | relative_url }}#a-larger-elliptic-curve) (P-521) that keep payments small. Earlier designs had signatures arriving later, which could mean moving coins twice. The most debated remaining question is whether today's elliptic curve should also be allowed on its own. See [new address type]({{ '/guide/quantum-ready-wallet/' | relative_url }}new-address-type/).
- **Phase 2 - Deadlines announced.** Bitcoin may adopt rules that phase out older address types, as proposed in [BIP-361](https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki). For example, they could first block payments *to* them, and a few years later block spending *from* them. See [deadlines and recovery]({{ '/guide/quantum-ready-wallet/' | relative_url }}deadlines-and-recovery/).
- **Phase 3 - After a deadline.** Payments to older address types are blocked. After the second deadline, coins that can only be spent with today's signatures may only be recoverable through a special process, if at all. See [what happens to coins that don't move]({{ '/guide/how-it-works/quantum-risk/' | relative_url }}#what-happens-to-coins-that-dont-move).

{% include diagram.html
   name = "quantum-ready-wallet/migration-phases"
   theme = "wallet"
   alt-text = "Timeline of four phases. Phase 0, today, no protocol change. Phase 1, new address type. Phase 2, deadlines announced, if adopted. Phase 3, after a deadline, if adopted."
   layout = "full-width"
%}

Phases 2 and 3 may never happen. They are included because wallets should be prepared for them, not because they are certain. Patterns from Phases 0 and 1 are useful in every scenario.

## Design principles

### Change defaults, don't just warn

Users rarely switch address types on their own. Bitcoin's move to SegWit took years: about two to reach half of all transactions, and five or more to become the norm. Taproot was activated in 2021, and only around one in ten transaction inputs use it today. In both cases, adoption followed wallets changing their defaults.

Browsers faced a similar challenge when phasing out an outdated security standard (SHA-1). Chrome did it in clear stages: first a mild warning, then dropping the secure label, then marking affected sites as insecure, and finally no longer trusting them at all. Each stage was announced in advance.

### Be calm and specific

Fear does not lead to good decisions, and constant warnings get ignored. Use neutral labels for information, and reserve urgency for real, dated events. Every alert should tell users what is affected, why, and what they can do.

{% include do/open.html label="Do" icon="check" color="green" %}

Name the coins and amount affected, explain why in one sentence, and offer a clear next step with its cost.

{% include quantum-wallet-mockup.html
   name = "alert-calm"
   alt-text = "A calm notice with an eye icon: 2 coins need attention. 0.4710 BTC has visible public keys. Moving it hides them again. Button: Move coins, next to Fee about 2,200 sats."
   snippet = true
%}

{% include do/middle.html label="Don't" icon="forbid" color="red" %}

Use alarming colors and vague claims that do not say what is affected or why.

{% include quantum-wallet-mockup.html
   name = "alert-alarming"
   alt-text = "A red notice with a warning icon: Your bitcoin is at risk! Quantum computers could steal your funds. Secure your wallet now. A red button: Secure my wallet now."
   snippet = true
%}

{% include do/close.html %}

### Don't overclaim

Avoid terms like "quantum-proof" or "quantum-safe". As of December 2026, no wallet can sign transactions on bitcoin's main network with quantum-resistant signatures, because bitcoin does not support them yet. Some signing devices can already check firmware updates with quantum-resistant signatures. This protects the device's software, not the user's bitcoin transactions.

The same care applies once a new address type exists. Spending through its elliptic curve (P-521) path still relies on an elliptic curve, so don't describe those payments as quantum-resistant. What protects the coins is a quantum-resistant backup path, which wallets should always add.

Terms like "quantum-ready" or "ready for upgrades" are fine when they describe what the wallet can do, not a protection it offers.

{% include do/open.html label="Do" icon="check" color="green" %}

Describe what the wallet can do today, and what it will do later.

{% include quantum-wallet-mockup.html
   name = "status-accurate"
   alt-text = "Security settings. Recovery phrase: Backed up. Quantum readiness, with a gray label: Ready for upgrades. Below it: Bitcoin doesn’t support quantum-resistant signatures yet. We’ll add them when it does."
   snippet = true
%}

{% include do/middle.html label="Don't" icon="forbid" color="red" %}

Claim protection that the wallet cannot provide.

{% include quantum-wallet-mockup.html
   name = "status-overclaim"
   alt-text = "Security settings. Recovery phrase: Backed up. Quantum-proof wallet, with a green label: Protected. Below it: Your bitcoin is safe from quantum attacks with our post-quantum security."
   snippet = true
%}

{% include do/close.html %}

### Keep the recovery phrase valuable

Several recovery proposals rely on users proving that they know the [recovery phrase]({{ '/guide/glossary/#recovery-phrase' | relative_url }}) their keys were created from. Coins from imported keys, paper wallets, and wallets without a recovery phrase may be left out. Make sure users keep their [backups]({{ '/guide/how-it-works/backups/' | relative_url }}), even after moving funds.

### Build for upgrades

Choose architectures that can add new address types and signature methods later, in the spirit of the [upgradeable wallet]({{ '/guide/upgradeable-wallet/' | relative_url }}). For hardware, prefer [signing devices]({{ '/guide/how-it-works/private-key-management/external-signers/' | relative_url }}) that can receive these features through firmware updates.

### Protect users from scams

Any migration that makes the news will attract scams. Expect fake "quantum upgrade" apps, messages with urgent links, fake support staff, and websites that ask for a recovery phrase to "protect" or "recover" coins. Recovery proposals that involve the recovery phrase make that last one more convincing.

A few clear rules make these scams easier to spot:

- **Migrations only go to the user's own wallet.** The destination must come from a wallet setup the user created and checked on their own devices, never from an address someone provides. A flow that sends coins to someone else's address is not a migration.
- **Show where coins are going.** On signing devices, confirm that the destination belongs to the user's own wallet, for example with "Moving to your wallet". For multi-key wallets, this requires registering the new wallet setup on each device first.
- **Keep the recovery phrase in the wallet.** Users should only ever enter it into their wallet app or signing device, never into a website or a support chat.
- **Keep reminders free of links.** Notifications and emails should ask users to open their wallet, not to click anything.
- **Say it plainly, and often.** For example: *"Only enter your recovery phrase in this app or on your signing device. No person, website or support team will ever ask for it. We will never send you a link to move your coins."* This stays true even if a future recovery process uses the recovery phrase, as long as that happens inside the wallet.

{% include do/open.html label="Do" icon="check" color="green" %}

Move coins only to the user's own wallet, show that clearly, and remind users where their recovery phrase belongs.

{% include quantum-wallet-mockup.html
   name = "migration-own-wallet"
   alt-text = "Review before moving coins. Moving 2 coins, 0.4710 BTC. To Your wallet, with a check mark, new address type. Fee about 2,200 sats. Above the button: Only enter your recovery phrase in this app. Button: Move coins."
   snippet = true
%}

{% include do/middle.html label="Don't" icon="forbid" color="red" %}

Ask for an address to send to, or for the recovery phrase, as part of an upgrade. This is exactly what a scam looks like.

{% include quantum-wallet-mockup.html
   name = "migration-scam"
   alt-text = "A quantum upgrade request. A red notice: Action required within 24 hours. Send your coins to the upgrade address from our support team. Upgrade address: Paste. Recovery phrase: Enter 12 words. Above the button: Coins that are not upgraded may be lost. A red button: Upgrade now."
   snippet = true
%}

{% include do/close.html %}

### Use consistent words

The same few messages appear across many screens, over several years. Consistent words make them easier to recognize, and harder for scammers to imitate.

| Use | Instead of | Why |
|---|---|---|
| Move coins | Migrate, upgrade, sweep | "Upgrade" is a common hook in scams. "Migrate" and "sweep" are jargon. |
| Coins need attention | At risk, vulnerable, compromised | Specific, without implying something has already gone wrong. |
| Public key is visible | Exposed, hacked, unsafe | Describes a fact, not a judgment. |
| Ready for upgrades | Quantum-proof, quantum-safe, protected | No wallet can offer quantum protection yet. |
| Older address type, new address type | Legacy, quantum-safe address | Neutral. Once the new type has a common name, like SegWit or Taproot, use that. |
| Everyday signing, quantum-resistant backup | P-521, SHRINCS, ECC leaf, PQC leaf | Users don't need algorithm names. Describe what each way of spending is for. |
| Around March 2033, or the exact date once the deadline is close | Soon, before it's too late, Q-Day | Real dates help users plan. Vague urgency doesn't. Deadlines are block heights, so far-off dates are estimates. |
| Can't be spent the usual way | Frozen, lost, burned | A recovery process may still exist. |
| Estimated fee about 2,200 sats | Small fee, low cost | Let users judge the cost themselves. |

Some phrases from this reference design that can be reused as they are, in addition to the recovery phrase reminder in [protect users from scams](#protect-users-from-scams):

- *"Taproot addresses show their public key on the blockchain. A future bitcoin upgrade may make it possible to protect coins like this one without moving them. There's nothing you need to do right now."*
- *"You may need to move these coins again when bitcoin adds a new address type. Moving now hides their keys until then."*
- *"Moving this coin would cost more than it's worth. We won't remind you about it."*
- *"Bitcoin no longer accepts payments to this address type. Ask the recipient for an address in a newer format."*

Notifications need extra care. Keep them free of links, as described above, and don't show amounts or balances on a lock screen. A message like *"Open your wallet to review an upcoming bitcoin change"* is enough.

## Chapters

Each chapter covers one or two phases, with a checklist of what to build.

### [Today]({{ '/guide/quantum-ready-wallet/today/' | relative_url }})

What wallets can do before any change to bitcoin: stop creating new exposure, show exposure per coin, and help users move exposed coins.

- Never reuse addresses, including for change.
- Warn before paying to an address that has been spent from.
- Work out exposure per coin, and label coins that need attention.
- Offer to move exposed coins to an address type that hides the public key.
- Record when the wallet shares an extended public key or signs a message.
- Allow sending to any future SegWit version, as described in [BIP-350](https://github.com/bitcoin/bips/blob/master/bip-0350.mediawiki), so users can pay to new address types as soon as they exist.
- Add a short info page and a standing note about where the recovery phrase belongs.

---

### [New address type]({{ '/guide/quantum-ready-wallet/new-address-type/' | relative_url }})

How to switch defaults and guide users through moving their coins, including progress and problem states, small coins, larger transactions, slower signing, and backups.

- *Depends on:* standard descriptors, key derivation paths and [PSBT]({{ '/guide/glossary/#partially-signed-bitcoin-transaction-psbt' | relative_url }}) support for the new type, in wallet libraries and signing devices.
- Make the new type the default for receiving and change, with a fallback for senders.
- Always include a quantum-resistant way to spend, and check imported wallet setups for one.
- Choose how the wallet signs, and let users test the quantum-resistant path.
- Offer a migration flow with fee options, progress, and problem states.
- Account for the cost of each way of spending when choosing coins.
- Support raising fees on stuck transactions.
- Include the wallet setup ([descriptor]({{ '/guide/glossary/#output-script-descriptor' | relative_url }})) in backups, and scan both old and new address types when restoring.
- Keep watching old addresses.
- If the wallet uses signatures that count, store that count safely.

---

### [Deadlines and recovery]({{ '/guide/quantum-ready-wallet/deadlines-and-recovery/' | relative_url }})

How to escalate reminders before deadlines, explain blocked payments, help dormant wallets, prepare for early attacks, and handle multi-key, lightning, and other special setups.

*Phase 2 - Deadlines announced*
- Ship deadlines in app updates, as block heights.
- Show reminders in stages, and let users say "not now".
- Check every wallet on its first open after an announcement.
- Remove the fallback to older address types before payments to them are blocked.
- Explain blocked payments on the send screen.

*Phase 3 - After a deadline*
- Check dormant wallets for affected coins before anything else.
- Offer a recovery flow inside the wallet, if bitcoin provides one.
- Be honest about coins that can't be recovered.

*If attacks look possible early*
- Be ready to sign with the quantum-resistant path if the larger elliptic curve is switched off.

## Open questions

This design leaves several questions open. Contributions are welcome.

- How should wallets label Taproot coins if experts reach a different consensus?
- How can backups for signature methods that count their signatures be made simple and safe?
- If quantum-resistant signatures arrive later than the new address type after all, should users move their coins twice, or wait? The leading proposal avoids this by offering both together.
- How should wallets present several ways of spending, such as an everyday one and a quantum-resistant backup, without confusing users? Which combination should they sign with by default?
- Can a recovery phrase alone restore the quantum-resistant path? And if one quantum-resistant key is used across many addresses, does spending from them link them together?
- How can users check that their quantum-resistant backup works, without a costly test payment?
- Should bitcoin or wallets offer a cheaper way to move coins whose fee is higher than their value?
- How will lightning channels migrate, and how much of it can be automated?
- Which reminder cadence and channels work best in practice? The defaults in [escalate in stages]({{ '/guide/quantum-ready-wallet/deadlines-and-recovery/#escalate-in-stages' | relative_url }}) are a starting point to test.
- How should wallets communicate if a quantum attack is suspected but not confirmed?

---

#### For developers

- [BIP-360: Pay to Merkle root](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki) and [BIP-361: Post quantum migration and legacy signature sunset](https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki), both drafts as of December 2026. The proposed address type has been tried in private test setups and on a separate test network run by a company. It is not on bitcoin's own test networks yet.
- [Waystone: bitcoin cryptography upgrade proposal](https://delvingbitcoin.org/t/waystone-bitcoin-cryptography-upgrade-proposal/3789) (Delving Bitcoin, December 2026). P2MR as in BIP-360, with one script leaf type in which each public key has a prefix that sets its type: P-521, SHRINCS, or both, each optionally with secp256k1 added. It replaces an [earlier design](https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338) that had separate leaf types and a mandatory Tripwire.
- [BIP-363: SHRINCS](https://github.com/bitcoin/bips/pull/2407) (draft) and its [guidance on storing signature counts](https://github.com/SHRINCS/shrincs-bip/blob/main/docs/state.md).
- [Output script descriptors](https://github.com/bitcoin/bips/blob/master/bip-0380.mediawiki) (BIP-380 and following) and [wallet policies](https://github.com/bitcoin/bips/blob/master/bip-0388.mediawiki) (BIP-388), to describe and register wallet setups.
- [PSBT](https://github.com/bitcoin/bips/blob/master/bip-0174.mediawiki) (BIP-174, 370 and 371), for passing transactions between wallets and signing devices.
- [Wallet labels](https://github.com/bitcoin/bips/blob/master/bip-0329.mediawiki) (BIP-329), to export and import labels, for example a note that a key was shared. There is no standard field for exposure yet.
- [Bech32m](https://github.com/bitcoin/bips/blob/master/bip-0350.mediawiki) (BIP-350), for sending to future SegWit versions.
- [Replace-by-fee](https://bitcoinops.org/en/topics/replace-by-fee/) and [child pays for parent](https://bitcoinops.org/en/topics/cpfp/) (Bitcoin Optech), for stuck transactions.
- [Bitcoin Dev Kit](https://bitcoindevkit.org) and [Lightning Dev Kit](https://lightningdevkit.org), wallet libraries.

#### More information

- [Quantum and cryptographic risk]({{ '/guide/how-it-works/quantum-risk/' | relative_url }})
- [Quantum resistance](https://bitcoinops.org/en/topics/quantum-resistance/) (Bitcoin Optech)
- [Bitcoin quantum readiness report](https://presidiobtc.github.io/bitcoin-quantum/) (Presidio Bitcoin)
- [Bitcoin and quantum computing: the risk and the upgrade path](https://blockstream.com/quantum) (Blockstream)
- [Gradually sunsetting SHA-1](https://blog.chromium.org/2014/09/gradually-sunsetting-sha-1.html) (Chromium blog)

---

{% include next-previous.html
   previousUrl = "/guide/multiple-wallets/"
   previousName = "Multiple wallets"
   nextUrl = "/guide/quantum-ready-wallet/today/"
   nextName = "Today"
%}
