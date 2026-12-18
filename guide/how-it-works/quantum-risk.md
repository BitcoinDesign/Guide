---
layout: guide
title: Quantum and cryptographic risk
description: How quantum computing and AI affect the cryptography bitcoin relies on, which coins are exposed, proposals for quantum-resistant (post-quantum) addresses and signatures, and what wallets can do now.
nav_order: 15
parent: How it works
permalink: /guide/how-it-works/quantum-risk/
main_classes: -no-top-padding -stacked-tables
image: https://bitcoin.design/assets/images/guide/how-it-works/quantum-risk/quantum-risk-preview.jpg
---

<!--

Editor's notes

This page explains how the cryptography bitcoin relies on can weaken over time, with a focus on
quantum computing and AI. It is the foundation for the "Quantum-ready wallet" reference design.
Discussion: https://github.com/BitcoinDesign/Guide/issues/1133

This topic moves fast. Numbers and proposal status were last reviewed in December 2026.
Sections that are likely to change are marked with "Where things stand" callouts.

Reviewed on 2026-12-18 against the Waystone proposal posted on Delving Bitcoin on 2026-12-17
(P2MR as in BIP-360, one leaf type where each key has a type prefix: P-521, SHRINCS, or both,
each optionally with secp256k1 added; no Tripwire, SHRINCS backup optional), and its first 11
replies: https://delvingbitcoin.org/t/waystone-bitcoin-cryptography-upgrade-proposal/3789
It replaces an earlier design by the same group (thread 3338), which had a mandatory Tripwire and
a required SHRINCS path.
This is most likely the same group as the nine developers behind the earlier joint statement
mentioned in the "Where things stand" callout under "How bitcoin might respond".

The key derivation and attack window diagrams are HTML, styled to match the header. Each is a
file in _includes/diagrams/quantum-risk/, embedded with _includes/diagram.html. Styles are in
_sass/minima/article/_diagram.scss. Edit wording directly in those files, and keep it in sync
with the alt text on the page.

The AI section reflects statements up to early December 2026 (ONCD/NSA/CISA joint statement,
AI lab disclosures), and was re-checked before publishing. Details of the disclosed weaknesses
may follow.

Claims were checked against primary sources on 2026-12-07. Sources for the 2026 signing device
random number generator incident:
- https://engineering.block.xyz/blog/predictable-rng-fallback-and-32-bit-reseed-in-coldcard-firmware
- https://blog.coinkite.com/coldcard-mk3-seed-generation-warning/
- https://techcrunch.com/2026/08/04/hackers-steal-over-130-million-by-exploiting-bug-in-offline-hardware-wallets/

Key sources:
- Google Quantum AI, ECDLP resource estimates (2026): https://arxiv.org/abs/2603.28846
- Global Risk Institute, Quantum threat timeline report: https://globalriskinstitute.org/publication/quantum-threat-timeline-report-2025b/
- Presidio Bitcoin, Quantum readiness report (2026): https://presidiobtc.github.io/bitcoin-quantum/
- Chaincode Labs, Bitcoin and quantum computing (2025): https://chaincode.com/bitcoin-post-quantum.pdf
- Bitcoin Optech, Quantum resistance topic: https://bitcoinops.org/en/topics/quantum-resistance/

-->

{% include picture.html
   image = "/assets/images/guide/how-it-works/quantum-risk/quantum-risk.jpg"
   retina = "/assets/images/guide/how-it-works/quantum-risk/quantum-risk@2x.jpg"
   mobile = "/assets/images/guide/how-it-works/quantum-risk/quantum-risk-mobile.jpg"
   mobileRetina = "/assets/images/guide/how-it-works/quantum-risk/quantum-risk-mobile@2x.jpg"
   alt-text = "Two soft orange and blue spheres, one in focus and one blurred."
   width = 1600
   height = 600
   layout = "full-width"
%}

# Quantum and cryptographic risk
{:.no_toc}
---

<nav class="glossary-toc" markdown="1" aria-label="Table of contents">
* Table of contents
{:toc}
</nav>

---

Bitcoin is secured by cryptography, and cryptography ages. Methods that were considered unbreakable a few decades ago can now be cracked on a laptop. Two developments are putting the methods bitcoin relies on under new pressure: quantum computers and AI.

This page explains what could break, what could not, which coins are affected, and how bitcoin might respond. In short:

