import { useState } from "react";
import { createDefaultMenu, newId, type MenuItem } from "../menu.ts";

type Props = {
  menu: MenuItem[];
  onSave: (menu: MenuItem[]) => void;
  onClose: () => void;
};

export function Settings({ menu, onSave, onClose }: Props) {
  const [draft, setDraft] = useState<MenuItem[]>(menu);

  const update = (id: string, patch: Partial<MenuItem>) =>
    setDraft((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)));

  const remove = (id: string) => setDraft((prev) => prev.filter((item) => item.id !== id));

  const move = (index: number, delta: -1 | 1) =>
    setDraft((prev) => {
      const target = index + delta;
      if (target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });

  const add = () => setDraft((prev) => [...prev, { id: newId(), name: "" }]);

  const restoreDefaults = () => setDraft(createDefaultMenu());

  const save = () =>
    onSave(
      draft.map((item) => ({ ...item, name: item.name.trim() })).filter((item) => item.name !== ""),
    );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
      className="fixed inset-0 z-20 flex items-end justify-center bg-amber-900/40 sm:items-center sm:p-4"
    >
      <div className="flex max-h-full w-full max-w-lg flex-col rounded-t-3xl bg-white shadow-2xl sm:max-h-[90vh] sm:rounded-3xl">
        <div className="flex items-center justify-between border-b border-amber-100 px-5 py-4">
          <h2 id="settings-title" className="text-xl font-bold text-amber-900">
            メニューの設定
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex size-10 items-center justify-center rounded-full text-2xl text-amber-900 hover:bg-amber-50"
            aria-label="閉じる"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          <p className="pb-3 text-sm text-amber-800">名前が空の行は保存時に取り除かれます。</p>
          <ul className="flex flex-col gap-2">
            {draft.map((item, index) => (
              <li key={item.id} className="flex items-center gap-2">
                <input
                  value={item.name}
                  onChange={(e) => update(item.id, { name: e.target.value })}
                  placeholder="メニュー名"
                  aria-label="メニュー名"
                  className="min-w-0 flex-1 rounded-xl border-2 border-amber-200 px-3 py-2 text-lg focus:border-amber-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => move(index, -1)}
                  disabled={index === 0}
                  className="size-9 shrink-0 rounded-lg bg-amber-100 text-amber-900 disabled:opacity-30"
                  aria-label="上へ"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => move(index, 1)}
                  disabled={index === draft.length - 1}
                  className="size-9 shrink-0 rounded-lg bg-amber-100 text-amber-900 disabled:opacity-30"
                  aria-label="下へ"
                >
                  ↓
                </button>
                <button
                  type="button"
                  onClick={() => remove(item.id)}
                  className="h-9 shrink-0 rounded-lg bg-rose-100 px-3 text-sm text-rose-700"
                  aria-label={`${item.name || "メニュー"}を削除`}
                >
                  削除
                </button>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2 pt-4">
            <button
              type="button"
              onClick={add}
              className="rounded-xl bg-amber-100 px-4 py-2 font-bold text-amber-900 active:scale-95"
            >
              ＋ 追加
            </button>
            <button
              type="button"
              onClick={restoreDefaults}
              className="rounded-xl bg-stone-100 px-4 py-2 text-stone-700 active:scale-95"
            >
              初期メニューに戻す
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 border-t border-amber-100 px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={onClose}
            className="rounded-2xl bg-stone-200 py-3 text-lg font-bold text-stone-700 active:scale-95"
          >
            キャンセル
          </button>
          <button
            type="button"
            onClick={save}
            className="rounded-2xl bg-amber-500 py-3 text-lg font-bold text-white shadow-md active:scale-95"
          >
            保存
          </button>
        </div>
      </div>
    </div>
  );
}
