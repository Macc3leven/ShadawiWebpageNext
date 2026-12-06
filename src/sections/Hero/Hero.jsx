import Button from "@/components/Button/Button";
import shared from "@/sections/sections.module.css";
import styles from "./Hero.module.css";

const STATS = [
  { value: "345", label: "Members" },
  { value: "998", label: "Existing Specimen" },
  { value: "∞", label: "Endless Possibilities", symbol: true },
];

export default function Hero() {
  return (
    <section className={shared.section}>
      <div className={shared.content}>
        <div className={shared.column}>
          <p className={shared.eyebrow}>A living sci-fi fantasy universe</p>

          <h1 className={`${shared.title} ${shared.titleLight}`}>
            COLLECT SPECIMENS
            <br />
            BUILD YOUR
            <br />
            <span className={shared.accent}>LEGACY</span>
          </h1>

          <p className={shared.subtitle}>
            Enter a universe of extraordinary creatures, unique abilities, and
            strategic battles. Explore Specimens in interactive 3D, build your
            collection, and prepare to compete in Shadawi Striker.
          </p>

          <div className={shared.actions}>
            <Button href="/specimen" variant="primary">
              Explore Specimens
            </Button>
            <Button href="/signup" variant="link">
              Create Free Mage
            </Button>
          </div>

          <div className={styles.stats}>
            {STATS.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <span
                  className={`${styles.value} ${stat.symbol ? styles.symbol : ""}`}
                >
                  {stat.value}
                </span>
                <span className={styles.label}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
