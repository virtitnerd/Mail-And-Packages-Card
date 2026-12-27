import type { CarrierEntityConfig } from './types';

export interface CarrierSensorType {
  /** Identifier: 'mail' | 'packages' | 'delivering' | 'delivered' | 'exception' | 'attempted' | 'pickup' | 'ready' | 'hub' | 'otp' */
  key: string;
  /** Key in CarrierEntityConfig that holds this sensor's entity ID */
  configKey: keyof CarrierEntityConfig;
  /** Label shown below the badge */
  label: string;
}

export interface CarrierDefinition {
  /** Key used in the card config carriers object and in image filenames */
  key: string;
  /** Human-readable display name */
  name: string;
  /** Path relative to HACS files base: img/square_[key].png */
  image: string;
  /** Exception-specific image, falls back to image if undefined */
  exceptionImage?: string;
  /** Hub-specific image, falls back to image if undefined */
  hubImage?: string;
  /** Carrier website for linking the header name */
  url?: string;
  /** Which sensor types this carrier exposes (order determines badge order) */
  sensors: CarrierSensorType[];
  /** True if this carrier has a delivery photo camera entity */
  hasCamera?: boolean;
}

// ── Reusable sensor type definitions ──────────────────────────────────────────

const SENSOR_MAIL: CarrierSensorType = {
  key: 'mail',
  configKey: 'entity_mail',
  label: 'Mail',
};

const SENSOR_PACKAGES: CarrierSensorType = {
  key: 'packages',
  configKey: 'entity_packages',
  label: 'Packages',
};

const SENSOR_DELIVERING: CarrierSensorType = {
  key: 'delivering',
  configKey: 'entity_delivering',
  label: 'Out for Delivery',
};

const SENSOR_DELIVERED: CarrierSensorType = {
  key: 'delivered',
  configKey: 'entity_delivered',
  label: 'Delivered',
};

const SENSOR_EXCEPTION: CarrierSensorType = {
  key: 'exception',
  configKey: 'entity_exception',
  label: 'Exception',
};

const SENSOR_PICKUP: CarrierSensorType = {
  key: 'pickup',
  configKey: 'entity_pickup',
  label: 'Pickup',
};

const SENSOR_ATTEMPTED: CarrierSensorType = {
  key: 'attempted',
  configKey: 'entity_attempted',
  label: 'Attempted',
};

const SENSOR_READY: CarrierSensorType = {
  key: 'ready',
  configKey: 'entity_ready',
  label: 'Ready for Pickup',
};

const SENSOR_HUB: CarrierSensorType = {
  key: 'hub',
  configKey: 'entity_hub',
  label: 'Hub Locker',
};

const SENSOR_OTP: CarrierSensorType = {
  key: 'otp',
  configKey: 'entity_otp',
  label: 'OTP Code',
};

// ── Carrier registry (order determines display order in the card) ─────────────

