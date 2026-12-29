"use client";
import { useEffect, useRef } from "react";
export function MobileMenu({ onPlanner }: { onPlanner: boolean }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const menu = ref.current;
    if (!menu) return;
    const close = (e: PointerEvent) => {
      if (e.target instanceof Node && !menu.contains(e.target))
        menu.open = false;
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menu.open) {
        menu.open = false;
        menu.querySelector("summary")?.focus();
      }
    };
    const mq = window.matchMedia("(min-width:821px)");
    const wide = () => {
      if (mq.matches) menu.open = false;
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape);
    mq.addEventListener("change", wide);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", escape);
      mq.removeEventListener("change", wide);
    };
  }, []);
  return (
    <details className="mobile-nav" ref={ref}>
      <summary>
        Menu
        <span className="bars" aria-hidden="true" />
      </summary>
      <nav
        aria-label="Mobile"
        onClick={() => {
          if (ref.current) ref.current.open = false;
        }}
      >
        <a href="/#work">Work</a>
        <a href="/#services">Services</a>
        <a href="/#studio">About</a>
        <a href="/#faq">FAQ</a>
        <a
          href={onPlanner ? "#main-content" : "/brief"}
          aria-current={onPlanner ? "page" : undefined}
        >
          Website planner
        </a>
        <a href="#contact">Get in touch</a>
      </nav>
    </details>
  );
}
