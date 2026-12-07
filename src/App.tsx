import { useEffect, useRef, useState } from "react";
import { Decided } from "./components/Decided.tsx";
import { MenuCard } from "./components/MenuCard.tsx";
import { Settings } from "./components/Settings.tsx";
import { loadMenu, saveMenu, type MenuItem } from "./menu.ts";
import { useFlip } from "./useFlip.ts";

const LEAVE_ANIMATION_MS = 250;

/** 消したカードの「残像」。並びからは即座に外し、元の位置で消えるアニメーションだけ再生する */
type Ghost = {
  key: number;
  item: MenuItem;
  left: number;
  top: number;
  width: number;
  height: number;
};

function App() {
  const [menu, setMenu] = useState<MenuItem[]>(loadMenu);
  // 消した順に id を積む。戻すときは末尾から取り出す
  const [removed, setRemoved] = useState<string[]>([]);
  const [ghosts, setGhosts] = useState<Ghost[]>([]);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const ghostKey = useRef(0);

  useEffect(() => {
    saveMenu(menu);
  }, [menu]);

  const remaining = menu.filter((item) => !removed.includes(item.id));
  const flipRef = useFlip(remaining.map((item) => item.id).join(","));
  const decided = menu.length > 1 && remaining.length === 1 ? remaining[0] : null;

  const handleTap = (item: MenuItem, el: HTMLElement | null) => {
    if (remaining.length <= 1) return;
    if (el) {
      const ghost: Ghost = {
        key: ghostKey.current++,
        item,
        left: el.offsetLeft,
        top: el.offsetTop,
        width: el.offsetWidth,
        height: el.offsetHeight,
      };
      setGhosts((prev) => [...prev, ghost]);
      setTimeout(
        () => setGhosts((prev) => prev.filter((g) => g.key !== ghost.key)),
        LEAVE_ANIMATION_MS,
      );
    }
    setRemoved((prev) => [...prev, item.id]);
  };

  const handleUndo = () => {
    setGhosts([]);
    setRemoved((prev) => prev.slice(0, -1));
  };

  const handleReset = () => {
    setGhosts([]);
    setRemoved([]);
  };

  const handleSaveSettings = (next: MenuItem[]) => {
    setMenu(next);
    handleReset();
    setSettingsOpen(false);
  };

  return (
    <div className="mx-auto flex h-full max-w-5xl flex-col px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]">
      <header className="flex items-center justify-between gap-2 pt-2 pb-4">
        <h1 className="text-2xl font-bold text-amber-900 sm:text-4xl">朝ごはん何にする？</h1>
        <button
          type="button"
          onClick={() => setSettingsOpen(true)}
          className="shrink-0 rounded-full bg-white px-4 py-2 text-base font-bold text-amber-900 shadow-md active:scale-95"
        >
          せってい
        </button>
      </header>

      <main className="flex-1 overflow-y-auto">
        {menu.length === 0 ? (
          <p className="pt-16 text-center text-xl text-amber-800">
            メニューが ないよ。せっていから ついかしてね。
          </p>
        ) : (
          <ul className="relative grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {remaining.map((item) => (
              <li key={item.id} ref={flipRef(item.id)}>
                <MenuCard
                  item={item}
                  onTap={(e) => handleTap(item, e.currentTarget.parentElement)}
                />
              </li>
            ))}
            {ghosts.map((ghost) => (
              <li
                key={`ghost-${ghost.key}`}
                aria-hidden="true"
                className="pointer-events-none absolute"
                style={{
                  left: ghost.left,
                  top: ghost.top,
                  width: ghost.width,
                  height: ghost.height,
                }}
              >
                <MenuCard item={ghost.item} leaving />
              </li>
            ))}
          </ul>
        )}
      </main>

      <footer className="grid grid-cols-2 gap-3 pt-4">
        <button
          type="button"
          onClick={handleUndo}
          disabled={removed.length === 0}
          className="rounded-2xl bg-sky-400 py-4 text-xl font-bold text-white shadow-md active:scale-95 disabled:opacity-40 disabled:active:scale-100"
        >
          もどす
        </button>
        <button
          type="button"
          onClick={handleReset}
          disabled={removed.length === 0}
          className="rounded-2xl bg-rose-400 py-4 text-xl font-bold text-white shadow-md active:scale-95 disabled:opacity-40 disabled:active:scale-100"
        >
          リセット
        </button>
      </footer>

      {decided && <Decided item={decided} onUndo={handleUndo} onReset={handleReset} />}

      {settingsOpen && (
        <Settings menu={menu} onSave={handleSaveSettings} onClose={() => setSettingsOpen(false)} />
      )}
    </div>
  );
}

export default App;
