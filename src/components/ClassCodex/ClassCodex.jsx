"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import PortalCanvas from "@/components/PortalCanvas/PortalCanvas";
import { CLASS_CODEX } from "@/lib/classCodex";
import { CLASS_COLORS } from "@/lib/specimenClasses";
// Banner zone, breadcrumb and reading column are shared with the other Universe articles
import base from "@/components/UniverseArticle/UniverseArticle.module.css";
import styles from "./ClassCodex.module.css";

const TOTAL = CLASS_CODEX.length;
const emblem = (id) => `/images/class-icons/${id}.webp`;
const kindLabel = (kind) => (kind === "resistance" ? "Resistance" : "Effectiveness");

// Simple monochrome line-art ability symbols (placeholders until official icons exist)
const GLYPHS = {
  shield: <path d="M12 3l7 3v5.5c0 4.6-3 8-7 9.5-4-1.5-7-4.9-7-9.5V6z" />,
  shieldCracked: (
    <>
      <path d="M12 3l7 3v5.5c0 4.6-3 8-7 9.5-4-1.5-7-4.9-7-9.5V6z" />
      <path d="M12.5 3.6L10.6 9l3.2 2.4-2.6 3.7 1.1 5.4" />
    </>
  ),
  fist: (
    <path d="M6 11V9a1.6 1.6 0 013.2 0V8a1.6 1.6 0 013.2 0v.4a1.6 1.6 0 013.2 0V10a1.6 1.6 0 013.2 0v4.5A5.5 5.5 0 0113 20h-1.5A5.5 5.5 0 016 14.5z" />
  ),
  sparkle: <path d="M12 3l2.1 6.9L21 12l-6.9 2.1L12 21l-2.1-6.9L3 12l6.9-2.1z" />,
  comet: (
    <>
      <circle cx="16" cy="8" r="3.6" />
      <path d="M13.4 10.6L4 20M11 7L3.5 10M17 13l-3.5 7.5" />
    </>
  ),
  arrowUp: <path d="M12 20V5M6 11l6-6 6 6" />,
  leaf: <path d="M5 19C5 10 10 5 20 5c0 10-5 15-14 15M5 19l8-8" />,
};

function Glyph({ name }) {
  return (
    <svg
      className={styles.glyph}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {GLYPHS[name]}
    </svg>
  );
}

function StatusBadge({ confirmed }) {
  return (
    <span className={`${styles.badge} ${confirmed ? styles.badgeOk : styles.badgeProposed}`}>
      {confirmed ? "Confirmed" : "Proposed — pending approval"}
    </span>
  );
}

export default function ClassCodex() {
  const [page, setPage] = useState(0);
  const mounted = useRef(false);

  const entry = CLASS_CODEX[page];
  const prev = CLASS_CODEX[page - 1];
  const next = CLASS_CODEX[page + 1];
  const { affinity } = entry;

  // Every page change starts at the top (not on first load, so the browser keeps its own restore)
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [page]);

  return (
    <div className={`${base.article} ${styles.codex}`} style={{ "--accent": CLASS_COLORS[entry.id] }}>
      <PortalCanvas />

      {/* ── Banner ── */}
      <div className={base.imageZone}>
        <nav className={base.breadcrumb}>
          <Link href="/universe" className={base.crumbLink}>Universe</Link>
          <span className={base.crumbSep}>›</span>
          <span className={base.crumbCurrent}>The Classes</span>
        </nav>

        {entry.banner ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img key={entry.id} src={entry.banner} alt={`${entry.title} class artwork`} className={`${base.heroImage} ${styles.fade}`} />
        ) : (
          // No approved artwork yet: a tinted backdrop with the class emblem
          <div key={entry.id} className={`${styles.fallback} ${styles.fade}`} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={emblem(entry.id)} alt="" className={styles.fallbackEmblem} />
          </div>
        )}

        <div className={base.imageGradient} aria-hidden="true" />
      </div>

      {/* ── Reading column ── */}
      <div className={`${base.contentZone} ${styles.zone}`}>
        <div className={base.inner}>
          <div key={entry.id} className={styles.fade}>
            <p className={styles.eyebrow}>Class {page + 1} of {TOTAL}</p>
            <h1 className={`${base.title} ${styles.title}`}>{entry.title}</h1>
            <div className={styles.rule} />

            <p className={base.para}>{entry.lore}</p>

            {/* Combat affinity */}
            <section className={styles.affinity} aria-label={`${entry.title} combat affinity`}>
              <div className={styles.affinityHead}>
                <span className={styles.affinityLabel}>Combat Affinity</span>
                <StatusBadge confirmed={affinity.confirmed} />
              </div>

              <div className={styles.affinityMain}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={emblem(entry.id)} alt="" className={styles.affinityEmblem} />

                <div className={styles.glyphs}>
                  {affinity.glyphs.map((g) => (
                    <Glyph key={g} name={g} />
                  ))}
                </div>

                <div className={styles.percent}>{affinity.percent}%</div>

                <dl className={styles.facts}>
                  <div>
                    <dt>Type</dt>
                    <dd>{kindLabel(affinity.kind)}</dd>
                  </div>
                  <div>
                    <dt>Ability</dt>
                    <dd>{affinity.ability}</dd>
                  </div>
                </dl>
              </div>

              <p className={styles.note}>{affinity.note}</p>
            </section>

            {/* All eight at a glance; the row you are on is highlighted */}
            <div className={styles.tableWrap}>
              <p className={styles.tableTitle}>All class affinities</p>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">Class</th>
                    <th scope="col">Affinity</th>
                    <th scope="col" className={styles.num}>Value</th>
                    <th scope="col" className={styles.statusCol}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {CLASS_CODEX.map((c, i) => (
                    <tr key={c.id} className={i === page ? styles.current : undefined} style={{ "--row": CLASS_COLORS[c.id] }}>
                      <td>
                        <button
                          type="button"
                          className={styles.rowBtn}
                          onClick={() => setPage(i)}
                          aria-current={i === page ? "true" : undefined}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={emblem(c.id)} alt="" className={styles.rowEmblem} />
                          {c.title}
                        </button>
                      </td>
                      <td>
                        {kindLabel(c.affinity.kind)} <span className={styles.dot}>·</span> {c.affinity.ability}
                      </td>
                      <td className={styles.num}>{c.affinity.percent}%</td>
                      <td className={styles.statusCol}>
                        <span
                          className={`${styles.statusDot} ${c.affinity.confirmed ? styles.dotOk : styles.dotProposed}`}
                          title={c.affinity.confirmed ? "Confirmed" : "Proposed — pending approval"}
                        />
                        {c.affinity.confirmed ? "Confirmed" : "Proposed"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ── Pagination ── */}
          <div className={`${base.pagination} ${styles.pager}`}>
            <button
              type="button"
              className={styles.pageBtn}
              onClick={() => setPage((p) => p - 1)}
              disabled={!prev}
              aria-label={prev ? `Previous: ${prev.title}` : "Previous page"}
            >
              <span aria-hidden="true">‹</span>
              {prev && <span className={styles.pageBtnLabel}>{prev.title}</span>}
            </button>

            <span className={base.pageInfo}>Page {page + 1} of {TOTAL}</span>

            <button
              type="button"
              className={styles.pageBtn}
              onClick={() => setPage((p) => p + 1)}
              disabled={!next}
              aria-label={next ? `Next: ${next.title}` : "Next page"}
            >
              {next && <span className={styles.pageBtnLabel}>{next.title}</span>}
              <span aria-hidden="true">›</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
