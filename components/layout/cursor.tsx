"use client";

import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "hover" | "view";

/**
 * Desktop-only trailing cursor. The native cursor is only hidden after this
 * component mounts on a fine pointer without reduced-motion, so touch devices
 * and keyboard users are never affected.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<CursorMode>("default");
  const modeRef = useRef<CursorMode>("default");

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let rafId = 0;

    const setVisible = (next: boolean) => {
      if (visible === next) return;
      visible = next;
      dot.dataset.visible = String(next);
      ring.dataset.visible = String(next);
    };

    const applyMode = (next: CursorMode) => {
      if (modeRef.current === next) return;
      modeRef.current = next;
      setMode(next);
    };

    const updateMode = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        applyMode("default");
        return;
      }
      const interactive = target.closest<HTMLElement>(
        "[data-cursor], a, button, [role='button'], summary",
      );
      if (!interactive) {
        applyMode("default");
        return;
      }
      applyMode(interactive.dataset.cursor === "view" ? "view" : "hover");
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      targetX = event.clientX;
      targetY = event.clientY;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      setVisible(true);
      updateMode(event.target);
    };

    const onPointerDown = () => {
      ring.dataset.down = "true";
    };
    const onPointerUp = () => {
      ring.dataset.down = "false";
    };
    const onMouseLeave = () => setVisible(false);
    const onWindowBlur = () => setVisible(false);

    const tick = () => {
      ringX += (targetX - ringX) * 0.2;
      ringY += (targetY - ringY) * 0.2;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("blur", onWindowBlur);
    root.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("blur", onWindowBlur);
      root.removeEventListener("mouseleave", onMouseLeave);
      root.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <>
      <div ref={dotRef} aria-hidden="true" data-mode={mode} className="cursor-dot">
        <div className="cursor-dot__inner" />
      </div>
      <div ref={ringRef} aria-hidden="true" className="cursor-ring">
        <div className="cursor-ring__inner" data-mode={mode}>
          <span className="cursor-ring__label">View</span>
        </div>
      </div>
    </>
  );
}
