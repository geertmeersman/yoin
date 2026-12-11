const YOIN_I18N = {
  nl: {
    data: 'Data',
    calling: 'Bellen',
    remaining_days: 'Resterende dagen',
    started: 'Gestart',
    subscription: 'Abonnement',
    contract_start: 'Contract start',
    active: 'Actief',
    inactive: 'Inactief',
    unlimited: 'Onbeperkt',
    gb_remaining_of: 'GB resterend van',
    min_remaining: 'min resterend',
    per_month: '/maand',
    msisdn_label: 'Mobiele lijn (msisdn)',
    name_label: 'Naam (optioneel)',
    name_placeholder: 'bv. Mijn Yoin',
    navigate_label: 'Navigeer naar (tap)',
  },
  en: {
    data: 'Data',
    calling: 'Calling',
    remaining_days: 'Remaining days',
    started: 'Started',
    subscription: 'Subscription',
    contract_start: 'Contract start',
    active: 'Active',
    inactive: 'Inactive',
    unlimited: 'Unlimited',
    gb_remaining_of: 'GB remaining of',
    min_remaining: 'min remaining',
    per_month: '/month',
    msisdn_label: 'Mobile line (msisdn)',
    name_label: 'Name (optional)',
    name_placeholder: 'e.g. My Yoin',
    navigate_label: 'Navigate to (tap)',
  },
  fr: {
    data: 'Données',
    calling: 'Appels',
    remaining_days: 'Jours restants',
    started: 'Démarré',
    subscription: 'Abonnement',
    contract_start: 'Début du contrat',
    active: 'Actif',
    inactive: 'Inactif',
    unlimited: 'Illimité',
    gb_remaining_of: 'Go restants sur',
    min_remaining: 'min restantes',
    per_month: '/mois',
    msisdn_label: 'Ligne mobile (msisdn)',
    name_label: 'Nom (optionnel)',
    name_placeholder: 'ex. Mon Yoin',
    navigate_label: 'Naviguer vers (tap)',
  },
  pt: {
    data: 'Dados',
    calling: 'Chamadas',
    remaining_days: 'Dias restantes',
    started: 'Iniciado',
    subscription: 'Assinatura',
    contract_start: 'Início do contrato',
    active: 'Ativo',
    inactive: 'Inativo',
    unlimited: 'Ilimitado',
    gb_remaining_of: 'GB restantes de',
    min_remaining: 'min restantes',
    per_month: '/mês',
    msisdn_label: 'Linha móvel (msisdn)',
    name_label: 'Nome (opcional)',
    name_placeholder: 'ex. Yoin pessoal',
    navigate_label: 'Navegar para (tap)',
  },
};

function _t(hass, key) {
  const lang = (hass?.locale?.language || 'en').slice(0, 2).toLowerCase();
  return (YOIN_I18N[lang] || YOIN_I18N.en)[key] || YOIN_I18N.en[key] || key;
}

const STYLES = `
  :host {
    display: block;
    width: 100%;
  }
  ha-card {
    display: flex;
    flex-direction: column;
    width: 100%;
    background: var(--card-background-color);
    color: var(--primary-text-color);
    font-family: var(--paper-font-body1_-_font-family);
    overflow: hidden;
    border-radius: var(--ha-card-border-radius, 12px);
  }
  .header {
    display: flex; align-items: center; gap: 12px;
    padding: 14px 16px;
    background: var(--card-background-color);
    border-bottom: 1px solid var(--divider-color);
    cursor: pointer;
  }
  .header-text { flex: 1; }
  .header-name { font-size: 1em; font-weight: 700; }
  .header-sub { font-size: 0.8em; color: var(--secondary-text-color); }
  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1px;
    background: var(--divider-color);
  }
  .tile {
    background: var(--card-background-color);
    padding: 14px 16px; cursor: pointer;
  }
  .tile:hover { filter: brightness(1.05); }
  .tile.full { grid-column: 1 / -1; }
  .tile-label {
    font-size: 0.7em; font-weight: 600; text-transform: uppercase;
    letter-spacing: 0.08em; color: var(--secondary-text-color);
    margin-bottom: 6px; display: flex; align-items: center; gap: 4px;
  }
  .tile-label ha-icon { --mdc-icon-size: 12px; }
  .tile-value { font-size: 1.3em; font-weight: 700; line-height: 1.2; }
  .tile-sub { font-size: 0.78em; color: var(--secondary-text-color); margin-top: 2px; }
  .progress-bg {
    height: 5px; border-radius: 3px;
    background: var(--divider-color);
    margin-top: 8px; overflow: hidden;
  }
  .progress-fill { height: 100%; border-radius: 3px; transition: width 0.4s ease; }
  .info-row {
    background: var(--card-background-color);
    grid-column: 1 / -1;
    display: flex; justify-content: space-between; align-items: center;
    padding: 10px 16px;
    border-top: 1px solid var(--divider-color);
  }
  .info-label { font-size: 0.75em; color: var(--secondary-text-color); display: flex; align-items: center; gap: 4px; }
  .info-label ha-icon { --mdc-icon-size: 12px; }
  .info-value { font-size: 0.85em; color: var(--secondary-text-color); }
  .badge {
    font-size: 0.7em; font-weight: 700; padding: 3px 9px;
    border-radius: 10px; letter-spacing: 0.05em;
  }
  .badge-active {
    background: var(--success-color-background, rgba(76,175,80,0.15));
    color: var(--success-color, #4caf50);
  }
  .badge-inactive {
    background: var(--error-color-background, rgba(224,92,106,0.15));
    color: var(--error-color, #e05c6a);
  }
`;

