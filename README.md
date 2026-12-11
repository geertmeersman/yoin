<img src="https://github.com/geertmeersman/yoin/raw/main/custom_components/yoin/brand/logo.png"
     alt="Yoin"
     align="right"
     style="width: 120px; margin-right: 10px;" />
# Yoin for Home Assistant

A Home Assistant integration to monitor your [Yoin](https://my.yoin.be) usage.

> To avoid IP blacklisting, the update interval is set to a minimum of 2 hours (configurable). On restart, Home Assistant loads data from local storage and refreshes after the configured interval.

## Features

- 📱 Mobile data sensors
- 📞 Voice & SMS sensors
- 👤 User account information
- 🃏 Built-in Lovelace cards (auto-registered, no manual resource setup needed)

---

[![Maintainer](https://img.shields.io/badge/maintainer-Geert%20Meersman-green?style=for-the-badge&logo=github)](https://github.com/geertmeersman)
[![Buy me an Omer](https://img.shields.io/badge/Buy%20me%20an%20Omer-donate-yellow?style=for-the-badge&logo=buymeacoffee)](https://www.buymeacoffee.com/geertmeersman)

[![MIT License](https://img.shields.io/github/license/geertmeersman/yoin?style=flat-square)](https://github.com/geertmeersman/yoin/blob/master/LICENSE)
[![HACS Default](https://img.shields.io/badge/HACS-Default-41BDF5.svg?style=flat-square)](https://github.com/hacs/integration)

[![Open in HACS](https://my.home-assistant.io/badges/hacs_repository.svg?style=flat-square)](https://my.home-assistant.io/redirect/hacs_repository/?owner=geertmeersman&repository=yoin&category=integration)

[![GitHub Issues](https://img.shields.io/github/issues/geertmeersman/yoin)](https://github.com/geertmeersman/yoin/issues)
[![Resolve Time](http://isitmaintained.com/badge/resolution/geertmeersman/yoin.svg)](http://isitmaintained.com/project/geertmeersman/yoin)
[![Open Issues](http://isitmaintained.com/badge/open/geertmeersman/yoin.svg)](http://isitmaintained.com/project/geertmeersman/yoin)
[![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-brightgreen.svg)](https://github.com/geertmeersman/yoin/pulls)

[![Validation Status](https://github.com/geertmeersman/yoin/actions/workflows/validate.yml/badge.svg)](https://github.com/geertmeersman/yoin/actions/workflows/validate.yml)
[![Python](https://img.shields.io/badge/Python-FFD43B?logo=python)](https://github.com/geertmeersman/yoin/search?l=python)
[![Latest Release](https://img.shields.io/github/v/release/geertmeersman/yoin?logo=github)](https://github.com/geertmeersman/yoin/releases)
[![Downloads (latest release)](https://img.shields.io/github/downloads/geertmeersman/yoin/latest/total)](https://github.com/geertmeersman/yoin/releases/latest)
[![Last Commit](https://img.shields.io/github/last-commit/geertmeersman/yoin)](https://github.com/geertmeersman/yoin/commits)

## Table of contents

- [Yoin for Home Assistant](#yoin-for-home-assistant)
  - [Features](#features)
  - [Table of contents](#table-of-contents)
  - [Installation](#installation)
    - [Using the Home Assistant Marketplace (recommended)](#using-the-home-assistant-marketplace-recommended)
    - [Manual](#manual)
  - [Contributions](#contributions)
  - [Troubleshooting](#troubleshooting)
  - [Lovelace examples](#lovelace-examples)
  - [Screenshots](#screenshots)
  - [Code origin](#code-origin)
  - [License](#license)

## Installation

### Using the [Home Assistant Marketplace](https://www.home-assistant.io/integrations/marketplace/) (recommended)

**Click on this button:**

[![Open your Home Assistant instance and open the repository inside the Home Assistant Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg?style=flat-square)](https://my.home-assistant.io/redirect/hacs_repository/?owner=geertmeersman&repository=yoin&category=integration)

**or follow these steps:**

1. Simply search for `Yoin` in the Home Assistant Marketplace and install it easily.
2. Restart Home Assistant
3. Go to **Settings > Devices & Services > Integrations** and add `Yoin`.
4. Enter your Yoin username and password.

### Manual Installation

1. Copy the `custom_components/yoin` directory to `config/custom_components/yoin` in your Home Assistant setup.
2. Restart Home Assistant.
3. Follow steps 3 and 4 from the Marketplace installation.

---

## Contributions

Contributions are welcome! Please read the [Contribution Guidelines](CONTRIBUTING.md) before submitting a PR.

---

## Troubleshooting

→ Full troubleshooting guide: [docs/troubleshooting.md](docs/troubleshooting.md)

---

## Lovelace examples

![Yoin Card](https://github.com/geertmeersman/yoin/raw/main/images/lovelace/yoin-card.png)

```yaml
type: custom:yoin-card
msisdn: '32468123456'
name: ''
```

→ More examples: [docs/lovelace.md](docs/lovelace.md)

## Screenshots

### Config flow

![Config flow](https://github.com/geertmeersman/yoin/raw/main/images/screenshots/config_flow.png)

![Config options](https://github.com/geertmeersman/yoin/raw/main/images/screenshots/config_options.png)

## Code origin

The code of this integration has been written by analysing the calls done by the Yoin website.

🚨 **Disclaimer:** This project is not affiliated with Yoin.

---

## License

[MIT](LICENSE) © [Geert Meersman](https://github.com/geertmeersman)
