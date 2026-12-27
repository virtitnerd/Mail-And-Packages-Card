/* eslint-disable @typescript-eslint/no-explicit-any */
import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { CSSResultGroup, TemplateResult, PropertyValues } from 'lit';
import { HomeAssistant, LovelaceCardEditor, getLovelace, fireEvent } from 'custom-card-helpers';

import './editor';
import './compact-card';
import type { MailAndPackagesCardConfig, CarrierEntityConfig, AmazonOrderDetail } from './types';
import { CARD_VERSION } from './const';
import { CARRIERS, CarrierDefinition, CarrierSensorType, getCarrierSensorImage } from './carriers';
import { localize } from './localize/localize';
import { mailboxBreakdown, iconUrl } from './helpers';

/* eslint no-console: 0 */
console.info(
  `%c  MAIL AND PACKAGES CARD \n%c  ${localize('common.version')} ${CARD_VERSION}    `,
  'color: orange; font-weight: bold; background: black',
  'color: white; font-weight: bold; background: dimgray',
);

(window as any).customCards = (window as any).customCards || [];
(window as any).customCards.push({
  type: 'mailandpackages-card',
  name: 'Mail and Packages Card',
  preview: true,
  description: 'A custom companion card for the Mail and Packages integration.',
});

@customElement('mailandpackages-card')
export class MailandpackagesCard extends LitElement {
  public static async getConfigElement(): Promise<LovelaceCardEditor> {
    return document.createElement('mailandpackages-card-editor') as LovelaceCardEditor;
  }

  public static getStubConfig(): object {
    return {
      name: 'Mail and Packages',
      carriers: {},
    };
  }

  @property({ attribute: false }) public hass!: HomeAssistant;
  @state() private config!: MailAndPackagesCardConfig;

  public setConfig(config: MailAndPackagesCardConfig): void {
    if (!config) {
      throw new Error(localize('common.invalid_configuration'));
    }
    if (config.test_gui) {
      getLovelace().setEditMode(true);
    }
    this.config = { name: 'Mail and Packages', ...config };
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    if (!this.config) return false;
    return changedProps.has('config') || changedProps.has('hass');
  }

  protected render(): TemplateResult | void {
    if (this.config.show_warning) {
      return this._showWarning(localize('common.show_warning'));
    }

    const mailUpdated = this.config.entity_mail_updated ? this.hass.states[this.config.entity_mail_updated] : undefined;

    const inTransit = this.config.entity_packages_in_transit
      ? this.hass.states[this.config.entity_packages_in_transit]
      : undefined;

    const delivering = this.config.entity_packages_delivering
      ? this.hass.states[this.config.entity_packages_delivering]
      : undefined;

    const delivered = this.config.entity_packages_delivered
      ? this.hass.states[this.config.entity_packages_delivered]
      : undefined;

    const ready = this.config.entity_packages_ready ? this.hass.states[this.config.entity_packages_ready] : undefined;

    const deliveryMsg = this.config.entity_delivery_message
      ? this.hass.states[this.config.entity_delivery_message]
      : undefined;

    const carriers = this.config.carriers || {};
    const uspsMailEntityId = carriers['usps']?.entity_mail;
    const uspsMail = uspsMailEntityId ? this.hass.states[uspsMailEntityId] : undefined;

    return html`
      <ha-card class="mail-and-packages" tabindex="0">
        ${this._renderHeader(mailUpdated)} ${this._renderSummary(inTransit, delivering, delivered, ready, uspsMail)}
        ${deliveryMsg ? html`<p class="delivery-message">${deliveryMsg.state}</p>` : ''}
        <div class="carriers">${CARRIERS.map((carrier) => this._renderCarrier(carrier, carriers[carrier.key]))}</div>
      </ha-card>
    `;
  }

  private _renderHeader(mailUpdated: any): TemplateResult {
    let lastCheck = '';
    if (mailUpdated?.state && mailUpdated.state !== 'unavailable' && mailUpdated.state !== 'unknown') {
      try {
        lastCheck = new Date(mailUpdated.state).toLocaleString();
      } catch {
        lastCheck = mailUpdated.state;
      }
    }

    return html`
      <div class="card-header-area">
        ${this.config.name ? html`<div class="card-title">${this.config.name}</div>` : ''}
        ${lastCheck ? html`<div class="last-updated">${localize('common.last_check')}: ${lastCheck}</div>` : ''}
      </div>
    `;
  }

