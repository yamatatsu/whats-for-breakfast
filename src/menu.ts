export type MenuItem = {
  id: string;
  name: string;
};

const STORAGE_KEY = "whats-for-breakfast:menu:v1";

export const newId = (): string => crypto.randomUUID();

const DEFAULT_MENU: ReadonlyArray<string> = [
  "お茶漬け",
  "惣菜パン",
  "ハムサンド",
  "卵焼き",
  "バナナ",
  "納豆",
  "ラーメン",
  "フレーク",
  "焼きおにぎり",
  "串餅",
  "チャーハン",
  "焼き飯",
];

export const createDefaultMenu = (): MenuItem[] =>
  DEFAULT_MENU.map((name) => ({ id: newId(), name }));

const isMenuItem = (value: unknown): value is MenuItem =>
  typeof value === "object" &&
  value !== null &&
  typeof (value as MenuItem).id === "string" &&
  typeof (value as MenuItem).name === "string";

export const loadMenu = (): MenuItem[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.every(isMenuItem)) {
        // 旧バージョンの余分なフィールド（emoji など）は捨てる
        return parsed.map(({ id, name }) => ({ id, name }));
      }
    }
  } catch {
    // 壊れたデータは無視して初期メニューに戻す
  }
  return createDefaultMenu();
};

export const saveMenu = (menu: MenuItem[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(menu));
  } catch {
    // 保存できない環境（プライベートモード等）では何もしない
  }
};