**A known break, with unknown timing. Act on what you control.**

For practical design patterns that help users reduce their risk and migrate to safer setups, see the [quantum-ready wallet]({{ '/guide/quantum-ready-wallet/' | relative_url }}) reference design.

{% include tip/open.html color="blue" label="Note" icon="info" %}

This is a rapidly evolving topic. Research, proposals and estimates change often, and nothing on this page is final. This page was last reviewed in December 2026. The links under [more information](#more-information) have the latest status.

{% include tip/close.html %}

## What bitcoin's security rests on

Bitcoin uses two kinds of cryptography, and they hold up very differently against new threats.

- **[Signatures]({{ '/guide/glossary/#signature' | relative_url }})** prove that you are allowed to spend coins. They are created with your [private key]({{ '/guide/glossary/#private-key' | relative_url }}) and checked against your [public key]({{ '/guide/glossary/#public-key' | relative_url }}). Bitcoin uses ECDSA and [Schnorr signatures]({{ '/guide/glossary/#schnorr-signature' | relative_url }}), both based on elliptic curve math.
- **[Hash functions]({{ '/guide/glossary/#hash' | relative_url }})** turn data into a short fingerprint that cannot be reversed. Bitcoin uses them for mining, for linking blocks together, and to turn public keys into most [address]({{ '/guide/glossary/address/' | relative_url }}) types.

These pieces form a chain. A [recovery phrase]({{ '/guide/glossary/#recovery-phrase' | relative_url }}) creates private keys. Each private key has a public key. Most addresses only show a hash of the public key. Each step is easy to do in one direction and practically impossible to reverse.

{% include diagram.html
   name = "quantum-risk/key-derivation"
   theme = "risk"
   alt-text = "Diagram of the chain from recovery phrase to private key, public key and address. Each step is one-way. A dashed arrow shows that a quantum computer could go back from the public key to the private key."
   layout = "full-width"
%}

The main new threat targets just one of those steps: getting from a public key back to its private key. Everything else holds up well. This means the realistic risk is **theft of specific coins whose public key is visible**, not a collapse of the network. Rules like the 21 million coin limit and the way blocks are validated are not affected.

It also means that recovery phrases themselves remain safe. A public key does not reveal the recovery phrase it came from. This makes the recovery phrase important for protecting and recovering coins in the future, as described below.

## How cryptography weakens over time

Cryptographic methods rarely break overnight. Usually, researchers find weaknesses years before practical attacks exist, and it takes years more for everyone to move to something better.

- **DES**, a widely used encryption standard from the 1970s, was publicly cracked by a purpose-built machine in 1998.
- **MD5**, a hash function, was shown to be broken in 2004 but remained in use for years afterwards.
- **SHA-1**, another hash function, had a theoretical weakness published in 2005. The first practical attack followed in 2017. Its official retirement deadline in the US is 2030, roughly 25 years after the first warning.

New methods are not automatically safer. In 2022, two candidates in a public competition for quantum-resistant cryptography were broken with ordinary computers, one of them in about an hour. Young cryptography has had less time to be tested.

Three lessons from history apply to bitcoin:

1. Warnings tend to come years before a practical break.
2. Moving everyone to something new takes a long time, often a decade or more.
3. The replacement needs to be trusted as much as the original.

The ability to switch to new cryptographic methods without starting over is sometimes called *cryptographic agility*. For wallets, this means designing products that can add new key and address types over time, similar to how many wallets added [Taproot]({{ '/guide/glossary/address/#taproot-address---p2tr' | relative_url }}) support.

## Quantum computing

Quantum computers work in a fundamentally different way from today's computers. For most tasks they offer no advantage, but for a few specific mathematical problems they are dramatically faster.

### What a quantum computer could and could not do

A large enough quantum computer running a method called *Shor's algorithm* could calculate a private key from its public key. Bitcoin signatures are only secure because this step can't be reversed. Anyone who can reverse it can spend coins whose public key they know.

Hash functions are much more resilient. A different method, *Grover's algorithm*, only weakens them somewhat, and bitcoin's hash functions have a large safety margin. A quantum computer would also not be able to mine blocks meaningfully faster than today's mining hardware.

### Two kinds of attacks

The most useful distinction for product builders is *when* a public key becomes visible.

- **At-rest attacks** target public keys that are already recorded on the blockchain. The attacker has unlimited time, because the coins sit there until their owner moves them.
- **On-spend attacks** target public keys that only become visible when a transaction is broadcast to spend the coins. The attacker would have to calculate the private key and get a competing transaction confirmed before the original one. That window is usually minutes, but can be hours or longer for transactions with low fees.

{% include diagram.html
   name = "quantum-risk/attack-windows"
   theme = "risk"
   alt-text = "Comparison of at-rest and on-spend attacks. At rest, a coin on a reused address from 2016 still shows its public key today, and an attacker has unlimited time. On spend, the attacker only has the time between broadcast and confirmation, usually minutes, to calculate the key and send a competing transaction."
   layout = "full-width"
%}

On-spend attacks need a quantum computer that is fast as well as large. Slower designs that take days per key would only allow at-rest attacks, while the fastest designs might allow both soon after each other. A weakness in the math itself, found with ordinary computers (see [AI](#ai) below), would not need special hardware at all, and could allow both kinds of attacks at once. Either way, coins whose public keys are already visible are exposed first and for the longest time. This is why avoiding [address reuse]({{ '/guide/glossary/address/#address-reuse' | relative_url }}) is one of the most effective things wallets can do today.

### How far away is this?

Nobody knows. Quantum computers that can attack bitcoin do not exist yet. As of December 2026, the largest elliptic curve key publicly broken with a quantum computer was 15 bits long (reported in April 2026). Bitcoin keys are 256 bits.

At the same time, estimates of what it would take have dropped quickly. In 2026, researchers led by Google estimated that a quantum computer with fewer than 500,000 physical qubits (the basic building blocks of a quantum computer) could calculate a bitcoin private key in minutes. That is about 20 times fewer qubits than previous estimates for this task. Other designs need far fewer qubits but would take days to weeks per key.

{% include tip/open.html color="blue" label="Where things stand" icon="info" %}

A 2025 survey of quantum computing experts, the most recent available, put the chance of a machine capable of breaking today's public-key cryptography at roughly 28–49% within 10 years, and 51–70% within 15 years. It was taken before the 2026 drop in estimates. Governments have set deadlines for phasing out vulnerable methods in their own systems, with the US and UK targeting 2030 to 2035. These dates are planning horizons, not predictions of when a break will happen.

{% include tip/close.html %}

When writing about timing, avoid both extremes. Countdown clocks and "Q-Day" headlines (about the day a quantum computer first breaks bitcoin keys) create fear that is not supported by evidence. Statements like "this is decades away" are equally unsupported, given how fast estimates have changed. Countdowns are only appropriate for real deadlines that bitcoin has adopted. Being honest about uncertainty is more credible and more useful to users.

## AI

AI is often mentioned alongside quantum computing, but it affects bitcoin's security in different ways. It helps to keep the two apart.

Quantum computing is a *known* break with unknown timing: the method exists, but the machines don't yet. With AI, there is no published break of bitcoin's cryptography. As of December 2026, no published finding shows that AI has weakened the elliptic curve signatures or hash functions bitcoin uses.

In December 2026, US government agencies said that AI companies had privately disclosed findings affecting some cryptography in use today. They did not say which methods, and said there is no immediate, widespread threat. Several prominent bitcoin developers have since said that confidence in the elliptic curve bitcoin uses (called secp256k1) is eroding, and proposed an upgrade that no longer relies on it, keeping it only as an optional extra layer (see [how bitcoin might respond](#how-bitcoin-might-respond)).

A weakness of this kind would target the same step as a quantum computer: getting from a public key to its private key. Coins whose public key is hidden would be protected in the same way. Unlike a quantum computer, it may affect some elliptic curves much more than others, so larger, well-studied curves could still offer a safety margin.

AI's demonstrated effects so far are elsewhere.

### Finding bugs in software

The biggest effect so far is that AI has become very good at finding security bugs in software. AI systems have found vulnerabilities in widely used cryptographic libraries, and in 2026 a vulnerability in Bitcoin Core.

This matters because when attackers have worked out bitcoin private keys in practice, it was almost always because software used cryptography incorrectly, not because the math was broken. Examples include:

- Wallets that generated recovery phrases from too little randomness, making them guessable.
- Code that reused random values when creating signatures, which reveals the private key.
- Firmware that used a weak software random number generator instead of the device's secure hardware one. In 2026, this kind of flaw in a signing device's key generation led to significant losses.

AI makes these kinds of mistakes cheaper to find, for attackers and defenders alike. For product builders, this raises the importance of using well-reviewed libraries, careful key generation, and security reviews.

### Pressure on new cryptography

AI is also starting to contribute to cryptographic research. In late 2026, AI-assisted research produced new theoretical results against one family of the newer quantum-resistant methods (lattice-based cryptography). Independent experts and government agencies concluded that the results have no practical effect on today's standards. The researchers who published them said the results lowered their long-term confidence in that family.

This reinforces a lesson from history. New cryptography needs time and scrutiny. For bitcoin, it supports a preference for conservative methods whose security rests on well-understood foundations, such as hash functions.

### Speeding up quantum computing

AI also helps quantum computing research, for example by detecting errors in quantum hardware so they can be corrected. This is real progress, but there is no credible estimate that it significantly changes the timelines above.

### Dealing with hype

Both topics attract exaggerated claims. Rumors of broken encryption, vague official statements, and marketing for "quantum-proof" products appear regularly. A good habit is to rely on peer-reviewed research and assessments by independent experts, and to communicate the same way in your products.

| Claim | Status (December 2026) |
|---|---|
| AI finds security bugs in cryptographic software | Demonstrated |
| AI contributes to theoretical attacks on newer quantum-resistant methods | Theoretical results only, no practical effect |
| AI helps improve quantum hardware | Demonstrated, size of effect unknown |
| AI has weakened bitcoin's signatures or hash functions | No published finding. Developers are preparing as if it could happen. |
| AI will significantly speed up the arrival of quantum attacks | Speculation |

## Which coins are exposed

A coin is exposed when its public key is visible to an attacker. Whether this is the case depends mostly on how a coin has been used, not just on its address type.

| Situation | When is the public key visible? |
|---|---|
| Very early coins sent directly to a public key (called P2PK, mostly from 2009–2011) | Always |
| Addresses that have been spent from and still hold coins ([address reuse]({{ '/guide/glossary/address/#address-reuse' | relative_url }})) | From the first spend onward |
| [Taproot]({{ '/guide/glossary/address/#taproot-address---p2tr' | relative_url }}) addresses | Always (see below) |
| Public [lightning]({{ '/guide/glossary/#lightning-network' | relative_url }}) channels | While the channel is open, because the channel's keys are shared with the network |
| Addresses whose [extended public key]({{ '/guide/glossary/#extended-public-key-xpub-ypub-zpub' | relative_url }}) has been shared with a service | Visible to that service, not on the blockchain |
| Addresses used to sign a message, for example to prove ownership | Visible to anyone who sees the signature |
| [SegWit]({{ '/guide/glossary/address/#segwit-address---p2wpkh' | relative_url }}), legacy and script addresses that have never been spent from | Only when spending |

Exposure belongs to a public key, not to an address. If the same key is used in several addresses, for example in some older wallets or with imported keys, spending from one reveals the key for all of them. Spending from a multi-key address reveals every co-signer's key. A transaction that is broadcast but never confirmed still reveals its keys.

Estimates from several research groups put the amount of bitcoin with visible public keys at about 7 million coins, roughly a third of all bitcoin. About 1.7 million of those sit in very early outputs, many of which are believed to be lost. Most of the rest is exposed through address reuse, much of it by a small number of large custodians who can fix this without any change to bitcoin.

Not all exposed coins are equally attractive targets. Early quantum computers will likely be slow and expensive, so the first targets would probably be large amounts that have not moved in a long time. Some analysts point out that only a small fraction of the coins in the earliest outputs sits in amounts large enough to move markets. Both views are useful: one measures how many coins are technically exposed, the other how concentrated the risk is.

### A note on Taproot

Taproot addresses include a public key directly, so they are exposed at rest, just like addresses that have been spent from. However, experts disagree on what this means in practice.

Some Taproot coins also have hidden spending paths. Researchers have shown that a future upgrade could disable spending with the visible key and require one of those paths instead. But most single-key Taproot wallets create coins without such a path, and no quantum-resistant path can exist until bitcoin supports one.

For those coins, protection without moving would depend on a different kind of upgrade, for example one that lets owners prove they know the recovery phrase their keys came from. The same kind of proof could also help other coins from wallets with recovery phrases. None of these options exist yet.

There is currently no expert consensus to recommend switching from Taproot to other address types because of quantum risk. A fair way to describe Taproot coins to users is: the public key is visible, and a future upgrade may make it possible to protect them without moving them. This may change as proposals develop. The leading proposal for an upgrade, as of December 2026, called Waystone, does not include a way to protect Taproot coins without moving them.

## How bitcoin might respond

Bitcoin cannot simply switch to new cryptography. Changes need broad agreement across a decentralized community, and they have to work for coins that already exist. Several ideas are being discussed and developed.

### A new address type

The main proposal is a new address type that keeps the public key and spending conditions hidden until coins are spent, similar to Taproot but without the option to spend with a single visible key ([BIP-360](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki), also called Pay to Merkle Root or P2MR). On its own, this protects against at-rest attacks, but not against on-spend attacks. Designs that keep a Taproot-like visible key, to be switched off later, were also discussed. They have lost support as confidence in today's elliptic curve has weakened.

The address type is a container for spending methods. In December 2026, bitcoin developers proposed a design called Waystone, which uses P2MR and offers two kinds from the start: quantum-resistant signatures, and signatures on a larger elliptic curve (both described below). Earlier ideas had the address type and quantum-resistant signatures arriving separately, which could have meant moving coins twice. A new address type alone does not replace today's signatures. Rules that later restrict today's signatures, as one proposal does ([BIP-361](https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki)), could also affect coins in a new type if they can only be spent with today's signatures.

### Quantum-resistant signatures

A second change is a new signature method that quantum computers cannot break, often called *quantum-resistant* or *post-quantum* signatures. Much of the current work focuses on methods based on hash functions, which are seen as the most conservative choice, since bitcoin already depends on hash functions. The December 2026 proposal uses one of these, called [SHRINCS](https://github.com/SHRINCS/shrincs-bip/blob/f6ec72bce4835a4b881a759c464c34c1aeb6d7a8/SHRINCS.md). Other families, such as lattice-based methods, are younger and less tested. Nothing has been adopted yet.

The biggest trade-off is size. Today's bitcoin signatures are about 64 to 72 bytes. SHRINCS signatures range from 548 bytes to 5,777 bytes, and other quantum-resistant methods are similar or larger. Since transaction fees depend on size, spending with quantum-resistant signatures will likely cost more, unless the protocol prices this data differently.

The smallest SHRINCS signatures require the signer to keep track of how many signatures it has made with a key. When it can't rely on that count, for example after restoring from a backup, it falls back to the larger signatures. This affects how backups and signing on several devices work.

### A larger elliptic curve

The same proposal offers a second way to spend: signatures on P-521, a standardized elliptic curve that is much larger than the one bitcoin uses today. It is not quantum-resistant. But it offers more margin against classical attacks, and keeps signatures small, at 131 bytes. It can also support features many wallets rely on, such as [extended public keys]({{ '/guide/glossary/#extended-public-key-xpub-ypub-zpub' | relative_url }}), though these need new standards for the larger curve.

Signatures can also be combined. A payment can require a SHRINCS and a P-521 signature together, so it stays safe as long as either one holds. This also guards against mistakes in new signing software. Any of these can add a signature with today's curve (secp256k1) on top, which can only add security. Today's curve can't be used on its own in the new address type, so that the type itself signals stronger cryptography.

An address can hold several ways to spend, for example P-521 for everyday payments and SHRINCS as a backup. The proposal does not require a SHRINCS backup, but wallets are expected to add one. If P-521 ever needs to be switched off, coins without such a backup could not be protected without taking them from their owners. An earlier version of the proposal required the backup, along with a mechanism called *Tripwire* that would have switched off P-521 automatically if someone publicly demonstrated a break. Both were dropped after feedback, to make the new address type easier to adopt.

This is separate from what happens to coins in older address types. The proposal takes no position on that question.

### What happens to coins that don't move

This is the most debated question. Even once new address types exist, many users will not move their coins in time, and some coins are lost forever. There are several views on what to do:

- **Freeze** vulnerable coins after a long, announced deadline, so attackers cannot take them.
- **Slow down** how quickly vulnerable coins can be spent, to limit damage.
- **Allow recovery** by letting legitimate owners prove they hold a secret an attacker cannot have, such as the recovery phrase the keys were derived from. One proposal relies on the standard derivation most wallets have used since 2012 (BIP-32), which would leave out imported keys and paper wallets.
- **Change nothing**, and accept that coins whose owners do not act may be taken. This is a position held by critics of freezing rather than a formal proposal.

Each option has real costs, and there is no agreement yet. When designing products, treat a freeze as one possible outcome, not as a plan.

Several of these ideas rely on users still having their recovery phrase. This is one more reason to make sure users keep their [backups]({{ '/guide/how-it-works/backups/' | relative_url }}), even after moving funds to new setups.

{% include tip/open.html color="blue" label="Where things stand" icon="info" %}

As of December 2026, no quantum-related change to bitcoin has been activated. In early December 2026, a group of nine bitcoin developers published a joint statement making quantum-resistant signatures a priority, with draft proposals expected by the end of January 2027. Shortly after, a group of ten developers shared a concrete design. After extensive feedback, it was replaced by a revised proposal called Waystone: a new address type (P2MR) with SHRINCS and P-521 signatures, optionally combined with today's curve. It no longer includes Tripwire or requires a SHRINCS backup. The most debated remaining point is whether today's curve should also be allowed on its own. Activation and timing have not been proposed yet. The question of what to do with coins that don't move remains open. The links under "More information" have the latest status.

{% include tip/close.html %}

## What this means for product design

Most exposure today comes from how coins are used, and that is something wallets control. Regardless of which protocol changes eventually happen, wallets can:

- Avoid address reuse, including for change.
- Share extended public keys only when needed.
- Keep users on wallets with recovery phrases, and encourage them to keep their backups.
- Prefer signing devices and software architectures that can be updated with new address types.
- Once a new address type exists, always include a quantum-resistant way to spend in every address.
- Use well-reviewed cryptographic libraries and careful key generation.
- Avoid claims like "quantum-proof" or "quantum-safe".
- Prepare users for scams that use quantum fear, such as fake "upgrade" apps that ask for a recovery phrase.

Bitcoin's own history also shows that users rarely move to new address types on their own. Taproot was activated in 2021, and only around one in ten transaction inputs use it today. Change happens when wallets update their defaults. This puts product builders in a central position for any future migration.

The [quantum-ready wallet]({{ '/guide/quantum-ready-wallet/' | relative_url }}) reference design explores these patterns in detail.

---

#### More information

- [Quantum resistance](https://bitcoinops.org/en/topics/quantum-resistance/) (Bitcoin Optech)
- [Bitcoin and quantum computing](https://chaincode.com/bitcoin-post-quantum.pdf) (Chaincode Labs)
- [Bitcoin quantum readiness report](https://presidiobtc.github.io/bitcoin-quantum/) (Presidio Bitcoin)
- [Bitcoin and quantum computing: the risk and the upgrade path](https://blockstream.com/quantum) (Blockstream)
- [Against quantum recovery of bitcoin](https://blog.lopp.net/against-quantum-recovery-of-bitcoin/) (Jameson Lopp)
- [Quantum threat timeline report](https://globalriskinstitute.org/publication/quantum-threat-timeline-report-2025b/) (Global Risk Institute)
- [BIP-360: Pay to Merkle root](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki) and [BIP-361: Post quantum migration and legacy signature sunset](https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki) (bitcoin improvement proposals)
- [Waystone: bitcoin cryptography upgrade proposal](https://delvingbitcoin.org/t/waystone-bitcoin-cryptography-upgrade-proposal/3789) (Delving Bitcoin), which replaces an [earlier design](https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338)
- [SHRINCS](https://github.com/SHRINCS/shrincs-bip/blob/f6ec72bce4835a4b881a759c464c34c1aeb6d7a8/SHRINCS.md) (draft specification)

---

To see how wallets can put this into practice, read the [quantum-ready wallet]({{ '/guide/quantum-ready-wallet/' | relative_url }}) reference design. Or continue to the [case studies]({{ '/guide/case-studies/' | relative_url }}).

{% include next-previous.html
   previousUrl = "/guide/how-it-works/stabilizing-bitcoin-value/"
   previousName = "Stabilizing bitcoin value"
   nextUrl = "/guide/case-studies/"
   nextName = "Case studies"
%}
