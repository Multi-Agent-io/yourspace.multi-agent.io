import type { ImageMetadata } from 'astro';

export type Brand = {
  name: string;
  /** имя файла логотипа в src/assets/img/brands/ БЕЗ расширения (svg/png/webp/jpg);
      нет файла — рендерится текстовый бейдж */
  file?: string;
};

const logos = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/img/brands/*.{svg,png,webp,jpg,jpeg}',
  { eager: true },
);

export function brandLogo(brand: Brand): ImageMetadata | undefined {
  if (!brand.file) return undefined;
  const entry = Object.entries(logos).find(([path]) => path.includes(`/${brand.file}.`));
  return entry?.[1].default;
}

export const brands: Brand[] = [
  { name: 'Home Assistant', file: 'home-assistant' },
  { name: 'Яндекс Алиса', file: 'Alisa_Yandex' },
  { name: 'Apple Home', file: 'apple-home' },
  { name: 'Aqara', file: 'aqara' },
  { name: 'Donel', file: 'donel' },
  { name: 'Arlight', file: 'arlight' },
  { name: 'Inttechno', file: 'inttechno' },
  { name: 'Shelly', file: 'shelly' },
  { name: 'Sonoff', file: 'sonoff' },
  { name: 'Wiren Board', file: 'wirenboard' },
  { name: 'Casambi' },
  { name: 'Philips Hue', file: 'philips-hue' },
  { name: 'SberDevices', file: 'sber' },
  { name: 'Xiaomi', file: 'xiaomi' },
  { name: 'Tuya', file: 'tuya' },
  { name: 'Moes', file: 'moes' },
  { name: 'Yeelight' },
  { name: 'TP-Link Omada', file: 'tp-link' },
  { name: 'Vakio', file: 'vakio' },
  { name: 'Haier', file: 'haier' },
  { name: 'LG', file: 'lg' },
  { name: 'Dreame', file: 'dreame' },
  { name: 'Roborock' },
  { name: 'iRobot', file: 'irobot-short' },
  { name: 'Mean Well', file: 'mean-well' },
  { name: 'Aledo', file: 'aledo' },
  { name: 'Kraab Systems', file: 'kraab' },
  { name: 'ZONT', file: 'zont' },
  { name: 'MyHeat', file: 'myheat' },
  { name: 'Hikvision', file: 'hikvision' },
  { name: 'Reolink' },
  { name: 'Ensystec' },
  { name: 'Sonos', file: 'sonos' },
  { name: 'Smart Life', file: 'smartlife' },
  { name: 'iNELS', file: 'inels' },
];