function barColor(pct) {
  return pct >= 90 ? 'var(--error-color, #e05c6a)' : pct >= 75 ? 'var(--warning-color, #e0956a)' : 'var(--primary-color)';
}

function progressBar(pct) {
  return `<div class="progress-bg"><div class="progress-fill" style="width:${Math.min(pct, 100).toFixed(1)}%;background:${barColor(pct)};"></div></div>`;
}

function pctRow(sub, pct) {
  return `<div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:4px;">
    <div class="tile-sub">${sub}</div>
    <div style="font-size:0.75em;font-weight:700;color:${barColor(pct)};">${pct.toFixed(1)}%</div>
  </div>`;
}

// -------------------------------------------------------
// Yoin Card
// -------------------------------------------------------
class YoinCard extends HTMLElement {
  set hass(hass) {
    const old = this._hass;
    this._hass = hass;
    if (!old || this._hasChanged(old, hass)) this._render();
  }

  setConfig(config) {
    if (!config.msisdn) throw new Error('msisdn is required');
    this._config = config;
    this._render();
  }

  _watchedEntities() {
    const m = this._config?.msisdn;
    if (!m) return [];
    return ['data', 'voice_sms', 'remaining_days', 'sim_info', 'abonnement_type']
      .map(k => `sensor.yoin_${m}_${k}`);
  }

  _hasChanged(old, hass) {
    return this._watchedEntities().some(id => old.states[id] !== hass.states[id]);
  }

  _s(key) {
    const e = this._hass.states[`sensor.yoin_${this._config.msisdn}_${key}`];
    return e ? e.state : null;
  }

  _a(key, attr) {
    const e = this._hass.states[`sensor.yoin_${this._config.msisdn}_${key}`];
    return e ? (e.attributes[attr] ?? null) : null;
  }

  _eid(key) { return `sensor.yoin_${this._config.msisdn}_${key}`; }

