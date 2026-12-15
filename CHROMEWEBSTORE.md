# MailHush Chrome Web Store listing

Last updated: 2026-12-15

## Store listing

MailHush masks emails, card numbers, IBANs, API keys and custom text before you share your screen.

Choose labels, dots or a partial mask in the toolbar popup. Turn on additional detectors, create rules for your own text or skip particular sites in settings. Press Alt+Shift+M to toggle masking.

Check your screen before sharing. Images, videos, PDFs, browser controls and focused fields can still show sensitive information. Masking changes what you see, not what the website stores or submits.

## Graphics for the next release

- Use the 128 × 128 icon from the Chrome build, generated from `assets/icon.png`.
- Refresh screenshots showing the toolbar, popup or settings in either theme. Use a 1280 × 800 or 640 × 400 capture with sample data.
- Replace promotional artwork that still shows the mint logo. The website’s 1200 × 630 social card is for link previews, not a store screenshot.

## Permissions and privacy

- `storage` saves preferences, custom masking rules and skipped sites locally.
- Access to all sites lets MailHush find and mask text across pages and embedded frames without requiring a click on every navigation.

The extension processes page content locally and sends no data to a server. The [privacy notes](https://github.com/pc-style/mailhush#trust-and-privacy-boundary) describe the limits of masking. [Report a problem](https://github.com/pc-style/mailhush/issues).

## Version history

2.0.3 (2026-12-15): new toolbar icon, popup and settings colors for light and dark themes. No changes to permissions or masking behavior.
