import "./eases.js";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { prefersReducedMotion } from "./motion.js";
import styles from "./style.module.css";

gsap.registerPlugin(ScrollTrigger);

/* satır-satır reveal: metin satırlara bölünür, her satır kendi maskesinden
   yükselir. kelime-kelime AnimatedSplit'ten daha sakin ve editoryal — çok
   satırlı gövde paragrafları ve lead'ler için. api AnimatedSplit ile aynı. */
export default function LineReveal({
  text,
  children,
  className = "",
  tagName = "p",
  stagger = 0.12,
  duration = 1,
  start = "top 85%",
  ease = "reveal",
  playing,
  ...rest
}) {
  const elRef = useRef(null);
  const revealRef = useRef(null);
  const content = text != null ? text : children;
  const accessibleText = typeof content === "string" ? content : undefined;

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    if (prefersReducedMotion()) return;

    const split = new SplitType(el, { types: "lines", tagName: "span" });
    const lines = split.lines || [];
    if (!lines.length) return;

    // her satırı maskeye çevir: içeriğini bir inner'a sar, satırı overflow:hidden yap
    const inners = lines.map((line) => {
      const inner = document.createElement("span");
      inner.className = styles.lineInner;
      while (line.firstChild) inner.appendChild(line.firstChild);
      line.appendChild(inner);
      line.classList.add(styles.lineMask);
      return inner;
    });

    gsap.set(inners, { yPercent: 110 });
    const reveal = gsap.fromTo(
      inners,
      { yPercent: 110 },
      { yPercent: 0, duration, ease, stagger, paused: true },
    );
    revealRef.current = reveal;

    let played = false;
    const play = () => {
      if (played) return;
      played = true;
      reveal.play();
    };

    // trigger ya da güvenlik ağı oynatır: en dipteki erişilemez bölümlerde de
    // metin sonsuza dek gizli kalmaz (AnimatedSplit ile aynı sağlamlık).
    // playing verilirse ebeveyn oynatır (AnimatedSplit ile aynı neden)
    const st =
      playing === undefined
        ? ScrollTrigger.create({
            trigger: el,
            start,
            once: true,
            onEnter: play,
            onRefresh: (self) => {
              if (self.start > ScrollTrigger.maxScroll(window)) play();
            },
          })
        : null;

    return () => {
      try {
        st?.kill();
        reveal.kill();
        // react yeni metni çoktan yazdıysa revert eskisini geri getirir: yenisi korunur
        const text = el.contains(lines[0]) ? null : el.textContent;
        split.revert();
        if (text !== null) el.textContent = text;
      } catch (e) {
        // noop
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accessibleText, stagger, duration, start, ease]);

  useEffect(() => {
    if (playing === undefined) return;
    if (playing) revealRef.current?.restart();
    else revealRef.current?.pause(0);
  }, [playing]);

  return React.createElement(
    tagName,
    {
      ref: elRef,
      className: `${styles.text} ${className}`.trim(),
      "aria-label": rest["aria-label"] ?? accessibleText,
      ...rest,
    },
    content,
  );
}
