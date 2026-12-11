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

### Yoin Card

![Yoin Card](https://github.com/geertmeersman/yoin/raw/main/images/lovelace/yoin-card.png)

```yaml
type: custom:yoin-card
msisdn: '32468123456'
name: ''
```

### Yoin Chip Card

![Yoin Chip Card](https://github.com/geertmeersman/yoin/raw/main/images/lovelace/yoin-chip-card.png)

```yaml
type: custom:yoin-chip-card
msisdn: '32468123456'
navigate_to: /config/integrations
```

### Voice, Sms & Data overview (legacy)

![Lovelace overview.](https://github.com/geertmeersman/yoin/raw/main/images/screenshots/lovelace_overview.png)

<details><summary>Show markdown code</summary>

**Replace &lt;mobile_number&gt; by your mobile number**

```yaml
type: custom:button-card
variables:
  var_call: '[[[ return states["sensor.yoin_<mobile_number>_voice_sms"].attributes;]]]'
  var_internet: '[[[ return states["sensor.yoin_<mobile_number>_data"].attributes;]]]'
  var_remaining: >-
    [[[ return
    states["sensor.yoin_<mobile_number>_remaining_days"].attributes;]]]
styles:
  grid:
    - grid-template-areas: "'balance' 'product'"
    - grid-template-rows: 1fr
  card:
    - padding: 0px
custom_fields:
  balance:
    card:
      type: custom:button-card
      styles:
        grid:
          - grid-template-areas: "'minuten data sms'"
          - grid-template-columns: 1fr 1fr 1fr
        card:
          - padding: 0px
      custom_fields:
        minuten:
          card:
            show_name: true
            show_icon: false
            name: '[[[ return "belminuten" ]]]'
            type: custom:button-card
            tap_action:
              action: navigate
              navigation_path: /lovelace/abonnementen
            custom_fields:
              totaal: |
                [[[
                  return 'van de '+variables.var_call.BundleDurationWithUnits+' gebruikt'
                ]]]
              gebruikt: |
                [[[
                  return variables.var_call.UsedAmount+''
                ]]]
            styles:
              custom_fields:
                gebruikt:
                  - font-size: 20px
                totaal:
                  - font-size: 10px
              grid:
                - grid-template-areas: '"gebruikt" "n" "totaal"'
              label:
                - font-size: 20px
              card:
                - background: >-
                    [[[ return
                    variables.var_call.used_percentage>90?"red":"#398087" ]]]
                - background-size: cover
                - background-position: center
                - font-weight: bold
                - font-family: Helvetica
                - font-size: 13px
        data:
          card:
            show_name: true
            show_icon: false
            name: '[[[ return "mobiele data" ]]]'
            type: custom:button-card
            tap_action:
              action: navigate
              navigation_path: /lovelace/abonnementen
            custom_fields:
              totaal: |
                [[[
                  return 'van de '+variables.var_internet.BundleDurationWithUnits+' gebruikt'
                ]]]
              resterend: |
                [[[
                  return Math.ceil(variables.var_internet.Percentage)+'%'
                ]]]
            styles:
              custom_fields:
                resterend:
                  - font-size: 20px
                totaal:
                  - font-size: 10px
              grid:
                - grid-template-areas: '"resterend" "n" "totaal"'
              label:
                - font-size: 20px
              card:
                - background: >-
                    [[[ return
                    variables.var_internet.used_percentage>90?"red":"#00a5db"
                    ]]]
                - background-size: cover
                - background-position: center
                - font-weight: bold
                - font-family: Helvetica
                - font-size: 13px
        sms:
          card:
            show_name: true
            show_icon: false
            name: '[[[ return "sms''en" ]]]'
            type: custom:button-card
            tap_action:
              action: navigate
              navigation_path: /lovelace/abonnementen
            custom_fields:
              totaal: |
                [[[
                  return 'van de '+variables.var_call.BundleDurationWithUnits.replace(' Min', '')+' gebruikt'
                ]]]
              gebruikt: |
                [[[
                  return variables.var_call.UsedAmount+''
                ]]]
            styles:
              custom_fields:
                gebruikt:
                  - font-size: 20px
                totaal:
                  - font-size: 10px
              grid:
                - grid-template-areas: '"gebruikt" "n" "totaal"'
              label:
                - font-size: 20px
              card:
                - background: >-
                    [[[ return variables.var_call.Percentage>90?"red":"#8d7fdb"
                    ]]]
                - background-size: cover
                - background-position: center
                - font-weight: bold
                - font-family: Helvetica
                - font-size: 13px
  product:
    card:
      type: markdown
      content: >
        ###### Nog
        {{state_attr('sensor.yoin_<mobile_number>_remaining_days','NumberOfRemainingDays')|int}}
        dagen | Vervalt op
        {{state_attr('sensor.yoin_<mobile_number>_remaining_days','StartDate')}}
```

</details>

### Subscription details + gauge

![Lovelace Usage Gauge](https://github.com/geertmeersman/yoin/raw/main/images/screenshots/lovelace_usage_gauge.png)

<details><summary>Show markdown code</summary>

**Replace &lt;mobile_number&gt; by your mobile number**

```yaml
type: vertical-stack
cards:
  - type: markdown
    content: >
      # Username : {{ states["sensor.yoin_<mobile_number>_data"].state|int}}%

      Product: {{
      states["sensor.yoin_<mobile_number>_abonnement_type"].attributes.friendly_name
      }}

      Data verbruikt: {{
      states["sensor.yoin_<mobile_number>_data"].attributes.UsedAmount}}/{{
      states["sensor.yoin_<mobile_number>_data"].attributes.BundleDurationWithUnits}}

      Voice/sms verbruikt: {{
      states["sensor.yoin_<mobile_number>_voice_sms"].attributes.UsedAmount}}/{{
      states["sensor.yoin_<mobile_number>_voice_sms"].attributes.BundleDurationWithUnits}}

      Nog {{ states["sensor.yoin_<mobile_number>_remaining_days"].state }} dagen
      resterend in de huidige periode

      Laatste update:
      {{state_attr('sensor.yoin_<mobile_number>_sim_info','last_synced') |
      as_timestamp | timestamp_custom("%d-%m-%Y %H:%M")}}
    style: |
      ha-card {
        background: {% if(states.sensor.yoin_<mobile_number>_data.state|int > 90) %}red{% elif(states.sensor.yoin_<mobile_number>_data.state|int > 80) %}orange{% else %}green{%- endif %};
        background-image: url(https://github.com/geertmeersman/yoin/raw/main/custom_components/yoin/brand/logo_text.png);
        background-size: cover;
        background-position: center;
        font-weight: bold;
        font-family: Helvetica;
        font-size: 13px;
      }
  - type: custom:dual-gauge-card
    title: Username
    min: 0
    max: 100
    shadeInner: true
    cardwidth: 350
    outer:
      entity: sensor.yoin_<mobile_number>_data
      label: gebruikt
      min: 0
      max: 100
      unit: "%"
      colors:
        - color: var(--label-badge-green)
          value: 0
        - color: var(--label-badge-yellow)
          value: 60
        - color: var(--label-badge-red)
          value: 80
    inner:
      entity: sensor.yoin_<mobile_number>_remaining_days
      label: period
      attribute: period_percentage_completed
      min: 0
      max: 100
      unit: "%"
```

</details>

## Screenshots

### Msisdn info

![Msisdn](https://github.com/geertmeersman/yoin/raw/main/images/screenshots/msisdn.png)

### Useraccount

![Useraccount](https://github.com/geertmeersman/yoin/raw/main/images/screenshots/useraccount.png)

### Youcoins

![Youcoins](https://github.com/geertmeersman/yoin/raw/main/images/screenshots/youcoins.png)

### Invoices

![Invoices](https://github.com/geertmeersman/yoin/raw/main/images/screenshots/invoices.png)

### Config flow

![Config flow](https://github.com/geertmeersman/yoin/raw/main/images/screenshots/config_flow.png)

![Config options](https://github.com/geertmeersman/yoin/raw/main/images/screenshots/config_options.png)

## Code origin

The code of this integration has been written by analysing the calls done by the Yoin website.

🚨 **Disclaimer:** This project is not affiliated with Yoin.

---

## License

[MIT](LICENSE) © [Geert Meersman](https://github.com/geertmeersman)
