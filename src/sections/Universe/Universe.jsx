import VideoButton from "@/components/VideoButton/VideoButton";
import shared from "@/sections/sections.module.css";
import styles from "../Classes/Classes.module.css"; // Reuse the same layout as Classes

export default function Universe() {
  return (
    <section className={shared.section}>
      <div className={`${shared.content} ${shared.alignRight}`}>
        <div className={shared.column}>
          <p className={shared.eyebrow}>The universe</p>
          <h2 className={`${shared.title} ${shared.titleLight} ${styles.title}`}>
            SOME 
            <span className={shared.accent}> STORMS</span>
            <br />
            ARE
            <span className={shared.accent}> ALIVE</span>
            </h2>
          <p className={shared.subtitle}>
            Deep within the Gas Realm lives Cloud Ogre, a creature that carries
            a living storm named Jejar. The storm grows and changes alongside
            him. Cloud Ogre is one of many species documented across the eight
            realms.
          </p>
          <div className={shared.actions}>
            {/* Any YouTube link works here (watch, youtu.be, shorts) */}
            <VideoButton
              url="https://www.youtube.com/watch?v=dOxDjK-PSwI"
              poster="/images/frames/0001.webp"
              title="Some storms are alive"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
