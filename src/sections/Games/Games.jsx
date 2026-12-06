import Link from "next/link";
import SupportButton from "@/components/SupportButton/SupportButton";
import shared from "@/sections/sections.module.css";
import styles from "./Games.module.css";

// Thumbnails are placeholders — swap for real Striker / Minter art when ready.
const LINKS = [
  {
    title: "Shadawi Striker",
    description: "Battle with your specimens.",
    href: "/games/shadawi-striker",
    image: "/images/specimen-temp/domigra.png",
  },
  // {
  //   title: "Specimen Minter",
  //   description: "Build your collection.",
  //   href: "/shop/specimen-mint",
  //   image: "/images/specimen-temp/mightybird.png",
  // },
];

export default function Games() {
  return (
    <section className={shared.section}>
      <div className={shared.content}>
        <div className={shared.column}>
          <p className={shared.eyebrow}>What&apos;s Coming Next</p>
          <h2 className={shared.title}>
            Your
            <br />
            <span className={shared.titleLight}>strategy</span>
            <br />
            will be tested
          </h2>
          <p className={shared.subtitle}>
            In Shadawi Striker, mages and their Specimens will compete in
            real-time battles. Choose your abilities carefully, anticipate your
            opponent's next move and exploit weaknesses in their fighting style.
          </p>

          <ul className={styles.list}>
            {LINKS.map((item) => (
              <li key={item.title}>
                <Link href={item.href} className={styles.row}>
                  <span
                    className={styles.thumb}
                    style={{ backgroundImage: `url(${item.image})` }}
                    aria-hidden="true"
                  />
                  <span className={styles.text}>
                    <span className={styles.rowTitle}>{item.title}</span>
                    <span className={styles.rowDesc}>{item.description}</span>
                  </span>
                  <span className={styles.arrow} aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className={styles.support}>
            <SupportButton variant="link" />
          </div>
        </div>
      </div>
    </section>
  );
}
