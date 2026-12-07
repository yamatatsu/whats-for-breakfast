import { useLayoutEffect, useRef } from "react";

type Position = { left: number; top: number };

const DURATION_MS = 350;

/**
 * FLIP アニメーション: 並びが変わったとき、各要素を前の位置から新しい位置へ滑らかに動かす。
 * `register(key)` を ref に渡し、`deps` に並びを表す値を渡す。
 * 位置は offsetParent 基準（offsetLeft/Top）で測るので、スクロールの影響を受けない。
 */
export function useFlip(deps: unknown) {
  const elements = useRef(new Map<string, HTMLElement>());
  const positions = useRef(new Map<string, Position>());

  const register = (key: string) => (el: HTMLElement | null) => {
    if (el) elements.current.set(key, el);
    else elements.current.delete(key);
  };

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const next = new Map<string, Position>();

    for (const [key, el] of elements.current) {
      const pos = { left: el.offsetLeft, top: el.offsetTop };
      next.set(key, pos);

      const prev = positions.current.get(key);
      if (!prev || reduceMotion) continue;
      const dx = prev.left - pos.left;
      const dy = prev.top - pos.top;
      if (dx === 0 && dy === 0) continue;

      el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "translate(0, 0)" }], {
        duration: DURATION_MS,
        easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
      });
    }

    positions.current = next;
  }, [deps]);

  // 画面サイズが変わると並びも変わるので、記録している位置を取り直す（アニメーションはしない）
  useLayoutEffect(() => {
    const remeasure = () => {
      positions.current = new Map(
        [...elements.current].map(([key, el]) => [key, { left: el.offsetLeft, top: el.offsetTop }]),
      );
    };
    window.addEventListener("resize", remeasure);
    return () => window.removeEventListener("resize", remeasure);
  }, []);

  return register;
}
