import Link from "next/link";
import Image from "next/image";
import Button from "@/components/Button/Button";
import shared from "@/sections/sections.module.css";
import styles from "./SpecimenShowcase.module.css";

const SPECIMENS = [
  { name: "Domigra", image: "/images/specimen-temp/domigra.png" },
  { name: "Mighty Bird", image: "/images/specimen-temp/mightybird.png" },
];

// Text sits on the right and the gallery on the left (see page.jsx).
// The copy comes first in the markup so it stays on top on phones.
export default function SpecimenShowcase() {
  return (
    <section id="specimens" className={shared.section}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={shared.eyebrow}>The Specimen Archive</p>

          <h2 className={`${shared.title} ${shared.titleLight}`}>
            EXPLORE THEIR
            <br />
            COMBAT
            <br />
            <span className={shared.accent}>PROFILES.</span>
          </h2>

          {/* <h2 className={shared.title}>
            See them.
            <br />
            In action.
          </h2> */}

          <p className={shared.subtitle}>
            Examine each Specimen in 3D. Study its physical traits, play its
            abilities and discover what makes it valuable in battle.
          </p>

          <div className={shared.actions}>
            <Button href="/specimen" variant="primary">
              Try Display
            </Button>
          </div>
        </div>

        <div className={styles.gallery}>
          {SPECIMENS.map((specimen) => (
            <Link key={specimen.name} href="/specimen" className={styles.card}>
              <Image
                src={specimen.image}
                alt={specimen.name}
                fill
                sizes="(max-width: 768px) 50vw, 300px"
                className={styles.image}
              />
              <span className={styles.name}>{specimen.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
