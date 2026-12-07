---
layout: guide
title: Design best practices
description: An overview on best design practices for bitcoin-backed ecash.
nav_order: 5
parent: Ecash
grand_parent: How it works
permalink: /guide/how-it-works/ecash/design-best-practices/
main_classes: -no-top-padding
image: https://bitcoin.design/assets/images/guide/how-it-works/ecash/dbp_og.jpg
image_base: /assets/images/guide/how-it-works/ecash/

images_onboarding:
    - file: ecash-onboarding-01
      modalImage: ecash-onboarding-01@2x
      alt: Onboarding screen introducing ‘Satoshi Cash,’ a fictional bitcoin-backed ecash wallet. The screen highlights that the wallet offers fast and private transactions and features a video thumbnail with an explainer video.
      caption: Landing screen for Satoshi Cash, a bitcoin-backed ecash wallet.
    - file: ecash-onboarding-02
      modalImage: ecash-onboarding-02@2x
      alt: Screen explaining that ecash in Satoshi Cash is custodial, meaning funds are held by a trusted mint or federation. Visual elements show federations as circles around a central icon to illustrate the custodial structure.
      caption: Explanation of ecash custodial model. Users are informed that their funds are managed by a trusted mint or federation, which holds custody over their ecash.
    - file: ecash-onboarding-03
      modalImage: ecash-onboarding-03@2x
      alt: Screen instructing users on choosing a mint or federation to manage their ecash. Three mint cards are displayed with names, logos, reviews, and star ratings, encouraging users to make an informed choice.
      caption: Guidance for selecting a mint or federation to hold your ecash. Users choose based on reviews and trustworthiness.
    - file: ecash-onboarding-04
      modalImage: ecash-onboarding-04@2x
      alt: Final onboarding screen with confetti graphics, indicating that the user setup is complete. The message encourages users to start using ecash and consider a non-custodial wallet for larger savings.
      caption: Completion screen celebrating setup success. Users are ready to start using ecash and are advised to consider non-custodial options for larger holdings.

images_unknown-mint:
    - file: unknown-mint-01
      modalImage: unknown-mint-01@2x
      alt: Empty state home screen of the bitcoin-backed ecash wallet, with a “Ready to start?” message and a button labeled “Join a mint.” The balance shows as 0, and the bottom navigation includes “Home,” “Mints,” “Settings,” and buttons for “Send” and “Receive.”
      caption: Initial empty state of the wallet’s home screen, prompting the user to join a mint to get started.
    - file: unknown-mint-02
      modalImage: unknown-mint-02@2x
      alt: Home screen of the bitcoin-backed ecash wallet, showing a message prompting the user to “Add a mint to get up and running.” The options include “Discover mints” from a recommended list or “Add a trusted mint” manually.
      caption: Encourage users to add a mint by offering options to discover recommended mints or add a known mint by scanning a QR code or entering the URL.
    - file: unknown-mint-03
      modalImage: unknown-mint-03@2x
      alt: Discover mints screen displaying a list of available mints for the bitcoin-backed ecash wallet. Each mint has its name, URL, number of reviews, and star rating. A note above the list advises users to “Do your own research before joining a mint.”
      caption: Mint discovery interface displaying a list of available mints with ratings and reviews, encouraging users to do their own research before connecting.
    - file: unknown-mint-04
      modalImage: unknown-mint-04@2x
      alt: Onboarding screen for a bitcoin-backed ecash wallet showing a successful connection to “Minibits Mint.” The screen includes a message about the mint being in BETA and advises users not to store large amounts of ecash. A “Continue” button is displayed at the bottom.
      caption: Confirmation screen showing a successful connection to a mint, with a reminder for users to exercise caution and avoid storing large amounts of ecash.

images_known-mint:
    - file: known-mint-01
      modalImage: known-mint-01@2x
      alt: Screen showing a QR code for the Bitcoin Design Community Federation, with a long Fedimint community ID displayed below the QR code and options to copy or share the code.
      caption: Allow users to join the Bitcoin Design Community Federation by scanning the QR code or copying the community ID. Users can share or copy the code to connect securely to the federation.
    - file: known-mint-02
      modalImage: known-mint-02@2x
      alt: Screen for adding a trusted federation, with a field showing a long Fedimint community ID entered. Options are available to scan a QR code, paste, or add the federation.
      caption: Users manually adds a trusted federation by entering the Fedimint community ID. Users can scan, paste, or type the ID to establish a secure federation connection.
    - file: known-mint-03
      modalImage: known-mint-03@2x
      alt: Screen displaying a QR code for Minibits Mint, with the URL ‘https://mint.minibits.cash/Bitcoin’ shown below, along with options to copy the link and share.
      caption: Allow users to connect with Minibits Mint by using the QR code or URL. Also provide access to share or copy the link, making it easy to add this mint as a trusted connection.
    - file: known-mint-04
      modalImage: known-mint-04@2x
      alt: Screen for adding a trusted mint, showing the URL ‘https://mint.minibits.cash/Bitcoin’ in a text field. Options include scanning a QR code, pasting a link, or adding the mint.
      caption: Guide users in adding a trusted mint by entering or pasting a mint URL. Also provide options to scan or paste for quick connection setup.

images_mint-list:
    - file: federation-list
      modalImage: federation-list@2x
      alt: List of federations with QR codes for easy scanning and joining.
      caption: Allow users to easily invite others to a mint or federation, by using well-placed QR codes containing the federation's URL.
    - file: cashu-mint-list
      modalImage: cashu-mint-list@2x
      alt: List of Cashu mints with mint addresses displayed.
      caption: Cashu mints with mint addresses displayed.

images_pending:
    - file: pending-token
      modalImage: pending-token@2x
      alt: A payment history that shows received, pending, and sent payments each with their own visual indicator.
      caption: Received, pending, and sent transaction each with their own visual indicator.
    - file: pending-transaction-details
      modalImage: pending-transaction-details@2x
      alt: Expanded view of a pending payment, showing the memo, amount, and the mint that created the token.
      caption: Expanded view of a pending payment.
    - file: pending-transaction-qr
      modalImage: pending-transaction-qr@2x
      alt: A QR code for a pending payment with the token string available to copy to clipboard.
      caption: QR code for a pending token.