  _render() {
    if (!this._hass || !this._config) return;
    const t = k => _t(this._hass, k);
    this.style.cssText = 'display:block !important;width:100% !important;';

    const name = this._config.name || `+${this._config.msisdn}`;

    const dataPct = parseFloat(this._s('data')) || 0;
    const dataUsedMB = parseFloat(this._a('data', 'UsedAmount')) || 0;
    const dataBundle = this._a('data', 'BundleDurationWithUnits') || '';
    const dataBundleMB = parseFloat(dataBundle) || 0;
    const isUnlimited = this._a('data', '_isUnlimited') === '1';

    const voicePct = parseFloat(this._s('voice_sms')) || 0;
    const voiceUsed = parseFloat(this._a('voice_sms', 'UsedAmount')) || 0;
    const voiceBundle = this._a('voice_sms', 'BundleDurationWithUnits') || '';
    const voiceBundleVal = parseFloat(voiceBundle) || 0;

    const remainingDays = this._s('remaining_days') || '—';
    const periodPct = parseFloat(this._a('remaining_days', 'period_percentage_completed')) || 0;
    const startDate = this._a('remaining_days', 'StartDate') || '';
    const daysInPeriod = this._a('remaining_days', 'days_in_period') || 30;

    const simStatus = this._s('sim_info') || '—';
    const abonnement = (this._a('abonnement_type', 'AbonnementType') || '—').replace('<br/>', ' - ');
    const price = parseFloat(this._s('abonnement_type')) || 0;
    const contractStart = this._a('abonnement_type', 'ContractStartDate') || '';

    const isActive = simStatus === 'Actief' || simStatus === 'Active';

    this.innerHTML = `
      <ha-card>
        <style>${STYLES}</style>
        <div class="header" data-entity="${this._eid('sim_info')}">
          <img src="/yoin/icon.png" style="height:32px;object-fit:contain;border-radius:4px;" alt="Yoin" />
          <div class="header-text">
            <div class="header-name">${name}</div>
            <div class="header-sub">${abonnement}</div>
          </div>
          <span class="badge ${isActive ? 'badge-active' : 'badge-inactive'}">${isActive ? t('active') : t('inactive')}</span>
        </div>
        <div class="grid">

          <div class="tile full" data-entity="${this._eid('data')}">
            <div class="tile-label"><ha-icon icon="mdi:signal-4g"></ha-icon> ${t('data')}</div>
            <div class="tile-value">
              ${isUnlimited
                ? `<span style="color:var(--primary-color)">∞</span> ${t('unlimited')}`
                : `${(dataUsedMB / 1024).toFixed(2)} <small style="font-size:0.6em;color:var(--secondary-text-color)">GB</small>`}
            </div>
            ${!isUnlimited ? pctRow(`${((dataBundleMB - dataUsedMB) / 1024).toFixed(2)} ${t('gb_remaining_of')} ${(dataBundleMB / 1024).toFixed(0)} GB`, dataPct) + progressBar(dataPct) : ''}
          </div>

          <div class="tile" data-entity="${this._eid('voice_sms')}">
            <div class="tile-label"><ha-icon icon="mdi:phone"></ha-icon> ${t('calling')}</div>
            <div class="tile-value">${voiceUsed} <small style="font-size:0.6em;color:var(--secondary-text-color)">min</small></div>
            ${pctRow(`${voiceBundleVal - voiceUsed} ${t('min_remaining')}`, voicePct) + progressBar(voicePct)}
          </div>

          <div class="tile" data-entity="${this._eid('remaining_days')}">
            <div class="tile-label"><ha-icon icon="mdi:calendar-end-outline"></ha-icon> ${t('remaining_days')}</div>
            <div class="tile-value">${remainingDays} <small style="font-size:0.6em;color:var(--secondary-text-color)">/ ${daysInPeriod}</small></div>
            ${progressBar(periodPct)}
            <div class="tile-sub" style="margin-top:4px;">${t('started')}: ${startDate}</div>
          </div>

          <div class="info-row" data-entity="${this._eid('abonnement_type')}">
            <span class="info-label"><ha-icon icon="mdi:currency-eur"></ha-icon> ${t('subscription')}</span>
            <span class="info-value">€${price.toFixed(2)}${t('per_month')}</span>
          </div>
          <div class="info-row" data-entity="${this._eid('abonnement_type')}">
            <span class="info-label"><ha-icon icon="mdi:calendar-start"></ha-icon> ${t('contract_start')}</span>
            <span class="info-value">${contractStart}</span>
          </div>

        </div>
      </ha-card>`;

    this.querySelectorAll('[data-entity]').forEach(el => {
      el.addEventListener('click', () => {
        this.dispatchEvent(new CustomEvent('hass-more-info', {
          detail: { entityId: el.dataset.entity }, bubbles: true, composed: true,
        }));
      });
    });
  }

  getCardSize() { return 5; }
  static getConfigElement() { return document.createElement('yoin-card-editor'); }
  static getStubConfig(hass) {
    const msisdn = Object.keys(hass.states)
      .filter(e => e.match(/^sensor\.yoin_\d+_data$/))
      .map(e => e.replace(/^sensor\.yoin_(\d+)_data$/, '$1'))[0] || '';
    return { msisdn, name: '' };
  }
}

customElements.define('yoin-card', YoinCard);

class YoinCardEditor extends HTMLElement {
  set hass(hass) { this._hass = hass; this._tryRender(); }
  setConfig(config) { this._config = { ...config }; this._tryRender(); }

  _tryRender() {
    if (!this._hass || !this._config) return;
    if (!this._rendered) this._render(); else this._update();
  }

  _msisdns() {
    return Object.keys(this._hass.states)
      .filter(e => e.match(/^sensor\.yoin_\d+_data$/))
      .map(e => e.replace(/^sensor\.yoin_(\d+)_data$/, '$1'));
  }

  _fire(config) {
    this.dispatchEvent(new CustomEvent('config-changed', { detail: { config }, bubbles: true, composed: true }));
  }

  _update() {
    const sel = this.querySelector('#msisdn');
    const inp = this.querySelector('#name');
    if (sel && document.activeElement !== sel) sel.value = this._config.msisdn || '';
    if (inp && document.activeElement !== inp) inp.value = this._config.name || '';
  }

