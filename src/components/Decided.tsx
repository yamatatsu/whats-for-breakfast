import type { MenuItem } from "../menu.ts";

type Props = {
  item: MenuItem;
  onUndo: () => void;
  onReset: () => void;
};

export function Decided({ item, onUndo, onReset }: Props) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="decided-title"
      className="fixed inset-0 z-10 flex items-center justify-center bg-amber-900/40 p-4"
    >
      <div className="flex w-full max-w-md animate-pop-in flex-col items-center gap-4 rounded-[2.5rem] bg-white p-8 text-center shadow-2xl">
        <p className="text-2xl font-bold text-amber-700">きまり！</p>
        <p id="decided-title" className="text-xl text-amber-900">
          きょうの あさごはんは
        </p>
        <p className="animate-bounce-slow py-4 text-5xl font-bold text-amber-950">{item.name}</p>
        <p className="text-xl text-amber-900">しっかり たべようね！</p>
        <div className="grid w-full grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            onClick={onUndo}
            className="rounded-2xl bg-sky-400 py-3 text-lg font-bold text-white shadow-md active:scale-95"
          >
            もどす
          </button>
          <button
            type="button"
            onClick={onReset}
            className="rounded-2xl bg-rose-400 py-3 text-lg font-bold text-white shadow-md active:scale-95"
          >
            もういちど
          </button>
        </div>
      </div>
    </div>
  );
}