images_mint-default:
    - file: cashu-mint-details
      modalImage: cashu-mint-details@2x
      alt: Cashu Mint metadata fields displayed in a wallet interface.
      caption: Cashu Mint metadata fields displayed in a wallet interface.
    - file: cashu-mint-details-settings
      modalImage: cashu-mint-details-settings@2x
      alt: A mobile ecash wallet with a bottom sheet that lists the following actions, refresh mint settings, update mint url, set as default mint, and remove mint.
      caption: Advanced mint operations like setting a default mint, updating mint url, and removing a mint.
    - file: cashu-mint-details-default-set-confirmation
      modalImage: cashu-mint-details-default-set-confirmation@2x
      alt: A mobile wallet interface showing a success message that confirms the mint has been set as default, explaining that received tokens can now be auto-swapped to this mint.
      caption: Success message explaining that the default mint will be used for auto-swapping received tokens and as the preferred mint for sending payments.
    - file: cashu-default-applied
      modalImage: cashu-default-applied@2x
      alt: A list of mints with the default mint highlighted by a home icon.
      caption: Default mint highlighted by a home icon.

images_backup:
    - file: manual-backup-recovery-phrase-intro
      modalImage: manual-backup-recovery-phrase-intro@2x
      alt: A mobile wallet interface with a screen that explains what a recovery phrase is.
      caption: Explain what a recovery phrase is.
    - file: manual-backup-recovery-phrase
      modalImage: manual-backup-recovery-phrase@2x
      alt: A mobile wallet interface with a screen that shows the recovery phrase with numbering.
      caption: Give the user an option to download a print template.
    - file: manual-backup-mint-intro
      modalImage: manual-backup-mint-intro@2x
      alt: A mobile wallet interface with a screen that explains to the user that they need to back up their mints by providing the mint url.
      caption: Explain to the user that they need to back up their mints by providing the mint url.
    - file: manual-backup-mint-back-up
      modalImage: manual-backup-mint-back-up@2x
      alt: A mobile wallet interface with a screen that shows a list of mints along with their mint url.
      caption: Give the user an option to download a print template.

images_restore:
    - file: restore-start
      modalImage: restore-start@2x
      alt: A mobile wallet interface that explains what a manual restore is.
      caption: Explain what a manual restore is.
    - file: restore-manual-recovery-phrase-complete
      modalImage: restore-manual-recovery-phrase-complete@2x
      alt: A mobile wallet interface that shows a list of a 12 word recovery phrase with numbering.
      caption: Allow user to enter the recovery phrase, include numbering.
    - file: restore-mints
      modalImage: restore-mints@2x
      alt: A mobile wallet interface that explains what type of mint information is needed before proceeding, and give user the option to back out.
      caption: Explain what the mint information is needed before proceeding, and give user the option to back out.
    - file: restore-mint-info-add
      modalImage: restore-mint-info-add@2x
      alt: A mobile wallet interface that shows a user entering a mint url and the mint name automatically populating.
      caption: Requiring the user to enter the mint url prevents any errors. All other mint information (metadata) can be retrieved from the mint url.
    - file: restore-mint-info
      modalImage: restore-mint-info@2x
      alt: A mobile wallet interface that shows a list of mints that the user has entered along with the option to add a new mint or continue with the restoration process.
      caption: Provide user with the option to type mint information or scan a mint's QR code.

images_cashu-request:
    - file: cashu-request-01
      modalImage: cashu-request-01@2x
      alt: Screen showing a form to create a Cashu payment request with fields for ‘Amount’ set to $1, ‘Unit’ set to USD, ‘Mint’ set to Minibits Mint, and ‘Description’ filled with ‘Tip for orange bean coffee shop.’ A toggle switch for ‘Single use’ is off, and there is a ‘Create Cashu request’ button at the bottom.
      caption: Process of creating a Cashu payment request. Receiver specifies an amount of $1 in USD-based ecash, specifying the mint along with a description to be shown to the payer.
    - file: cashu-request-02
      modalImage: cashu-request-02@2x
      alt: Completed Cashu payment request screen showing a QR code for a $1 payment with the description ‘Tip for orange bean coffee shop’ and the preferred mint listed as ‘Minibits Mint.’ There are ‘Share’ and ‘Close’ buttons at the bottom.
      caption: Completed Cashu payment request generated by the receiver.
    - file: cashu-request-03
      modalImage: cashu-request-03@2x
      alt: Image of a sign with a QR code that reads ‘Scan to Donate’ at the top and ‘thank you for your support’ at the bottom. The QR code is prominently displayed in the center, inviting users to scan and make a donation.
      caption: The payer scans a Cashu request QR code.
    - file: cashu-request-04
      modalImage: cashu-request-04@2x
      alt: Confirmation screen titled ‘Send ecash’ with fields displaying the payment amount of $1 (₿1128), description ‘Tip for orange bean coffee shop,’ and source ‘Minibits Mint.’ A purple button labeled ’Send payment’ is at the bottom.
      caption: Confirmation screen appears after the payer scans the QR code, showing all payment details before finalizing the transaction.

images_nfc-pos:
    - file: nfc-pos-01
      modalImage: nfc-pos-01@2x
      alt: Numo point-of-sale keypad showing 5,000 sat entered in large white numerals on a bright green canvas, with a numeric pad and a Charge button at the bottom.
      caption: Enter the sale amount on a focused keypad and tap Charge to start the checkout flow.
    - file: nfc-pos-02
      modalImage: nfc-pos-02@2x
      alt: Numo checkout screen in light mode leading with 100 sat and $0.04 at the top, a rounded unified Cashu and lightning QR code in the center, and a light contactless tap-to-pay disc beneath it.
      caption: Lead with the amount and fiat equivalent, followed by a rounded unified QR code and the contactless tap-to-pay symbol underneath.
    - file: nfc-pos-03
      ext: gif
      modalImage: nfc-pos-03@2x
      alt: Animated recording of a Numo NFC tap-to-pay transaction moving from a pulsing contactless disc labeled Keep phone close, to a dark processing disc with an orbiting arc labeled Processing payment... You can lift your phone, to a green Payment received confirmation screen.
      caption: Guide the customer through each NFC phase—hold close while reading, signal the moment it is safe to lift the phone or card during mint verification, then confirm payment.
    - file: nfc-pos-04
      modalImage: nfc-pos-04@2x
      alt: Numo Withdraw settings screen with Auto-Withdraw toggled on, a Lightning Address field, a 50,000 sat balance threshold, and a 95% withdraw amount.
      caption: Offer threshold-based auto-withdraw to a lightning address so merchants can automatically sweep sales and cap mint custody risk.