  private _renderSummary(inTransit: any, delivering: any, delivered: any, ready: any, uspsMail?: any): TemplateResult {
    if (!inTransit && !delivering && !delivered && !ready && !uspsMail) return html``;
    return html`
      <div class="summary-row">
        ${
          uspsMail
            ? html`
                <div class="summary-badge" title="Mail">
                  <div class="badge-icon-wrap">
                    <img class="badge-img" src="${iconUrl('img/square_mail.png')}" alt="Mail" />
                    <span class="badge-count">${uspsMail.state}</span>
                  </div>
                  <span class="badge-label">Mail</span>
                </div>
              `
            : ''
        }
        ${
          inTransit
            ? html`
                <div class="summary-badge" title="${localize('common.in_transit')}${mailboxBreakdown(inTransit)}">
                  <div class="badge-icon-wrap">
                    <img
                      class="badge-img"
                      src="${iconUrl('img/square_in-transit.png')}"
                      alt="${localize('common.in_transit')}"
                    />
                    <span class="badge-count">${inTransit.state}</span>
                  </div>
                  <span class="badge-label">${localize('common.in_transit')}</span>
                </div>
              `
            : ''
        }
        ${
          delivering
            ? html`
                <div class="summary-badge" title="${localize('common.delivering')}${mailboxBreakdown(delivering)}">
                  <div class="badge-icon-wrap">
                    <img
                      class="badge-img"
                      src="${iconUrl('img/square_in-transit.png')}"
                      alt="${localize('common.delivering')}"
                    />
                    <span class="badge-count">${delivering.state}</span>
                  </div>
                  <span class="badge-label">${localize('common.delivering')}</span>
                </div>
              `
            : ''
        }
        ${
          delivered
            ? html`
                <div class="summary-badge" title="${localize('common.delivered')}${mailboxBreakdown(delivered)}">
                  <div class="badge-icon-wrap">
                    <img
                      class="badge-img"
                      src="${iconUrl('img/square_delivery.png')}"
                      alt="${localize('common.delivered')}"
                    />
                    <span class="badge-count">${delivered.state}</span>
                  </div>
                  <span class="badge-label">${localize('common.delivered')}</span>
                </div>
              `
            : ''
        }
        ${
          ready
            ? html`
                <div class="summary-badge" title="${localize('common.ready')}${mailboxBreakdown(ready)}">
                  <div class="badge-icon-wrap">
                    <img
                      class="badge-img"
                      src="${iconUrl('img/square_delivery.png')}"
                      alt="${localize('common.ready')}"
                    />
                    <span class="badge-count">${ready.state}</span>
                  </div>
                  <span class="badge-label">${localize('common.ready')}</span>
                </div>
              `
            : ''
        }
      </div>
    `;
  }

  private _renderCarrier(carrier: CarrierDefinition, carrierCfg: CarrierEntityConfig | undefined): TemplateResult {
    if (!carrierCfg) return html``;

    const configuredSensors = carrier.sensors.filter(
      (s) => carrierCfg[s.configKey] && !(carrier.key === 'usps' && s.key === 'mail'),
    );

    // Safe camera access — only when configured AND state exists with entity_picture
    const cameraState = carrierCfg.entity_camera ? this.hass.states[carrierCfg.entity_camera] : undefined;
    const cameraUrl = cameraState?.attributes?.entity_picture as string | undefined;

    // Honour "only show camera when a package was delivered today"
    const deliveredCount = carrierCfg.entity_delivered
      ? parseInt(this.hass.states[carrierCfg.entity_delivered]?.state ?? '0', 10)
      : 0;
    // is_generic=true means no real delivery photo (generic placeholder) — skip for non-USPS carriers
    const isGenericImage = carrier.key !== 'usps' && cameraState?.attributes?.is_generic === true;
    const showCamera = !!cameraUrl && !isGenericImage && (!carrierCfg.camera_only_when_delivered || deliveredCount > 0);

    if (configuredSensors.length === 0 && !showCamera) return html``;

    const headerLink = carrier.key === 'amazon' && carrierCfg.amazon_url ? carrierCfg.amazon_url : carrier.url;

    return html`
      <div class="carrier-section">
        <div class="carrier-header">
          ${
            headerLink
              ? html`<a class="carrier-name" href="${headerLink}" target="_blank" rel="noopener noreferrer"
                  >${carrier.name}</a
                >`
              : html`<span class="carrier-name">${carrier.name}</span>`
          }
        </div>
        ${
          showCamera
            ? html`
                <img
                  class="delivery-camera"
                  src="${cameraUrl!}&interval=30"
                  alt="${carrier.name} delivery camera"
                  @click=${() => this._showMoreInfo(carrierCfg.entity_camera!)}
                />
              `
            : ''
        }
        <div class="carrier-sensors">
          ${configuredSensors.map((sensor) => this._renderSensorBadge(carrier, sensor, carrierCfg))}
        </div>
        ${carrier.key === 'amazon' ? this._renderAmazonItems(carrierCfg) : ''}
      </div>
    `;
  }

  /** In-transit Amazon items from the Packages sensor's order_details attribute ({order: {name, image}}). */
  private _renderAmazonItems(carrierCfg: CarrierEntityConfig): TemplateResult {
    if (carrierCfg.hide_order_details || !carrierCfg.entity_packages) return html``;

    const details = this.hass.states[carrierCfg.entity_packages]?.attributes?.order_details;
    if (!details || typeof details !== 'object') return html``;

    const items = Object.entries(details as Record<string, AmazonOrderDetail>).filter(
      ([, d]) => d && (d.name || d.image),
    );
    if (items.length === 0) return html``;

    return html`
      <ul class="order-items">
        ${items.map(
          ([orderId, d]) => html`
            <li class="order-item" title="${orderId}">
              ${
                d.image
                  ? html`<img
                      class="order-thumb"
                      src="${d.image}"
                      alt=""
                      loading="lazy"
                      referrerpolicy="no-referrer"
                      @error=${(ev: Event) => ((ev.target as HTMLImageElement).style.display = 'none')}
                    />`
                  : ''
              }
              <span class="order-name">${d.name || orderId}</span>
            </li>
          `,
        )}
      </ul>
    `;
  }