export const CARRIERS: CarrierDefinition[] = [
  {
    key: 'usps',
    name: 'USPS',
    image: 'img/square_usps.png',
    exceptionImage: 'img/square_usps_exception.png',
    url: 'https://informeddelivery.usps.com/',
    sensors: [SENSOR_MAIL, SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED, SENSOR_EXCEPTION, SENSOR_PICKUP],
    hasCamera: true,
  },
  {
    key: 'ups',
    name: 'UPS',
    image: 'img/square_ups.png',
    exceptionImage: 'img/square_ups_exception.png',
    url: 'https://www.ups.com/us/en/track/ups-my-choice',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED, SENSOR_EXCEPTION],
    hasCamera: true,
  },
  {
    key: 'fedex',
    name: 'FedEx',
    image: 'img/square_fedex.png',
    url: 'https://www.fedex.com/en-us/tracking.html',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED, SENSOR_EXCEPTION],
    hasCamera: true,
  },
  {
    key: 'amazon',
    name: 'Amazon',
    image: 'img/square_amazon.png',
    exceptionImage: 'img/square_amazon_exception.png',
    hubImage: 'img/square_amazon-hub.png',
    sensors: [
      SENSOR_PACKAGES,
      SENSOR_DELIVERING,
      SENSOR_DELIVERED,
      SENSOR_EXCEPTION,
      SENSOR_ATTEMPTED,
      SENSOR_HUB,
      SENSOR_OTP,
    ],
    hasCamera: true,
  },
  {
    key: 'capost',
    name: 'Canada Post',
    image: 'img/square_canada-post.png',
    url: 'https://www.canadapost-postescanada.ca',
    sensors: [SENSOR_MAIL, SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'dhl',
    name: 'DHL',
    image: 'img/square_dhl.png',
    url: 'https://www.dhl.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'hermes',
    name: 'Hermes',
    image: 'img/square_hermes-packages.png',
    url: 'https://www.myhermes.co.uk',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'royal',
    name: 'Royal Mail',
    image: 'img/square_royal-mail.png',
    url: 'https://www.royalmail.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'auspost',
    name: 'Australia Post',
    image: 'img/square_australia-post.png',
    url: 'https://auspost.com.au',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'evri',
    name: 'Evri',
    image: 'img/square_evri.png',
    url: 'https://www.evri.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'gls',
    name: 'GLS',
    image: 'img/square_gls.png',
    url: 'https://gls-group.eu',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'dhl_parcel_nl',
    name: 'DHL Parcel NL',
    image: 'img/square_dhl_parcel_nl.png',
    url: 'https://www.dhlparcel.nl',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'inpost_pl',
    name: 'InPost.pl',
    image: 'img/square_inpost.png',
    url: 'https://inpost.pl',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED, SENSOR_READY],
  },
  {
    key: 'dpd_com_pl',
    name: 'DPD Poland',
    image: 'img/square_dpd.png',
    url: 'https://tracktrace.dpd.com.pl',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'dpd',
    name: 'DPD',
    image: 'img/square_dpd.png',
    url: 'https://www.dpd.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'dpd_nl',
    name: 'DPD Netherlands',
    image: 'img/square_dpd.png',
    url: 'https://www.dpd.nl',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'post_nl',
    name: 'PostNL',
    image: 'img/square_post_nl.png',
    url: 'https://www.postnl.nl',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED, SENSOR_EXCEPTION],
  },
  {
    key: 'post_de',
    name: 'Deutsche Post',
    image: 'img/square_post_de.png',
    url: 'https://www.deutschepost.de',
    sensors: [SENSOR_MAIL, SENSOR_PACKAGES, SENSOR_DELIVERING],
    hasCamera: true,
  },
  {
    key: 'post_at',
    name: 'Post Austria',
    image: 'img/square_post_at.png',
    url: 'https://www.post.at',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'bolcom',
    name: 'bol.com',
    image: 'img/square_bolcom.png',
    url: 'https://www.bol.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'walmart',
    name: 'Walmart',
    image: 'img/square_walmart.png',
    url: 'https://www.walmart.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED, SENSOR_EXCEPTION],
    hasCamera: true,
  },
  {
    key: 'purolator',
    name: 'Purolator',
    image: 'img/square_purolator.png',
    url: 'https://www.purolator.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'intelcom',
    name: 'Intelcom',
    image: 'img/square_intelcom.png',
    url: 'https://www.intelcom.ca',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'bonshaw_distribution_network',
    name: 'Bonshaw',
    image: 'img/square_delivery.png',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'poczta_polska',
    name: 'Poczta Polska',
    image: 'img/square_poczta-polska.png',
    url: 'http://emonitoring.poczta-polska.pl',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING],
  },
  {
    key: 'buildinglink',
    name: 'BuildingLink',
    image: 'img/square_buildinglink.png',
    sensors: [SENSOR_DELIVERED],
  },
  {
    key: 'rewe_lieferservice',
    name: 'Rewe Lieferservice',
    image: 'img/square_rewe_lieferservice.png',
    url: 'https://www.rewe.de/service/lieferservice',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'aliexpress',
    name: 'AliExpress',
    image: 'img/square_aliexpress.png',
    url: 'https://www.aliexpress.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'home_depot',
    name: 'Home Depot',
    image: 'img/square_home_depot.png',
    url: 'https://www.homedepot.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED, SENSOR_EXCEPTION],
    hasCamera: true,
  },
  {
    key: 'shopify',
    name: 'Shopify',
    image: 'img/square_shopify.png',
    url: 'https://shop.app',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'butcherbox',
    name: 'ButcherBox',
    image: 'img/square_butcherbox.png',
    url: 'https://www.butcherbox.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
    hasCamera: true,
  },
  {
    key: 'etsy',
    name: 'Etsy',
    image: 'img/square_etsy.png',
    url: 'https://www.etsy.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'dpd_uk',
    name: 'DPD UK',
    image: 'img/square_dpd.png',
    url: 'https://www.dpd.co.uk',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'dao',
    name: 'DAO',
    image: 'img/square_dao.png',
    url: 'https://www.dao.as',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'budbee',
    name: 'Budbee',
    image: 'img/square_budbee.png',
    url: 'https://www.budbee.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'airmee',
    name: 'Airmee',
    image: 'img/square_airmee.png',
    url: 'https://www.airmee.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'burd',
    name: 'Burd',
    image: 'img/square_burd.png',
    url: 'https://burd.dk',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'postnord',
    name: 'PostNord',
    image: 'img/square_postnord.png',
    url: 'https://www.postnord.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'bring',
    name: 'Bring',
    image: 'img/square_bring.png',
    url: 'https://www.bring.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'db_schenker',
    name: 'DB Schenker',
    image: 'img/square_db_schenker.png',
    url: 'https://www.dbschenker.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'vinted_go',
    name: 'Vinted Go',
    image: 'img/square_vinted_go.png',
    url: 'https://www.vinted.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'mondial_relay',
    name: 'Mondial Relay',
    image: 'img/square_mondial_relay.png',
    url: 'https://www.mondialrelay.fr',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'bpost',
    name: 'bpost',
    image: 'img/square_bpost.png',
    url: 'https://www.bpost.be',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'fedex_mx',
    name: 'FedEx Mexico',
    image: 'img/square_fedex.png',
    url: 'https://www.fedex.com/es-mx/tracking.html',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'temu',
    name: 'Temu',
    image: 'img/square_temu.png',
    url: 'https://www.temu.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'ebay',
    name: 'eBay',
    image: 'img/square_ebay.png',
    url: 'https://www.ebay.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'pledgebox',
    name: 'PledgeBox',
    image: 'img/square_pledgebox.png',
    url: 'https://www.pledgebox.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING],
  },
  {
    key: 'fourpx',
    name: '4PX',
    image: 'img/square_fourpx.png',
    url: 'https://www.4px.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING],
  },
  {
    key: 'allegro_one',
    name: 'Allegro One',
    image: 'img/square_allegro_one.png',
    url: 'https://allegro.pl',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'orlen_paczka',
    name: 'ORLEN Paczka',
    image: 'img/square_orlen_paczka.png',
    url: 'https://www.orlenpaczka.pl',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERED],
  },
  {
    key: 'walmart_mx',
    name: 'Walmart Mexico',
    image: 'img/square_walmart.png',
    url: 'https://www.walmart.com.mx',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'mercadolibre',
    name: 'Mercado Libre',
    image: 'img/square_mercadolibre.png',
    url: 'https://www.mercadolibre.com.mx',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'bambulab',
    name: 'Bambu Lab',
    image: 'img/square_bambulab.png',
    url: 'https://bambulab.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'tractor_supply',
    name: 'Tractor Supply',
    image: 'img/square_tractor_supply.png',
    url: 'https://www.tractorsupply.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'costplusdrugs',
    name: 'Cost Plus Drugs',
    image: 'img/square_costplusdrugs.png',
    url: 'https://www.costplusdrugs.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
  {
    key: 'chewy',
    name: 'Chewy',
    image: 'img/square_chewy.png',
    url: 'https://www.chewy.com',
    sensors: [SENSOR_PACKAGES, SENSOR_DELIVERING, SENSOR_DELIVERED],
  },
];

/**
 * Returns the image path for a given sensor type within a carrier,
 * applying exception/hub overrides where available.
 */
export function getCarrierSensorImage(carrier: CarrierDefinition, sensorKey: string): string {
  if (sensorKey === 'exception' && carrier.exceptionImage) {
    return carrier.exceptionImage;
  }
  if (sensorKey === 'hub' && carrier.hubImage) {
    return carrier.hubImage;
  }
  return carrier.image;
}