images_mint-url-edit:
    - file: cashu-mint-details
      modalImage: cashu-mint-details@2x
      alt: A mobile wallet interface showing a mint details screen with an input field to edit the mint url.
      caption: Give the user the option to edit the mint url.
    - file: cashu-mint-url-edit
      modalImage: cashu-mint-url-edit@2x
      alt: A mobile wallet interface showing a user typing a mint url into the mint url input field.
      caption: Allow the user to manually type the mint url.

images_p2pk:
    - file: generate-token
      modalImage: generate-token@2x
      alt: A mobile wallet interface showing a payment about to be sent. The bitcoin and fiat denominated balance is displayed at the top, along with an advance options button at the bottom.
      caption: P2PK is an advance feature and should not be displayed as a regular feature.
    - file: advance-settings
      modalImage: advance-settings@2x
      alt: A mobile wallet interface with a bottom sheet that lists the following actions, Coin control, and P2PK Lock.
      caption: Consider showing advance features like P2PK in a bottom sheet or modal.
    - file: enter-p2pk
      modalImage: enter-p2pk@2x
      alt: A mobile wallet interface with an input field to enter the recipient's public key.
      caption: Allow the user to manually enter the recipient's public key or
    - file: share-ecash
      modalImage: share-ecash@2x
      alt: A QR code for a generate ecash token with the token string available to copy to clipboard.
      caption: Allow the user to copy the token string to clipboard by tapping on QR code or text string.

images_guardian-status:
    - file: federation-guardian-good
      modalImage: federation-guardian-good@2x
      alt: Status screen for the Real Bedford federation, showing a health score with 100% uptime over the last 30 days.
      caption: A 100% uptime score reassures users of consistent performance. Online status of all guardians confirms active oversight of funds.
    - file: federation-guardian-ok
      modalImage: federation-guardian-ok@2x
      alt: Status screen for Stockholm BTC Mint showing an alert for partial connectivity due to Guardian 2 experiencing issues.
      caption: Stockholm BTC Mint status screen with a partial connectivity alert. Guardian 2 is offline, but the federation remains operational.
    - file: federation-guardian-bad
      modalImage: federation-guardian-bad@2x
      alt: Status screen for Web3 Federation indicating an alert due to offline status.
      caption: Web3 Federation status screen indicating offline status due to multiple guardians being offline.

images_guardian-expiry:
    - file: federation-guardian-expiry
      modalImage: federation-guardian-expiry@2x
      alt: A mobile wallet interface with a screen that shows a countdown timer and a message that the federation will shut down in 15 days.
      caption: Federation expiration timestamp displayed as a countdown alert when less 30 days remaining.
    - file: federation-guardian-expiry-join
      modalImage: federation-guardian-expiry-join@2x
      alt: A mobile wallet interface with a screen that shows a countdown timer and a message that the federation will shut down in 15 days.
      caption: Federation expiration timestamp displayed as a data field when more than 30 days remain or the user hasn't yet joined the federation.

images_auto-swap:
    - file: pending-token
      modalImage: pending-token@2x
      alt: A mobile wallet interface with a screen that shows a scan button at the bottom.
      caption: User scans or receives an ecash token
    - file: scan
      modalImage: scan@2x
      alt: A mobile wallet interface showing a camera scanning a QR code.
      caption: User scans or receives an ecash token.
    - file: trust-mint
      modalImage: trust-mint@2x
      alt: A mobile wallet interface showing a bottom sheet with the option to trust the mint that the token is being sent from, or to auto-swap the mint to their default mint.
      caption: For privacy-focused wallets, ask users to confirm trust or offer auto-swap to their default mint when receiving ecash from an unknown mint.

images_federation-guardian-info:
    - file: federation-guardian-info
      modalImage: federation-guardian-info@2x
      alt: Example of a guardian status display in a wallet interface.
      caption: Example of a guardian status display in a wallet interface.

images_federation-welcome:
    - file: federation-welcome
      modalImage: federation-welcome@2x
      alt: Federation welcome message display in a wallet interface.
      caption: A welcome message being used during the new user onboarding process.

images_federation-expiry:
    - file: federation-guardian-expiry
      modalImage: federation-guardian-expiry@2x
      alt: A mobile wallet interface with a screen that shows a countdown timer and a message that the federation will shut down in 15 days.
      caption: Federation expiration timestamp displayed as a countdown alert when less 30 days remaining.
    - file: federation-guardian-expiry-join
      modalImage: federation-guardian-expiry-join@2x
      alt: A mobile wallet interface with a screen that shows a countdown timer and a message that the federation will shut down in 15 days.
      caption: Federation expiration timestamp displayed as a data field when more than 30 days remain or the user hasn't yet joined the federation.

images_federation-id:
    - file: federation-id1
      modalImage: federation-id1@2x
      alt: Federation identity and version display in a wallet interface
      caption: Consider the most important information to display to the user about the federation.
    - file: federation-id2
      modalImage: federation-id2@2x
      alt: Federation descriptions display in a wallet interface
      caption: Different federation operator may use the description fields differently. Consider this when designing your federation details screen.
    - file: federation-id3
      modalImage: federation-id3@2x
      alt: Federation contact information display in a wallet interface
      caption: Contact information is optional for the federation operator to include. If there is no contact information, consider not displaying this metadata.
    - file: federation-id4
      modalImage: federation-id4@2x
      alt: Example of important announcements display in a wallet interface
      caption: A message of the day can consists of anything the federation operator wants to tell the user. It can for example be used to announce a new feature or a upcoming maintenance.

images_cashu-id:
    - file: cashu-id1
      modalImage: cashu-id1@2x
      alt: Mint identity and version display in a wallet interface
      caption: Consider the most important information to display to the user about the mint.
    - file: cashu-id2
      modalImage: cashu-id2@2x
      alt: Mint descriptions display in a wallet interface
      caption: Different mint operator may use the description fields differently. Consider this when designing your mint details screen.
    - file: cashu-id3
      modalImage: cashu-id3@2x
      alt: Mint contact information display in a wallet interface
      caption: Contact information is optional for the mint operator to include. If there is no contact information, consider not displaying this metadata.
    - file: cashu-id4
      modalImage: cashu-id4@2x
      alt: Example of important announcements display in a wallet interface
      caption: A message of the day can consists of anything the mint operator wants to tell the user. It can for example be used to announce a new feature or a upcoming maintenance.
    - file: cashu-id5
      modalImage: cashu-id5@2x
      alt: Example of supported features display in a wallet interface
      caption: Supported features are pulled by indexing a mints information and reading what nuts the mint has implemented.