  _render() {
    this._rendered = true;
    const t = k => _t(this._hass, k);
    this.innerHTML = `
      <style>
        .editor { padding: 16px; display: flex; flex-direction: column; gap: 12px; }
        label { font-size: 0.85em; color: var(--secondary-text-color); margin-bottom: 2px; display: block; }
        select, input { width: 100%; padding: 8px 10px; border-radius: 6px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); font-size: 0.95em; box-sizing: border-box; }
      </style>
      <div class="editor">
        <div>
          <label>${t('msisdn_label')}</label>
          <select id="msisdn">${this._msisdns().map(m => `<option value="${m}" ${this._config.msisdn === m ? 'selected' : ''}>${m}</option>`).join('')}</select>
        </div>
        <div>
          <label>${t('name_label')}</label>
          <input id="name" type="text" placeholder="${t('name_placeholder')}" value="${this._config.name || ''}" />
        </div>
      </div>`;
    this.querySelector('#msisdn').addEventListener('change', e => { this._config = { ...this._config, msisdn: e.target.value }; this._fire(this._config); });
    this.querySelector('#name').addEventListener('input', e => { this._config = { ...this._config, name: e.target.value }; this._fire(this._config); });
  }
}

customElements.define('yoin-card-editor', YoinCardEditor);

// -------------------------------------------------------
// Yoin Chip Card
// -------------------------------------------------------
class YoinChipCard extends HTMLElement {
  set hass(hass) {
    const old = this._hass;
    this._hass = hass;
    if (!old || this._hasChanged(old, hass)) this._render();
  }

  setConfig(config) {
    if (!config.msisdn) throw new Error('msisdn is required');
    this._config = config;
    this._render();
  }

  _hasChanged(old, hass) {
    const m = this._config?.msisdn;
    if (!m) return false;
    return ['data', 'remaining_days'].some(k =>
      old.states[`sensor.yoin_${m}_${k}`] !== hass.states[`sensor.yoin_${m}_${k}`]
    );
  }

  _s(key) {
    const e = this._hass.states[`sensor.yoin_${this._config.msisdn}_${key}`];
    return e ? e.state : null;
  }

  _a(key, attr) {
    const e = this._hass.states[`sensor.yoin_${this._config.msisdn}_${key}`];
    return e ? (e.attributes[attr] ?? null) : null;
  }

  _eid(key) { return `sensor.yoin_${this._config.msisdn}_${key}`; }

  _moreInfo(entityId) {
    this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId }, bubbles: true, composed: true }));
  }

  _navigate(path) {
    history.pushState(null, '', path);
    this.dispatchEvent(new CustomEvent('location-changed', { bubbles: true, composed: true }));
  }

  _barColor(dataPct, periodPct) {
    if (dataPct >= 100) return 'var(--error-color, #e05c6a)';
    if (dataPct > periodPct) return 'var(--warning-color, #e0956a)';
    return 'var(--success-color, #4caf50)';
  }

  _bar(pct, color) {
    return `<div style="height:3px;border-radius:2px;background:var(--divider-color);margin-top:3px;overflow:hidden;">
      <div style="height:100%;border-radius:2px;background:${color};width:${Math.min(pct,100).toFixed(1)}%;transition:width 0.4s;"></div>
    </div>`;
  }

  _render() {
    if (!this._hass || !this._config) return;
    const t = k => _t(this._hass, k);

    const dataPct = parseFloat(this._s('data')) || 0;
    const isUnlimited = this._a('data', '_isUnlimited') === '1';
    const dataBundle = this._a('data', 'BundleDurationWithUnits') || '';
    const dataBundleMB = parseFloat(dataBundle) || 0;
    const dataUsedMB = parseFloat(this._a('data', 'UsedAmount')) || 0;
    const remainingGB = ((dataBundleMB - dataUsedMB) / 1024).toFixed(1);

    const remainingDays = this._s('remaining_days') || '—';
    const periodPct = parseFloat(this._a('remaining_days', 'period_percentage_completed')) || 0;

    const dataColor = this._barColor(dataPct, periodPct);
    const periodColor = 'var(--primary-color)';

    this.style.cssText = 'display:block !important;width:100% !important;';
    this.innerHTML = `
      <ha-card style="cursor:pointer;">
        <style>
          ha-card {
            background: var(--card-background-color);
            border-radius: var(--ha-card-border-radius, 12px);
            overflow: hidden;
            padding: 10px 14px;
            display: flex;
            align-items: center;
            gap: 10px;
            width: 100%;
            box-sizing: border-box;
          }
          .logo { height: 28px; object-fit: contain; border-radius: 4px; flex-shrink: 0; }
          .info { flex: 1; min-width: 0; }
          .row { display: flex; justify-content: space-between; align-items: baseline; }
          .label { font-size: 0.68em; color: var(--secondary-text-color); }
          .val { font-size: 0.78em; font-weight: 700; }
        </style>
        <img class="logo" src="/yoin/icon.png" alt="Yoin" />
        <div class="info">
          ${isUnlimited ? `<div style="font-size:1em;font-weight:700;color:var(--primary-color);">&#x221e; ${t('unlimited')}</div>` : `
          <div class="row">
            <span class="label">${t('data')}</span>
            <span class="val" style="color:${dataColor};">${remainingGB} GB &bull; ${dataPct.toFixed(1)}%</span>
          </div>
          ${this._bar(dataPct, dataColor)}
          `}
          <div class="row" style="margin-top:4px;">
            <span class="label">${t('remaining_days')}</span>
            <span class="val" style="color:${periodColor};">${remainingDays}d &bull; ${periodPct.toFixed(1)}%</span>
          </div>
          ${this._bar(periodPct, periodColor)}
        </div>
      </ha-card>`;

    this.querySelector('ha-card').addEventListener('click', () => {
      if (this._config.navigate_to) this._navigate(this._config.navigate_to);
      else this._moreInfo(this._eid('data'));
    });
  }

  getCardSize() { return 1; }
  static getConfigElement() { return document.createElement('yoin-chip-card-editor'); }
  static getStubConfig(hass) {
    const msisdn = Object.keys(hass.states)
      .filter(e => e.match(/^sensor\.yoin_\d+_data$/))
      .map(e => e.replace(/^sensor\.yoin_(\d+)_data$/, '$1'))[0] || '';
    return { msisdn };
  }
}

