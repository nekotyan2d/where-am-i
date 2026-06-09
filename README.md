# Where Am I?

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-blue.svg)
![Chrome](https://img.shields.io/badge/Browser-Chrome-green.svg)

A Chrome extension that displays your current country's flag as the browser toolbar icon, based on your public IP address. Useful for verifying VPN connections at a glance.

<p align="center">
  <img src="screenshots/popup-dark.png" alt="Popup">
</p>

## Features

- Shows your country's flag as the toolbar icon
- Updates automatically every minute and on network reconnection
- Popup displays country name, country code, and current IP address
- Dark mode support based on system preference
- Manual refresh button in the popup

## Installation

This extension is not published to the Chrome Web Store. Load it manually as an unpacked extension:

1. Clone or download this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable **Developer mode** (toggle in the top-right corner)
4. Click **Load unpacked** and select the project folder
5. The extension icon will appear in the toolbar and update within a few seconds

To pin the icon to the toolbar, click the puzzle piece icon in Chrome and pin **Where Am I?**.

## Updating

After pulling new changes, go to `chrome://extensions/` and click the reload button on the extension card.

## Permissions

| Permission                | Reason                                                                                |
| ------------------------- | ------------------------------------------------------------------------------------- |
| `alarms`                  | Schedules a periodic check every minute to detect network/VPN changes                 |
| `storage`                 | Caches the last known location so the popup loads instantly without a network request |
| `https://freeipapi.com/*` | Fetches your current public IP address and country                                    |
| `https://flagcdn.com/*`   | Downloads the country flag image                                                      |

## Privacy

- Your **IP address** is sent to [freeipapi.com](https://freeipapi.com) to determine your current country. No API key or account is required.
- Your **country code** is sent to [flagcdn.com](https://flagcdn.com) to fetch the flag image.
- No data is stored remotely, tracked, or shared with anyone. Everything stays in your browser's local storage.

## License

[MIT](LICENSE)