---
{% include picture.html
   image = "/assets/images/guide/how-it-works/ecash/best-practicies.jpg"
   retina = "/assets/images/guide/how-it-works/ecash/best-practicies@2x.jpg"
   mobile = "/assets/images/guide/how-it-works/ecash/best-practicies-mobile.jpg"
   mobileRetina = "/assets/images/guide/how-it-works/ecash/best-practicies-mobile@2x.jpg"
   alt-text = "ecash best practices illustration"
   width = 1600
   height = 600
   layout = "full-width"
%}

<!--


This is a summary page of best design practices for both bitcoin-backed ecash protocols: Cashu and Fedimint.

Illustration sources: https://www.figma.com/community/file/1444347139219091325/bitcoin-design-community-ecash-images


-->

# Ecash design best practices
{: .no_toc }

---

<nav class="glossary-toc" markdown="1" aria-label="Table of contents">
 * Table of contents
{:toc}
</nav>

---
## Common ecash design guidelines
When designing bitcoin-backed ecash applications, it’s important to prioritize clear and intuitive interfaces that allow users to easily manage their tokens, whether minting, sending, or redeeming them. Many of the same design principles for [sending]({{ '/guide/daily-spending-wallet/sending/' | relative_url }}) and [requesting]({{ '/guide/daily-spending-wallet/requesting/' | relative_url }}) from the [lightning wallet reference design]({{ '/guide/daily-spending-wallet/' | relative_url }}) apply here as well.

Since ecash is still a relatively new technology this guide focuses on best practices for managing tokens and communicating mint and federation details. As the ecash ecosystem develops we encourage designers and developers to contribute their insights and help improve this guide.

### User onboarding
{% include image-gallery.html pages = page.images_onboarding %}

It is recommended to be upfront about ecash's custody model without overwhelming new users with walls of explanatory copy. Communicate the mental model plainly—**custodial at the mint, bearer on your device, with unconditional exit**—and pair a concise welcome with one-line contextual safety notes at the exact moments where money is at risk (claiming from an unknown mint, sharing an unlocked token, backing up recovery words, or removing a funded mint).

Avoid fear-driven privacy imagery (padlocks, shields, or dramatic warnings). Privacy is a structural property of blind signatures; state what the mint can and cannot see plainly and let users learn through use.

