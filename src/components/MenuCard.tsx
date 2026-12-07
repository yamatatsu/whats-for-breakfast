import type { MouseEvent } from "react";
import type { MenuItem } from "../menu.ts";

type Props = {
  item: MenuItem;
  /** true のときは消えるアニメーションを再生する（残像用） */
  leaving?: boolean;
  onTap?: (e: MouseEvent<HTMLButtonElement>) => void;
};

export function MenuCard({ item, leaving = false, onTap }: Props) {
  return (
    <button
      type="button"
      onClick={onTap}
      tabIndex={leaving ? -1 : undefined}
      className={`flex aspect-[4/3] w-full items-center justify-center rounded-3xl border-4 border-amber-200 bg-white p-2 shadow-md active:scale-95 ${
        leaving ? "animate-leave" : "animate-pop-in"
      }`}
    >
      <span className="text-center text-2xl font-bold break-keep text-amber-950 sm:text-3xl">
        {item.name}
      </span>
    </button>
  );
}