customElements.define('yoin-chip-card', YoinChipCard);

class YoinChipCardEditor extends HTMLElement {
  set hass(hass) { this._hass = hass; this._tryRender(); }
  setConfig(config) { this._config = { ...config }; this._tryRender(); }
  _tryRender() { if (!this._hass || !this._config) return; if (!this._rendered) this._render(); }
  _fire(config) { this.dispatchEvent(new CustomEvent('config-changed', { detail: { config }, bubbles: true, composed: true })); }
  _msisdns() {
    return Object.keys(this._hass.states)
      .filter(e => e.match(/^sensor\.yoin_\d+_data$/))
      .map(e => e.replace(/^sensor\.yoin_(\d+)_data$/, '$1'));
  }
  _render() {
    this._rendered = true;
    const t = k => _t(this._hass, k);
    this.innerHTML = `
      <style>
        .editor { padding: 16px; display: flex; flex-direction: column; gap: 12px; }
        label { font-size: 0.85em; color: var(--secondary-text-color); margin-bottom: 2px; display: block; }
        select, input { width: 100%; padding: 8px 10px; border-radius: 6px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); font-size: 0.95em; box-sizing: border-box; }
      </style>
      <div class="editor">
        <div><label>${t('msisdn_label')}</label>
          <select id="msisdn">${this._msisdns().map(m => `<option value="${m}" ${this._config.msisdn === m ? 'selected' : ''}>${m}</option>`).join('')}</select>
        </div>
        <div><label>${t('navigate_label')}</label>
          <ha-navigation-picker id="navigate_to"></ha-navigation-picker>
        </div>
      </div>`;
    this.querySelector('#msisdn').addEventListener('change', e => { this._config = { ...this._config, msisdn: e.target.value }; this._fire(this._config); });
    const navPicker = this.querySelector('#navigate_to');
    navPicker.value = this._config.navigate_to || '';
    navPicker.addEventListener('value-changed', e => { this._config = { ...this._config, navigate_to: e.detail.value }; this._fire(this._config); });
  }
}

customElements.define('yoin-chip-card-editor', YoinChipCardEditor);

window.customCards = window.customCards || [];
if (!window.customCards.find(c => c.type === 'yoin-card')) {
  window.customCards.push({ type: 'yoin-card', name: 'Yoin Card', description: 'Toont het verbruik van een Yoin mobiele lijn.' });
}
if (!window.customCards.find(c => c.type === 'yoin-chip-card')) {
  window.customCards.push({ type: 'yoin-chip-card', name: 'Yoin Chip Card', description: 'Compacte Yoin data chip voor het startscherm.' });
}