#### Joining unknown mints or federations
{% include image-gallery.html pages = page.images_unknown-mint %}
During initial mint selection, a wallet can integrate a public mint directory so users can evaluate mints from observable evidence rather than opaque "recommended" rankings. Examples include [Internet Mint Finder](https://imf.gg/), [Cashumints.space](https://cashumints.space/), and [MintRadar](https://mintradar.org/), which surface mints announced on Nostr (`NIP-87` kind `38172`) alongside signed user reviews (`kind 38000`) and live health checks.

When presenting mint discovery lists:
- **Show neutral evidence, not endorsements:** Display clear health states (`Healthy`, `Degraded`, `Failing`, `Not checked`), 24-hour uptime, and verbatim error messages when a check fails.
- **Keep independent auditors separate:** If your wallet or directory displays data from multiple mint auditors, keep each auditor's results attributed to its own key rather than merging them into a single opaque trust score.
- **Confirm trust explicitly:** Never silently add or fetch from an unknown mint without user intent. Show the mint's name, URL, and a brief custody note before connecting or claiming a token from a new mint.

#### Joining known mints or federations
{% include image-gallery.html pages = page.images_known-mint %}
If a user is already aware of the specific mint or federation they want to join, wallets should support the ability to manually enter or paste the mint address, or scan a QR code to add the mint or federation to their wallet.

{% include tip/open.html color="blue" icon="info" label="Web of trust" %}

Applications should leverage webs of trust when displaying lists of mints. Because mint reviews (`kind 38000`) and announcements (`kind 38172`) are signed Nostr events, wallets and directories can let users filter reviews by people they follow—helping them discover mints trusted by their own network peers rather than relying on a central curator.
{% include tip/close.html %}

### Multiple mint or federation display
{% include image-gallery.html pages = page.images_mint-list %}

When displaying multiple mints or federations in a bitcoin-backed ecash application, there are several best practices to consider:

1. **Clear hierarchy and organization**: Ensure that mints or federations are organized in a way that is easy for users to navigate. Group mints by relevance, trust level, or frequency of use, and consider using sorting or filtering options to help users find the right mint or federation quickly.

2. **Prominent metadata display**: Use metadata fields like mint name, icon, URL, and description, to give users insight into each mint or federations identity. Display this information prominently, so users can easily verify the authenticity and relevance of each mint or federation.

3. **Quick mint access**: Provide easy access to mint or federation details directly from the mint or federation list. This allows users to interact with mints or federations more fluidly without needing to navigate through multiple screens.

### Default mint
{% include image-gallery.html pages = page.images_mint-default %}

Users may prefer to use a trusted mint for their payments. By allowing them to select a default mint, you simplify their experience and reduce the risk of exposure to a potentially malicious mint. Additionally, consider offering auto-swap preferences.

### Auto-swapping to a default mint
{% include image-gallery.html pages = page.images_auto-swap %}
Wallets can provide the option to automatically swap ecash from an unknown mint to their default mint or federation. This optional feature can simplify payments by routing all ecash through the assigned default mint or federation.

{% include tip/open.html color="blue" icon="info" label="Auto-swapping involves fees" %}

It's important to inform users that swapping between mints requires a lightning payment and involves fees. The amount of fees depends on the amount of ecash they want to swap, mint input fees, and current network conditions.

{% include tip/close.html %}

### Multi-mint transfers

Users who hold balances across multiple mints often need to rebalance funds—for example, moving sats from a community or event mint into their primary mint. Treating an internal transfer as a dedicated flow makes it much clearer than forcing users to manually copy and pay an invoice between their own mints:

- **Clear `From` and `To` routing:** Show the amount at the top with a stacked `From` and `To` route block underneath, displaying each mint's name and balance with a single swap-direction control between them. Hide mint-picker chevrons when the wallet only has one or two mints.
- **Fee-aware `Max` action:** Because fees are paid from the source mint on top of the transferred amount, a user typing their full balance cannot send 100% of it. Offer a `Max` button on the source mint that automatically reserves the required melt and input fees, and clearly indicate when `Max` is active so the lower destination amount never looks like a bug.
- **Two-leg progress and honest language:** While the transfer runs, tell the user which leg is in flight (for example, *"Leaving Mint A"* followed by *"Arriving at Mint B"*). Never celebrate an internal transfer with a *"Payment received!"* screen—nothing new entered the wallet. Title the history record neutrally (e.g., *"Transfer to Mint B"*).

### Fee transparency

Ecash involves two distinct fee mechanics that users rarely expect if they only know custodial lightning wallets:

1. **Mint input fees ([NUT-02](https://github.com/cashubtc/nuts/blob/main/02.md)):** Some mints charge a small fee per proof when ecash is swapped or melted. When sending an ecash token or paying a payment request, wallets should account for input fees so the recipient receives the full intended amount.
2. **Lightning fee reserves ([NUT-08](https://github.com/cashubtc/nuts/blob/main/08.md)):** When melting ecash to pay a lightning invoice, the mint reserves a maximum fee upfront and returns any overpaid fee as ecash change after settlement.

Keep fee wording consistent by context:
- **Before committing (prospective):** Show *"No fee"* when no fee applies (rather than `"0 sat"`), and label lightning reserves explicitly as an upper bound (e.g., *"Up to 3 sat"*).
- **After settlement (receipts & history):** Show the actual fee paid once settled. If the settled fee was zero, omit the fee row entirely so receipts stay scannable.

### Pending tokens
{% include image-gallery.html pages = page.images_pending %}

It's useful to display generated tokens in the payment history along with their status—whether pending, claimed, or reclaimed. While an unlocked token is pending, anyone with the token string can claim it. Providing the ability to expand a pending token to view details, re-share the QR or text, check its live state ([NUT-07](https://github.com/cashubtc/nuts/blob/main/07.md)), or reclaim it back into the wallet is essential when a token is lost or never claimed.

### Backup
{% include image-gallery.html pages = page.images_backup %}

Both Fedimint and Cashu support using a seed phrase to back up and restore ecash tokens. Users should store their seed phrase securely in a physical format (such as written on paper) to prevent unauthorized access or loss. The best practices in the [Backup & recovery]({{ '/guide/daily-spending-wallet/backup-and-recovery/landing-page/' | relative_url }}) section also apply to ecash applications and wallets.

{% include tip/open.html color="blue" icon="info" label="Mint list backup & NUT-27" %}

A seed phrase alone does not record which mints or federations a user connected to. In Cashu, [NUT-27](https://github.com/cashubtc/nuts/blob/main/27.md) solves this by encrypting the user's mint list with NIP-44 under an unlinkable, seed-derived Nostr key (`kind 30078`) and publishing it to relays. Wallets should offer encrypted mint-list backup (with an opt-out toggle) alongside manual mint URL backup or export so users are never stranded during recovery.

{% include tip/close.html %}

### Restore
{% include image-gallery.html pages = page.images_restore %}
When restoring a wallet, users first enter their seed phrase, which deterministically regenerates the secrets previously used to mint ecash ([NUT-13](https://github.com/cashubtc/nuts/blob/main/13.md)). The wallet then reconnects to each mint so the mint can check the regenerated blinded messages against its records and reissue valid signatures ([NUT-09](https://github.com/cashubtc/nuts/blob/main/09.md)).

Key restore UX practices learned from production wallets:
- **Make Nostr mint-list lookups user-triggered:** Even when supporting NUT-27, avoid silently querying Nostr relays the moment the user lands on the mint-restore step. In a privacy-focused wallet, having a list of personal mints appear unasked feels unexpected and contradicts "nothing leaves your device without asking." Instead, show a clear **Find my mints** button with distinct landing, checking, and empty states—and always keep manual mint URL entry or QR scanning right beside it.
- **Protect local state on same-seed restore:** If a user re-enters the seed phrase of the wallet already on their device, scan the existing wallet instead of wiping the local database first. Wiping before scanning destroys pending quotes, NUT-20 signing keys, derivation counters, and transaction history that proof recovery alone cannot reconstruct. For a different seed, stage the new wallet before committing.
- **Offer deposit recovery ([NUT-20](https://github.com/cashubtc/nuts/blob/main/20.md)):** If an app crashes or loses local state after a user pays a lightning or on-chain deposit but *before* proofs are issued, normal NUT-09 proof restore will not find those funds. Wallets should provide a **Recover a deposit** flow (taking the mint URL and quote ID) that first runs a NUT-09 scan to resync counters, searches deterministic NUT-20 quote keys derived from the seed, and claims the paid deposit.


## Cashu design guidelines

### Cashu payment requests
{% include image-gallery.html pages = page.images_cashu-request %}

[NUT-18](https://github.com/cashubtc/nuts/blob/main/18.md) and [NUT-26](https://github.com/cashubtc/nuts/blob/main/26.md) define standardized formats for Cashu payment requests, allowing receivers to initiate transactions with structured details—without leaking a lightning node or account identity.

A Cashu request can specify the `amount`, `unit`, `single-use` flag, human-readable `description`, accepted or preferred `mints` (either strict or advisory), supported withdrawal methods and fees, optional locking conditions, and `transport` methods (Nostr or HTTP POST). [NUT-26](https://github.com/cashubtc/nuts/blob/main/26.md) encodes requests in compact Bech32m (`creqB1...`), reducing payload size by 30–60% for faster QR scanning and NFC transfers. Wallets should decode both `creqA` and `creqB`.

Design best practices for Cashu requests:
- **Keep requests inline in the timeline:** Place created requests chronologically inside the main activity history rather than burying them in a separate tab. When payments arrive on a reusable request, suppress duplicate individual transaction rows and display the cumulative **Total received** on the request.
- **Make request details editable in place:** Let receivers edit the mint, amount, or unit directly from the request screen—automatically generating a fresh request and rotating the QR code when changed.
- **Handle mint preferences clearly:** When a sender scans a request with a strict mint list they do not hold funds on, explain clearly why they cannot pay directly from their current mint (or offer a swap path) instead of showing a generic error.
- **Support dual-rail receive:** On point-of-sale or hardware screens where payers may bring either a Cashu wallet or a standard lightning wallet, consider generating both a Cashu request and a lightning invoice for the same amount and watching both simultaneously so whichever is paid first completes the screen.

### NFC tap-to-pay and point-of-sale UX
{% include image-gallery.html pages = page.images_nfc-pos %}

Direct bearer-token exchange over NFC is one of ecash's strongest in-person advantages. A point-of-sale terminal (such as [Numo](https://numopay.org/)) emulates an NFC Forum Type 4 NDEF tag carrying a Cashu payment request (or BIP21 / lightning invoice), and the payer's wallet writes back an ecash token in a single tap.

- **Put the amount first:** On customer-facing checkout screens, display the amount and fiat equivalent as the headline above the QR code so customers verify what they are paying before scanning or tapping.
- **Use one consistent contactless symbol:** Place the tap-to-pay symbol below the QR code, matching the exact visual symbol used on the active waiting/tap overlay. Avoid looping clip-art animations of two phones tapping together; a single quiet entrance pulse (and a live pulse only while actively listening) feels calm and trustworthy on a screen merchants open all day.
- **Guide the tap in clear steps (tap, wait, safe to remove):** Contactless ecash transfers take a brief moment to read the payment request and write back the token over NFC, followed by a short network round-trip to redeem it at the mint. If the UI stays silent, customers pull their phone or card away too early and break the transfer. Make each phase unmistakable:
  1. **Tap and hold:** As soon as NFC contact begins, transition into a focused tap screen with live pulsing rings and a clear instruction such as *"Keep phone close"* (or *"Hold card steady"*).
  2. **Safe to remove while processing:** The instant the token payload finishes transferring over NFC—even while the terminal is still redeeming it with the mint—shift the visual state (for example, filling the disc with a calm orbiting progress arc) and explicitly tell the customer *"Processing payment… You can lift your phone"* (or *"Remove card"*). Separating physical handoff from network settlement prevents awkward hovering at the register.
  3. **Confirm or recover gracefully:** Once the mint validates and redeems the token, flood into a clear payment confirmation screen. If contact drops mid-transfer, show an actionable retry prompt (such as *"Tap lost — hold phone steady and try again"*) without canceling the checkout or losing the amount.
- **Pair tap-to-pay with lightning QR fallback:** Not every customer carries a Cashu wallet. Offer contactless tap alongside a scannable lightning QR on the same checkout flow.
- **Cap merchant custody risk:** Offer automatic withdrawal to a merchant's lightning address (or self-custodial wallet) once a configured balance threshold is reached.
- **Be honest when offline:** Because a merchant's terminal must contact the mint to verify and redeem received bearer tokens against double-spends, show a clear offline banner whenever connectivity drops rather than letting a merchant accept an unverified payment.

### Multi-rail receive (BOLT12 and on-chain deposits)

With [NUT-25](https://github.com/cashubtc/nuts/blob/main/25.md) (BOLT12 offers) and [NUT-30](https://github.com/cashubtc/nuts/blob/main/30.md) (on-chain bitcoin), Cashu wallets increasingly handle both instant and slow-settling payment rails side by side.

- **Keep instant QR screens calm:** On lightning invoices, BOLT12 offers, and Cashu requests, avoid noisy spinning loaders or pulsing glows while idle—show active progress only once a payment is detected.
- **Use a steady status row for on-chain deposits:** On-chain deposits can take 10 to 60+ minutes. Keep an always-mounted **Status** row on the deposit sheet that transitions cleanly in place: *Waiting for deposit* → *{amount} · in mempool* → *{amount} · n confirmation(s)* → *Adding {amount} to wallet…* → completed receipt.
- **Avoid fake confirmation progress bars:** Different mints require different confirmation counts and may not expose exact thresholds. Show the observed confirmation count rather than guessing *"1 of 3 confirmations"*.
- **Surface recoverable minting hiccups inline:** If a deposit was paid on-chain or over lightning but mint issuance fails temporarily, keep funds reassuringly visible (e.g., *"{amount} · not added yet"* with an inline retry action) instead of showing an error that implies lost money.

### Edit mint URL & refresh mint settings

{% include image-gallery.html pages = page.images_mint-url-edit %}

It's useful to provide users with the ability to manually update or refresh mint settings in their wallets. While best practices suggest that wallets should auto-refresh and update mint settings periodically, there may be cases where this isn't supported, or a mint undergoes significant updates, such as a URL change. By allowing users to edit the mint URL or refresh settings manually, you ensure that users always have the latest mint configurations.

### Metadata and information management

[NUT-06](https://github.com/cashubtc/nuts/blob/main/06.md) provides a standardized way to display metadata for Cashu mints. Incorporating these metadata fields makes your application more transparent and informative. Clearly distinguish between **information published by the mint itself** (such as descriptions and notices) and **independent observations** (such as health checks or Nostr reviews). Here's a breakdown of each field and how it can be used in wallet design:

#### Mint identity, icon, and version

<div class="center" markdown="1">

{% include picture.html
   image = "/assets/images/guide/how-it-works/ecash/cashu-id1.png"
   retina = "/assets/images/guide/how-it-works/ecash/cashu-id1@2x.png"
   modalImage = "/assets/images/guide/how-it-works/ecash/cashu-id1@2x.png"
   alt-text = "Mint identity and version display in a wallet interface"
   width = 507
   height = 813
   layout = "float-right-desktop -background -shadow"
   caption = "Consider the most important information to display to the user about the mint."
%}

`name`: The name of the mint. Display this prominently in mint listings and details pages to help users quickly identify different mints.

`icon_url`: An optional icon image for the mint. Load icons over HTTPS only with no referrer header, and always provide a clean deterministic fallback (such as an initial avatar) when missing or broken.

`version`: Shows the implementation name and software version of the mint (e.g., `Nutshell`, `cdk-mintd`, `nutmix`). Display this in the mint details to inform users about the mint's current software status.

`urls` and `tos_url`: Mints can advertise alternate endpoints (including Tor `.onion` addresses) and a link to their Terms of Service. Present `tos_url` as an explicit external link (HTTPS-only) and surface Tor availability where relevant.

</div>

#### Mint descriptions

<div class="center" markdown="1">

{% include picture.html
   image = "/assets/images/guide/how-it-works/ecash/cashu-id2.png"
   retina = "/assets/images/guide/how-it-works/ecash/cashu-id2@2x.png"
   modalImage = "/assets/images/guide/how-it-works/ecash/cashu-id2@2x.png"
   alt-text = "Mint descriptions display in a wallet interface"
   width = 600
   height = 813
   layout = "float-right-desktop -background -shadow"
   caption = "Different mint operators may use the description fields differently. Consider this when designing your mint details screen."
%}

`description`: A short description of the mint. Consider displaying this in mint listings or as a subtitle under the mint name to give users a quick overview.

`description_long`: A more detailed description. Label this clearly as *"Description from the mint"* and clamp long text behind a *"Read more"* toggle so a verbose operator note cannot push critical health or contact details off the screen.

</div>

#### Contact information

<div class="center" markdown="1">

{% include picture.html
   image = "/assets/images/guide/how-it-works/ecash/cashu-id3.png"
   retina = "/assets/images/guide/how-it-works/ecash/cashu-id3@2x.png"
   modalImage = "/assets/images/guide/how-it-works/ecash/cashu-id3@2x.png"
   alt-text = "Mint contact information display in a wallet interface"
   width = 493
   height = 813
   layout = "float-right-desktop -background -shadow"
   caption = "Contact information is optional for the mint operator to include. If there is no contact information, consider not displaying this metadata."
%}

`contact`: A list of contact methods for the mint operator. Display this in the mint details as tap-to-copy rows or direct links with clear labels (Email, Nostr, X) and truncate long Nostr public keys cleanly in the middle. If empty, hide the section entirely.

</div>

#### Important announcements

<div class="center" markdown="1">

{% include picture.html
   image = "/assets/images/guide/how-it-works/ecash/cashu-id4.png"
   retina = "/assets/images/guide/how-it-works/ecash/cashu-id4@2x.png"
   modalImage = "/assets/images/guide/how-it-works/ecash/cashu-id4@2x.png"
   alt-text = "Example of important announcements display in a wallet interface"
   width = 521
   height = 813
   layout = "float-right-desktop -background -shadow"
   caption = "A message of the day can consist of anything the mint operator wants to tell the user, such as a new feature or upcoming maintenance."
%}

`motd` (Message of the day): Used for operator announcements. Attribute it clearly as a notice from the mint rather than a system health alert, and—because `motd` has no timestamp of its own—show when it was last fetched (for example, *"Fetched 3m ago"*) so users can tell whether an announcement is current.

</div>

#### Operational limits and supported features

<div class="center" markdown="1">

{% include picture.html
   image = "/assets/images/guide/how-it-works/ecash/cashu-id5.png"
   retina = "/assets/images/guide/how-it-works/ecash/cashu-id5@2x.png"
   modalImage = "/assets/images/guide/how-it-works/ecash/cashu-id5@2x.png"
   alt-text = "Example of supported features display in a wallet interface"
   width = 515
   height = 813
   layout = "float-right-desktop -background -shadow"
   caption = "Supported features and payment limits are read from the mint's NUT-06 info endpoint."
%}

`nuts`: Indicates which NUT specifications the mint supports along with per-method settings. Lead with the practical **payment capabilities and limits** from NUT-04 and NUT-05 (whether lightning, BOLT12, or on-chain deposits/withdrawals are enabled or paused, supported units like `sat` or `usd`, and `min_amount` / `max_amount` limits), followed by the optional NUTs the mint supports.

</div>

{% include tip/open.html color="green" icon="check" label="Lead with limits, pair optional NUT numbers with spec titles" %}

Do not list mandatory core NUTs (`NUT-00` through `NUT-06`, and `NUT-20`) as "features"—every compliant mint requires them, and surfacing generic phrases like *"Use without an account"* adds clutter without helping users compare mints. Instead, lead with concrete deposit/withdrawal limits and supported units, then list optional NUTs (`NUT-07` and above) using **both the NUT number and its official specification title** (for example, `NUT-18 · Payment requests`, `NUT-27 · Nostr mint backup`). This gives newcomers readable context while letting experienced users verify exact protocol support.

{% include tip/close.html %}

#### Organizing Cashu metadata fields
When designing your Cashu wallet, organize metadata fields in a clear hierarchy:

- Use `name`, `icon_url` (with fallback), URL, and live status in mint listings for quick scanning.
- On the mint detail page, lead with status and any verbatim error, followed by clearly attributed mint-authored content (`description_long`, `motd` with fetch time), contact details, and a structured capabilities card showing deposit/withdrawal limits, optional NUTs (`07+`), software `version`, and `tos_url`.
- Hide empty sections rather than rendering placeholder dashes.

By effectively incorporating these Cashu metadata fields, you create a transparent experience that helps users decide which mints to trust and use.

### Spending conditions (Nutroot, P2PK, and P2BK)

{% include image-gallery.html pages = page.images_p2pk %}

[NUT-10](https://github.com/cashubtc/nuts/blob/main/10.md) defines Cashu spending conditions. On Keysets V3, Cashu uses **Nutroot secrets**—a Taproot-inspired construction that unifies [Pay-to-Pubkey (legacy NUT-11)](https://github.com/cashubtc/nuts/blob/main/legacy/11.md), [HTLCs (legacy NUT-14)](https://github.com/cashubtc/nuts/blob/main/legacy/14.md), multisig, and timelocks into a single key-path and script-path model. Locking a token to a recipient's public key ensures that only the intended recipient can redeem it, making offline and chat handoffs far safer against interception.

[NUT-28 (Pay-to-Blinded-Key / P2BK)](https://github.com/cashubtc/nuts/blob/main/28.md) strengthens this further by blinding the recipient's public key with an ECDH shared secret so the mint cannot correlate multiple locked payments received by the same person.

Design best practices for locked ecash:
- **Prefer P2BK when available:** When locking a token to a known contact's public key or Nostr `npub`, use P2BK automatically if the mint supports it so privacy is preserved across repeated payments.
- **Make locking opt-in when compatibility is uncertain:** A locked token can only be claimed by a wallet holding the matching private key. In chat or peer-to-peer flows where the recipient might open the token in an external wallet, default locking to off (or clearly explain which wallet can unlock it).
- **Include a seed-derived timelock refund path:** When sending a locked token, attaching a timelock (for example, 7 days) with a refund public key derived deterministically from the sender's wallet seed ensures that unclaimed tokens can be reclaimed—even after a wallet restore.

{% include tip/open.html color="blue" icon="info" label="Locked ecash and backup compatibility" %}

Always clarify how locking keys are backed up. Keys derived deterministically from the wallet's BIP-39 seed can be recovered during restore, whereas standalone imported keys (such as a separate Nostr `nsec` or randomly generated key) must be backed up separately or locked tokens tied to them cannot be claimed after recovery.

{% include tip/close.html %}

### Edge-case resilience and failure recovery

Real-world ecash wallets encounter network drops, partially spent bearer tokens, large QR codes, and gated mints. Handling these gracefully separates dependable wallets from prototypes:

- **Salvage partially spent tokens:** If a recipient tries to claim a multi-proof token where some proofs were already spent, check each proof's state ([NUT-07](https://github.com/cashubtc/nuts/blob/main/07.md)) and claim the unspent remainder, clearly showing how much was salvaged instead of failing all-or-nothing.
- **Flag suspect mints without stranding funds:** If a mint returns an invalid signature or failing DLEQ proof, warn the user that the mint behaved unexpectedly and advise moving funds elsewhere—without discarding already-swapped ecash.
- **Use animated QR codes for large tokens ([NUT-16](https://github.com/cashubtc/nuts/blob/main/16.md)):** When a token exceeds comfortable static QR density, switch automatically to an animated QR code (or offer copy/share when a code is too dense for a small screen).
- **Explain authenticated mints plainly ([NUT-21](https://github.com/cashubtc/nuts/blob/main/21.md) & [NUT-22](https://github.com/cashubtc/nuts/blob/main/22.md)):** Some private or community mints require an OpenID Connect sign-in to issue single-use Blind Authentication Tokens (BATs). Explain clearly that sign-in authorizes access to the mint, while BATs keep individual transactions anonymous within the mint's user group.
- **Provide copyable diagnostic details:** Behind a quiet **Details** row on every transaction receipt, expose support identifiers (transaction ID, quote ID, mint URL, payment proof or on-chain txid) with a one-tap **Copy all** action—while never exposing spendable tokens or NUT-20 quote private keys.

### Embedded, physical, and programmable ecash surfaces

Because Cashu clients need no node or channel management, ecash is increasingly embedded outside standalone mobile wallets:

- **Chat and mesh wallets:** Render detected `cashuA`/`cashuB` strings inline as state-aware claimable cards (`unclaimed`, `claimed`, `spent`, `yours`) with discreet entry points, optional Tor routing, zero counterparty metadata in local payment history, and complete panic-wipe cleanup for sensitive environments.
- **Printable bearer notes and hardware giveaways:** For browser tools that mint physical banknotes (such as [Cashu-brrr](https://brrr.gandlaf.com/)), make it unmistakable that unprinted tokens live only in local browser storage and provide an immediate backup/ZIP path before printing. On dedicated hardware demos (such as [Cashu Pixel](https://github.com/swedishfrenchpress/cashu-pixel-rs)), guard destructive resets behind a deliberate hold-to-erase confirmation showing the exact sat balance at risk.
- **HTTP 402 and AI agent payments ([NUT-24](https://github.com/cashubtc/nuts/blob/main/24.md)):** When designing wallets or extensions that pay `X-Cashu` 402 endpoints automatically (or grant spending access to AI agents via NWC or local daemons), put per-request caps, daily budgets, and scoped permission approvals front and center.

## Fedimint design guidelines

### Federation status display

<div class="center" markdown="1">

{% include picture.html
   image = "/assets/images/guide/how-it-works/ecash/federation-guardian-info.png"
   retina = "/assets/images/guide/how-it-works/ecash/federation-guardian-info@2x.png"
   modalImage = "/assets/images/guide/how-it-works/ecash/federation-guardian-info@2x.png"
   alt-text = ""
   width = 375
   height = 812
   layout = "float-right-desktop -background -shadow"
   caption = "Example of a guardian status display in a wallet interface."
%}

Consider using a prominent, color-coded indicator to show the overall status of the federation. This should reflect whether the federation is fully operational, partially degraded, or offline. This helps users quickly assess the health of a federation.

</div>
### Guardian status indicators
{% include image-gallery.html pages = page.images_guardian-status %}

Consider displaying real-time indicators of each guardian's status, such as the connection status and last activity. This information builds trust by keeping users informed about the reliability and performance of the guardians managing their funds.

### Metadata and information management

#### Federation metadata fields: explanation and usage

Federations can provide configuration and [metadata](https://github.com/fedimint/fedimint/blob/main/docs/spec/01-metadata.md) to users. These metadata fields are consensus-relevant, meaning they must be consistent across all federation members. This ensures that users can rely on their accuracy. Let's explore the core metadata fields defined in the Fedimint protocol:

#### Federation overview and expiration

<div class="center" markdown="1">

{% include image-gallery.html pages = page.images_guardian-expiry %}

`federation_name`: This field provides the name of the federation. It should be displayed prominently in the federation overview to help users quickly identify which federation they are interacting with.

`federation_expiry_timestamp`: This field contains a timestamp indicating when the federation will shut down. It's crucial to display this information clearly to users, possibly with a countdown or warning as the expiration date approaches.

</div>

#### User onboarding and information

<div class="center" markdown="1">

{% include picture.html
   image = "/assets/images/guide/how-it-works/ecash/federation-welcome.png"
   retina = "/assets/images/guide/how-it-works/ecash/federation-welcome@2x.png"
   modalImage = "/assets/images/guide/how-it-works/ecash/federation-welcome@2x.png"
   alt-text = "Federation welcome message display in a wallet interface."
   width = 632
   height = 812
   layout = "float-right-desktop -background -shadow"
   caption = "A welcome message being used during the new user onboarding process."
%}

`welcome_message`: This field contains a welcome message for new users joining the federation. It could be displayed during the onboarding process to provide users with important information or instructions.

</div>

{% include tip/open.html color="blue" icon="info" label="Flexible use of welcome message" %}
Different federations may choose to display the welcome message in different contexts. Some may use it as a welcome message, others may use it to display the terms of service or other important information.
{% include tip/close.html %}

#### Organizing Fedimint metadata fields

When designing your Fedimint wallet interface, consider organizing these metadata fields in a logical, user-friendly manner to help users understand and interact with the federation. Here are some suggestions:

1. Display the `federation_name` prominently in the federation overview for quick identification.
2. Create a detailed federation information page incorporating the `welcome_message` and `federation_expiry_timestamp`, ensuring users are aware of important information and any time limitations.
3. Implement notifications or warnings based on the `federation_expiry_timestamp` to keep users informed about the federation's lifespan.

By effectively incorporating these Fedimint metadata fields you can create a more transparent and informative experience for users, helping them understand the federation's structure, rules, and trusted entities.

---
Next, learn how [private key management]({{ '/guide/how-it-works/private-key-management/introduction/' | relative_url }}) works.

{% include next-previous.html
   previousUrl = "/guide/how-it-works/ecash/fedimint/"
   previousName = "Fedimint"
   nextUrl = "/guide/how-it-works/private-key-management/introduction/"
   nextName = "Private key management"
%}
