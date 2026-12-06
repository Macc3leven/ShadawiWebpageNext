"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/Button/Button";
import shared from "@/sections/sections.module.css";
import { SPECIMEN_CLASSES } from "@/lib/specimenClasses";
import styles from "./Classes.module.css";

// The icons sit on a circle centred on the left edge of the screen, so only the
// right half is visible. The whole ring rotates one step at a time and the icon
// that lands at 3 o'clock is the active one. All the motion is a CSS transition
// on one angle (see Classes.module.css), so React only changes a number.

const COUNT = SPECIMEN_CLASSES.length;
const STEP = 360 / COUNT;
const AUTO_MS = 3200;

// Reversed so the class above the active one is the next in SPECIMEN_CLASSES
// and the ring rolls upward as it advances.
const ORDER = [...SPECIMEN_CLASSES].reverse();
const START = ORDER.indexOf("beast");

const label = (name) => name.charAt(0).toUpperCase() + name.slice(1);

export default function Classes() {
  // n only ever counts up (or down on a click), so the ring never spins back
  // the long way round. The active icon is n wrapped into 0..COUNT-1.
  const [n, setN] = useState(START);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const sectionRef = useRef(null);

  const active = ((n % COUNT) + COUNT) % COUNT;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener("change", syncMotion);

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 }
    );
    observer.observe(sectionRef.current);

    return () => {
      mq.removeEventListener("change", syncMotion);
      observer.disconnect();
    };
  }, []);

  // Advance on a timer while the section is on screen. The timer restarts
  // whenever n changes, so a click never gets an instant extra step.
  const playing = inView && !hovered && !reducedMotion;
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setN((value) => value + 1), AUTO_MS);
    return () => clearTimeout(timer);
  }, [playing, n]);

  // Rotate to icon i by the shortest way round
  const select = (i) => {
    let delta = (((i - active) % COUNT) + COUNT) % COUNT;
    if (delta > COUNT / 2) delta -= COUNT;
    setN((value) => value + delta);
  };

  return (
    <section
      id="classes"
      ref={sectionRef}
      className={styles.section}
      style={{ "--step": `${STEP}deg` }}
      // Only a mouse pauses it: a touch "hover" would never end on a phone
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <div
        className={styles.ring}
        style={{ "--classAngle": `${-n * STEP}deg` }}
        role="group"
        aria-label="Specimen classes"
      >
        <span className={styles.line} aria-hidden="true" />
        {ORDER.map((name, i) => (
          <button
            key={name}
            type="button"
            className={`${styles.item}${i === active ? ` ${styles.active}` : ""}`}
            style={{ "--i": i }}
            onClick={() => select(i)}
            aria-label={`${label(name)} class`}
            aria-pressed={i === active}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className={styles.icon}
              src={`/images/class-icons/${name}.webp`}
              alt=""
              width={520}
              height={500}
              decoding="async"
              draggable={false}
            />
          </button>
        ))}
      </div>

      <div className={styles.inner}>
        <div className={styles.content}>
          <p className={shared.eyebrow}>THE 8 CLASSES</p>

          <h2 className={`${shared.title} ${shared.titleLight} ${styles.title}`}>
            8 CLASSES.
            <br />
            <span className={shared.accent}>DISTINCT POWERS.</span>
          </h2>

          <p className={`${shared.subtitle} ${styles.subtitle}`}>
            Every Specimen belongs to one of eight classes, each with distinct
            characteristics and sources of power. From creatures made of living
            gas to beings of divine origin, discover what sets each class apart.
          </p>

          <div className={styles.actions}>
            <Button href="/shop/specimen-mint" variant="primary">
              Acquire a Specimen
            </Button>
            <Button href="/shop/specimen-mint#how-it-works" variant="link">
              How Minting Works
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
