# Lovelace examples

## Yoin Card

![Yoin Card](https://github.com/geertmeersman/yoin/raw/main/images/lovelace/yoin-card.png)

```yaml
type: custom:yoin-card
msisdn: '32468123456'
name: ''
```

## Yoin Chip Card

![Yoin Chip Card](https://github.com/geertmeersman/yoin/raw/main/images/lovelace/yoin-chip-card.png)

```yaml
type: custom:yoin-chip-card
msisdn: '32468123456'
navigate_to: /config/integrations
```

## Voice, SMS & Data overview (legacy)

![Lovelace overview](https://github.com/geertmeersman/yoin/raw/main/images/screenshots/lovelace_overview.png)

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
              card:
                - background: >-
                    [[[ return
                    variables.var_call.used_percentage>90?"red":"#398087" ]]]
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
              card:
                - background: >-
                    [[[ return
                    variables.var_internet.used_percentage>90?"red":"#00a5db"
                    ]]]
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
              card:
                - background: >-
                    [[[ return variables.var_call.Percentage>90?"red":"#8d7fdb"
                    ]]]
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

## Subscription details + gauge (legacy)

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

### Config flow

![Config flow](https://github.com/geertmeersman/yoin/raw/main/images/screenshots/config_flow.png)

![Config options](https://github.com/geertmeersman/yoin/raw/main/images/screenshots/config_options.png)

### Msisdn info

![Msisdn](https://github.com/geertmeersman/yoin/raw/main/images/screenshots/msisdn.png)

### Useraccount

![Useraccount](https://github.com/geertmeersman/yoin/raw/main/images/screenshots/useraccount.png)

### Youcoins

![Youcoins](https://github.com/geertmeersman/yoin/raw/main/images/screenshots/youcoins.png)

### Invoices

![Invoices](https://github.com/geertmeersman/yoin/raw/main/images/screenshots/invoices.png)
