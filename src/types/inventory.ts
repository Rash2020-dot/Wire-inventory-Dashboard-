export type StockKey =
  | 'lightWire'
  | 'hardWire'
  | 'rjLight'
  | 'rjHard'
  | 'pwdWht'
  | 'pwdPnk'
  | 'owhLight'
  | 'owhHard'
  | 'sbWire'
  | 'headCap'
  | 'sampleLight'
  | 'sampleHard';

export interface InventoryCardConfig {
  key: StockKey;
  sheetCode: string;
  categoryLabel: string;
  title: string;
  barColorClass: string;
  valueColorClass: string;
}

export type StockData = Record<StockKey, number>;

export const GOOGLE_SHEET_ID = '1UwlhFGHN37cpBiQp2SqDfHp4whsS7zGODWHMUYyYjF8';
export const GOOGLE_SHEET_NAME = 'Dashboard';
export const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdwvaGRAmM3tBfD7OFsku97WaDm-y1poWVH_sa_moAbhqOCsQ/viewform?usp=publish-editor';
export const GOOGLE_SHEET_URL =
  'https://docs.google.com/spreadsheets/d/1UwlhFGHN37cpBiQp2SqDfHp4whsS7zGODWHMUYyYjF8/edit?usp=sharing';

export const EMPTY_STOCK_DATA: StockData = {
  lightWire: 0,
  hardWire: 0,
  rjLight: 0,
  rjHard: 0,
  pwdWht: 0,
  pwdPnk: 0,
  owhLight: 0,
  owhHard: 0,
  sbWire: 0,
  headCap: 0,
  sampleLight: 0,
  sampleHard: 0,
};

export const INVENTORY_CARDS: InventoryCardConfig[] = [
  {
    key: 'lightWire',
    sheetCode: '720mm',
    categoryLabel: 'Light Wire(Kg)',
    title: 'Light Wire (720mm)',
    barColorClass: 'bg-blue-500',
    valueColorClass: 'text-blue-600',
  },
  {
    key: 'hardWire',
    sheetCode: '930mm',
    categoryLabel: 'Hard Wire(Kg)',
    title: 'Hard Wire (930mm)',
    barColorClass: 'bg-indigo-500',
    valueColorClass: 'text-indigo-600',
  },
  {
    key: 'rjLight',
    sheetCode: 'rj720mm',
    categoryLabel: 'Reject Wire(Kg)',
    title: 'Reject Light Wire',
    barColorClass: 'bg-red-400',
    valueColorClass: 'text-slate-700',
  },
  {
    key: 'rjHard',
    sheetCode: 'rj930mm',
    categoryLabel: 'Reject Wire(Kg)',
    title: 'Reject Hard Wire',
    barColorClass: 'bg-red-500',
    valueColorClass: 'text-slate-700',
  },
  {
    key: 'pwdWht',
    sheetCode: 'powder wht',
    categoryLabel: 'Powder(Kg)',
    title: 'White Powder',
    barColorClass: 'bg-slate-300',
    valueColorClass: 'text-slate-700',
  },
  {
    key: 'pwdPnk',
    sheetCode: 'powder pk',
    categoryLabel: 'Powder(Kg)',
    title: 'Pink Powder',
    barColorClass: 'bg-pink-400',
    valueColorClass: 'text-slate-700',
  },
  {
    key: 'owhLight',
    sheetCode: 'owh720mm',
    categoryLabel: 'Other Warehouse',
    title: 'Light Wire(Kg)',
    barColorClass: 'bg-cyan-500',
    valueColorClass: 'text-slate-700',
  },
  {
    key: 'owhHard',
    sheetCode: 'owh930mm',
    categoryLabel: 'Other Warehouse',
    title: 'Hard Wire(Kg)',
    barColorClass: 'bg-purple-500',
    valueColorClass: 'text-slate-700',
  },
  {
    key: 'sbWire',
    sheetCode: 'sbwire',
    categoryLabel: 'Special Wire',
    title: 'Spiral Bone Wire',
    barColorClass: 'bg-amber-500',
    valueColorClass: 'text-slate-700',
  },
  {
    key: 'headCap',
    sheetCode: 'head cap',
    categoryLabel: 'Accessories',
    title: 'Head Cap',
    barColorClass: 'bg-teal-500',
    valueColorClass: 'text-slate-700',
  },
  {
    key: 'sampleLight',
    sheetCode: 'sample light',
    categoryLabel: 'Samples',
    title: 'Sample Light Wire',
    barColorClass: 'bg-sky-400',
    valueColorClass: 'text-slate-700',
  },
  {
    key: 'sampleHard',
    sheetCode: 'sample hard',
    categoryLabel: 'Samples',
    title: 'Sample Hard Wire',
    barColorClass: 'bg-violet-400',
    valueColorClass: 'text-slate-700',
  },
];

export const SHEET_CODE_TO_KEY: Record<string, StockKey> = INVENTORY_CARDS.reduce(
  (acc, item) => {
    acc[item.sheetCode] = item.key;
    return acc;
  },
  {} as Record<string, StockKey>
);
