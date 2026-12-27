import { useEffect, useRef } from "react";
import outlineSvg from "../assets/iowa-outline.svg?raw";

export function FinderAtmosphere() {
  const root = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches) {
      node.dataset.glow = "off";
      return;
    }

    node.dataset.glow = "idle";
    let x = window.innerWidth * 0.58;
    let y = Math.min(240, window.innerHeight * 0.32);
    let tx = x;
    let ty = y;
    let frame = 0;
    let running = true;

    const paint = () => {
      const outline = node.querySelector(".iowa-backdrop");
      const rect = outline?.getBoundingClientRect();
      node.style.setProperty("--glow-x", x.toFixed(1) + "px");
      node.style.setProperty("--glow-y", y.toFixed(1) + "px");
      if (rect) {
        node.style.setProperty("--glow-local-x", (x - rect.left).toFixed(1) + "px");
        node.style.setProperty("--glow-local-y", (y - rect.top).toFixed(1) + "px");
      }
    };

    const onMove = (event: PointerEvent) => {
      tx = event.clientX;
      ty = event.clientY;
      node.dataset.glow = "on";
    };
    const onLeave = () => {
      node.dataset.glow = "idle";
    };

    const tick = () => {
      if (!running) return;
      const ease = reduce.matches ? 1 : 0.16;
      x += (tx - x) * ease;
      y += (ty - y) * ease;
      paint();
      frame = window.requestAnimationFrame(tick);
    };

    paint();
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    frame = window.requestAnimationFrame(tick);

    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div ref={root} className="finder-atmosphere" data-glow="off" aria-hidden="true">
      <div className="iowa-backdrop">
        <div className="iowa-outline" dangerouslySetInnerHTML={{ __html: outlineSvg }} />
        <div className="iowa-outline iowa-outline-lit" dangerouslySetInnerHTML={{ __html: outlineSvg }} />
      </div>
      <div className="cursor-glow" />
    </div>
  );
}
