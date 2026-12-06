import Button from "@/components/Button/Button";
import shared from "@/sections/sections.module.css";
import styles from "./Ownership.module.css";

// Text sits on the left and the visual on the right (see page.jsx).
export default function Ownership() {
  return (
    <section id="ownership" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <p className={shared.eyebrow}>Own a piece of Shadawi</p>

          <h2 className={shared.title}>
            MAKE A
            <br />
            SPECIMEN
            <br />
            <span className={styles.white}>YOUR OWN.</span>
          </h2>

          <p className={shared.subtitle}>
            Interested in owning a collectible from Shadawi? Explore our
            Specimen Minter, see the next available specimens, and learn how
            digital ownership works.
          </p>

          <div className={styles.actions}>
            <Button href="/shop/specimen-mint" variant="primary">
              Acquire a Specimen
            </Button>
            <Button href="/shop/specimen-mint#how-it-works" variant="link">
              How Minting Works
            </Button>
          </div>

          <p className={styles.disclaimer}>
            Optional digital collectible purchase. No NFT is required to play
            Shadawi Striker.
          </p>
        </div>

        <div className={styles.visual}>
          <span className={styles.visualCaption}>
            DIGITAL SPECIMEN COLLECTIBLES
          </span>
        </div>
      </div>
    </section>
  );
}