  private _renderSensorBadge(
    carrier: CarrierDefinition,
    sensor: CarrierSensorType,
    carrierCfg: CarrierEntityConfig,
  ): TemplateResult {
    const entityId = carrierCfg[sensor.configKey] as string | undefined;
    if (!entityId) return html``;

    const entityState = this.hass.states[entityId];
    if (!entityState) return html``;

    const imgPath = getCarrierSensorImage(carrier, sensor.key);
    const imgSrc = iconUrl(imgPath);

    return html`
      <div class="sensor-badge" title="${sensor.label}: ${entityState.state}${mailboxBreakdown(entityState)}">
        <div class="badge-icon-wrap">
          <img class="badge-img" src="${imgSrc}" alt="${carrier.name} ${sensor.label}" />
          <span class="badge-count">${entityState.state}</span>
        </div>
        <span class="badge-label">${sensor.label}</span>
      </div>
    `;
  }

  private _showMoreInfo(entityId: string): void {
    fireEvent(this, 'hass-more-info', { entityId });
  }

  private _showWarning(warning: string): TemplateResult {
    return html`<hui-warning>${warning}</hui-warning>`;
  }

  static get styles(): CSSResultGroup {
    return css`
      .mail-and-packages {
        padding: 0;
      }

      /* ── Header ── */
      .card-header-area {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        padding: 12px 16px 8px;
        border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      .card-title {
        font-size: 1.4rem;
        font-weight: 500;
        color: var(--primary-text-color);
      }

      .last-updated {
        font-size: 0.8rem;
        color: var(--secondary-text-color);
      }

      /* ── Summary row ── */
      .summary-row {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 24px;
        padding: 12px 16px 4px;
      }

      /* ── Delivery message ── */
      .delivery-message {
        margin: 0;
        padding: 6px 16px 10px;
        font-size: 0.875rem;
        color: var(--secondary-text-color);
      }

      /* ── Carriers container ── */
      .carriers {
        padding: 0 0 8px;
      }

      /* ── Carrier section ── */
      .carrier-section {
        padding: 10px 16px 4px;
        border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      .carrier-header {
        margin-bottom: 8px;
      }

      .carrier-name {
        font-size: 0.78rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--secondary-text-color);
        text-decoration: none;
      }

      a.carrier-name:hover {
        color: var(--primary-color);
      }

      /* ── Camera ── */
      .delivery-camera {
        width: 100%;
        height: auto;
        border-radius: 4px;
        margin-bottom: 8px;
        cursor: pointer;
        display: block;
      }

      /* ── Amazon in-transit items ── */
      .order-items {
        list-style: none;
        margin: 0;
        padding: 0 0 8px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .order-item {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }

      .order-thumb {
        flex-shrink: 0;
        width: 2.5rem;
        height: 2.5rem;
        object-fit: contain;
        border-radius: 4px;
        background: #fff;
      }

      .order-name {
        font-size: 0.85rem;
        color: var(--primary-text-color);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        min-width: 0;
      }

      /* ── Sensor badges row ── */
      .carrier-sensors {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-evenly;
        gap: 12px;
        padding: 4px 0 8px;
      }

      /* ── Individual badge ── */
      .sensor-badge,
      .summary-badge {
        display: flex;
        flex-direction: column;
        align-items: center;
        cursor: default;
      }

      .badge-icon-wrap {
        position: relative;
        width: 2.5rem;
        height: 2.5rem;
      }

      .badge-img {
        width: 2.5rem;
        height: 2.5rem;
        border-radius: 50%;
        object-fit: cover;
        display: block;
      }

      .badge-count {
        position: absolute;
        bottom: -4px;
        right: -6px;
        background-color: var(--card-background-color, var(--secondary-background-color));
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
        border-radius: 10px;
        font-size: 0.65rem;
        font-weight: 600;
        min-width: 1.15rem;
        height: 1.15rem;
        line-height: 1.15rem;
        text-align: center;
        padding: 0 3px;
        color: var(--primary-text-color);
        box-sizing: border-box;
      }

      .badge-label {
        font-size: 0.85rem;
        color: var(--secondary-text-color);
        margin-top: 6px;
        text-align: center;
        max-width: 4.5rem;
        white-space: normal;
        word-break: break-word;
        line-height: 1.2;
      }

      /* ── Footer version ── */
      .footer {
        padding: 4px 16px 8px;
        text-align: right;
        font-size: 0.65rem;
        color: var(--disabled-text-color, var(--secondary-text-color));
      }
    `;
  }
}
