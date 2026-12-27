# Mail-And-Packages-Card

[![GitHub Release](https://img.shields.io/github/v/release/virtitnerd/Mail-And-Packages-Card?style=flat-square)](https://github.com/virtitnerd/Mail-And-Packages-Card/releases)
[![Downloads](https://img.shields.io/github/downloads/virtitnerd/Mail-And-Packages-Card/total?style=flat-square)](https://github.com/virtitnerd/Mail-And-Packages-Card/releases)
[![License](https://img.shields.io/github/license/virtitnerd/Mail-And-Packages-Card?style=flat-square)](LICENSE)
[![Last Commit](https://img.shields.io/github/last-commit/virtitnerd/Mail-And-Packages-Card?style=flat-square)](https://github.com/virtitnerd/Mail-And-Packages-Card/commits/master)

A custom Lovelace card for the [Mail and Packages integration](https://github.com/moralmunky/Home-Assistant-Mail-And-Packages) for Home Assistant.

> **Project history:** this began as [moralmunky/Home-Assistant-Mail-And-Packages-Custom-Card](https://github.com/moralmunky/Home-Assistant-Mail-And-Packages-Custom-Card), which has had no commits since 2021. It has since been rewritten (Lit 3, a per-carrier registry, a visual editor, a compact card) and is maintained here as an independent repository. The full original commit history is preserved. Issues and pull requests belong here.

Displays carrier package counts, delivery status badges, camera feeds, and summary totals — all configurable through the visual editor or YAML.

<table>
  <tr>
    <th>Full Card</th>
    <th>Compact Card</th>
  </tr>
  <tr>
    <td><img src="img/card-image-full.png" width="380" alt="Full card preview" /></td>
    <td><img src="img/card-image-compact.png" width="380" alt="Compact card preview" /></td>
  </tr>
</table>

## Credits

- [@moralmunky](https://github.com/moralmunky) — Original author
- [@firstof9](https://github.com/firstof9) — Major contributions and long-term maintenance
- [@virtitnerd](https://github.com/virtitnerd) — Full rewrite: Lit 3.x, 56-carrier registry, per-carrier sensor types, modern visual editor, camera conditional display

<!-- ha-marketplace:exclude-start -->

## Installation

Requires **Home Assistant 2025.5.0 or later** (the same minimum as the integration) and the [Mail and Packages integration](https://github.com/moralmunky/Home-Assistant-Mail-And-Packages) **0.5.1 or later**. Some carriers and sensors need a newer integration release; see [Supported Carriers](#supported-carriers).

[![Open your Home Assistant instance and show this repository in the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=virtitnerd&repository=Mail-And-Packages-Card&category=plugin) Add the repository to the Marketplace, install **Mail and Packages Custom Card**, then refresh your browser.

Without the button: open **Settings > Marketplace**, choose **Add from link**, enter `https://github.com/virtitnerd/Mail-And-Packages-Card` and install it.

To install manually instead, download `Home-Assistant-Mail-And-Packages-Custom-Card.js` from the [latest release](https://github.com/virtitnerd/Mail-And-Packages-Card/releases) into your `config/www/` folder (the icons are bundled into this one file), then add it under **Settings > Dashboards > Resources** as `/local/Home-Assistant-Mail-And-Packages-Custom-Card.js`, type **JavaScript Module**.

<!-- ha-marketplace:exclude-end -->

## Cards

This bundle includes two cards in a single JS file:

| Card type | Use case |
|-----------|----------|
| `custom:mailandpackages-card` | Full card — per-carrier sensor badges, cameras, detailed delivery/exception counts |
| `custom:mailandpackages-compact-card` | Minimalist — inline `[icon] Carrier: count` row, aggregate totals, USPS camera |

Both cards use the **same YAML config schema** — configure once and add either card type (or both).

## Adding the Card

Open a dashboard in edit mode, click **Add Card**, and search for **Mail and Packages**. The visual editor will open.

Alternatively, add it in YAML directly.

## Compact Card

The compact card renders the same config data in the style of the original card — a tight `[icon] Label: count` layout that fits in small dashboard panels.

It shows:
- Aggregate **Deliveries** and **In Transit** counts
- Optional delivery message text
- Per-carrier row: **Mail count** (USPS mail pieces) and **package count** per carrier, inline
- USPS Informed Delivery camera image (from `carriers.usps.entity_camera`)
- Version / last-checked footer

Use `type: custom:mailandpackages-compact-card` — everything else is the same YAML config below.

## YAML Configuration

```yaml
type: custom:mailandpackages-card
name: Mail and Packages          # optional card title

# ── Summary sensors (optional) ───────────────────────────────────────────────
entity_mail_updated:          sensor.mail_updated
entity_packages_in_transit:   sensor.mail_packages_in_transit
entity_packages_delivered:    sensor.mail_packages_delivered
entity_packages_ready:        sensor.mail_packages_ready
entity_delivery_message:      sensor.mail_deliveries_message   # optional text sensor

# ── Per-carrier configuration ─────────────────────────────────────────────────
# Only carriers with at least one entity configured will render.
# All fields within each carrier are optional.
carriers:
  usps:
    entity_mail:       sensor.mail_usps_mail
    entity_packages:   sensor.mail_usps_packages
    entity_delivering: sensor.mail_usps_delivering
    entity_delivered:  sensor.mail_usps_delivered
    entity_exception:  sensor.mail_usps_exception
    entity_camera:     camera.mail_usps_camera

  ups:
    entity_packages:   sensor.mail_ups_packages
    entity_delivering: sensor.mail_ups_delivering
    entity_delivered:  sensor.mail_ups_delivered
    entity_exception:  sensor.mail_ups_exception
    entity_camera:     camera.mail_ups_camera
    camera_only_when_delivered: true   # hide camera until delivered count > 0

  fedex:
    entity_packages:   sensor.mail_fedex_packages
    entity_delivering: sensor.mail_fedex_delivering
    entity_delivered:  sensor.mail_fedex_delivered
    entity_camera:     camera.mail_fedex_camera

  amazon:
    entity_packages:   sensor.mail_amazon_packages
    entity_delivered:  sensor.mail_amazon_packages_delivered
    entity_delivering: sensor.mail_amazon_packages_delivering
    entity_exception:  sensor.mail_amazon_exception
    entity_attempted:  sensor.mail_amazon_attempted
    entity_hub:        sensor.mail_amazon_hub_packages
    entity_otp:        sensor.mail_amazon_otp
    entity_camera:     camera.mail_amazon_delivery_camera
    amazon_url:        https://www.amazon.com/your-orders   # optional link
    camera_only_when_delivered: true

  dhl:
    entity_packages:   sensor.mail_dhl_packages
    entity_delivering: sensor.mail_dhl_delivering
    entity_delivered:  sensor.mail_dhl_delivered

  # Add any other carrier the same way — see the carrier table below
```

### Top-level Options

| Key | Type | Description |
|-----|------|-------------|
| `name` | string | Card title shown in the header |
| `entity_mail_updated` | entity ID | Sensor whose state is the last-check timestamp |
| `entity_packages_in_transit` | entity ID | Aggregate in-transit count sensor |
| `entity_packages_delivering` | entity ID | Aggregate out-for-delivery count sensor |
| `entity_packages_delivered` | entity ID | Aggregate delivered count sensor |
| `entity_packages_ready` | entity ID | Aggregate ready-for-pickup count sensor |
| `entity_delivery_message` | entity ID | Any text sensor displayed as a delivery summary |

### Per-Carrier Options

All fields are optional. Omit any sensor you don't want displayed.

| Key | Type | Description |
|-----|------|-------------|
| `entity_mail` | entity ID | Mail piece count (USPS / Canada Post only) |
| `entity_packages` | entity ID | Packages count |
| `entity_delivering` | entity ID | Out-for-delivery count |
| `entity_delivered` | entity ID | Delivered count |
| `entity_exception` | entity ID | Exception/problem count |
| `entity_attempted` | entity ID | Attempted delivery count (Amazon only) |
| `entity_ready` | entity ID | Ready-for-pickup count (InPost.pl only) |
| `entity_pickup` | entity ID | Scheduled pickup count (USPS only) |
| `entity_hub` | entity ID | Hub Locker count (Amazon only) |
| `entity_otp` | entity ID | OTP code sensor (Amazon only) |
| `entity_camera` | entity ID | Delivery photo camera entity |
| `camera_only_when_delivered` | boolean | Show camera only when `entity_delivered` > 0 |
| `amazon_url` | string | Custom URL for the Amazon header link |
| `hide_order_details` | boolean | Hide the Amazon in-transit item list (Amazon only) |

## Supported Carriers

| Carrier | Key | Icon |
|---------|-----|------|
| USPS | `usps` | ✓ |
| UPS | `ups` | ✓ |
| FedEx | `fedex` | ✓ |
| Amazon | `amazon` | ✓ |
| Canada Post | `capost` | ✓ |
| DHL | `dhl` | ✓ |
| Hermes | `hermes` | ✓ |
| Royal Mail | `royal` | ✓ |
| Australia Post | `auspost` | ✓ |
| GLS | `gls` | ✓ |
| InPost.pl | `inpost_pl` | ✓ |
| DPD | `dpd` | ✓ |
| DPD Poland | `dpd_com_pl` | ✓ (shared DPD icon) |
| DPD Netherlands | `dpd_nl` | ✓ (shared DPD icon) |
| DPD UK | `dpd_uk` | ✓ (shared DPD icon) |
| Evri | `evri` | ✓ |
| DHL Parcel NL | `dhl_parcel_nl` | ✓ |
| PostNL | `post_nl` | ✓ |
| Deutsche Post | `post_de` | ✓ |
| Post Austria | `post_at` | ✓ |
| Poczta Polska | `poczta_polska` | ✓ |
| bpost | `bpost` | ✓ |
| Mondial Relay | `mondial_relay` | ✓ |
| PostNord | `postnord` | ✓ |
| Bring | `bring` | ✓ |
| DAO | `dao` | ✓ |
| Budbee | `budbee` | ✓ |
| Airmee | `airmee` | ✓ |
| Burd | `burd` | ✓ |
| DB Schenker | `db_schenker` | ✓ |
| Vinted Go | `vinted_go` | ✓ |
| bol.com | `bolcom` | ✓ |
| Walmart | `walmart` | ✓ |
| Home Depot | `home_depot` | ✓ |
| Purolator | `purolator` | ✓ |
| Intelcom | `intelcom` | ✓ |
| AliExpress | `aliexpress` | ✓ |
| Etsy | `etsy` | ✓ |
| Shopify | `shopify` | ✓ |
| ButcherBox | `butcherbox` | ✓ |
| BuildingLink | `buildinglink` | ✓ |
| Rewe Lieferservice | `rewe_lieferservice` | ✓ |
| Bonshaw | `bonshaw_distribution_network` | fallback |
| FedEx Mexico | `fedex_mx` | ✓ (shared FedEx icon) |
| Temu | `temu` | ✓ |
| eBay | `ebay` | ✓ |
| PledgeBox | `pledgebox` | ✓ |
| 4PX | `fourpx` | ✓ |
| Allegro One | `allegro_one` | ✓ |
| ORLEN Paczka | `orlen_paczka` | ✓ |
| Walmart Mexico | `walmart_mx` | ✓ (shared Walmart icon) |
| Mercado Libre | `mercadolibre` | ✓ |
| Bambu Lab | `bambulab` | ✓ |
| Tractor Supply | `tractor_supply` | ✓ |
| Cost Plus Drugs | `costplusdrugs` | ✓ |
| Chewy | `chewy` | ✓ |

Carriers marked "fallback" display a generic delivery icon. See [CONTRIBUTING.md](CONTRIBUTING.md) for how to contribute a branded icon.

FedEx Mexico, Walmart Mexico, Mercado Libre, Bambu Lab, Tractor Supply, Cost Plus Drugs, Chewy, eBay **Delivered** and the pickup-ready sensors are new in the integration's 0.6.13 releases (betas at the time of writing).

Carrier logos are trademarks of their respective owners and are used here only to identify each carrier.

## Amazon Items and the All Mailboxes Summary

- **Amazon items** — when the Amazon Packages sensor carries the `order_details` attribute (integration versions that expose per-order item names and product images), the Amazon section lists each in-transit item with its thumbnail. Set `hide_order_details: true` on the `amazon` carrier to turn this off.
- **All mailboxes summary** — with two or more mailboxes the integration can create combined sensors that count each package once. Point the card's summary and carrier entities at those sensors as usual; hovering a badge lists the per-mailbox counts.

## Delivery Message Sensor

The delivery message sensor is **not** created by the integration — it must be a [template sensor](https://www.home-assistant.io/integrations/template/) you create yourself. See the [Mail Summary Message wiki](https://github.com/moralmunky/Home-Assistant-Mail-And-Packages/wiki/Mail-Summary-Message) for examples.

## Development

```bash
npm install       # install dependencies
npm run build     # lint + build to dist/
npm start         # watch mode with dev server (port 5000)
```

Stack: Lit 3.x · TypeScript 6.x · Rollup 5.x
