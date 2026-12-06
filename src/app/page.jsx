import FrameCanvas from "@/components/FrameCanvas/FrameCanvas";
import Hero from "@/sections/Hero/Hero";
import SpecimenShowcase from "@/sections/Showcase/SpecimenShowcase";
import Ownership from "@/sections/Ownership/Ownership";
import Classes from "@/sections/Classes/Classes";
import Universe from "@/sections/Universe/Universe";
import Games from "@/sections/Games/Games";
import Connect from "@/sections/Connect/Connect";

// Sections alternate sides top to bottom, so each section's text sits
// opposite the one above it:
//   Hero (left) → Showcase (right) → Ownership (left)
//   → Classes (right) → Universe (right) → Games (left) → Connect (right)
// Classes and Universe are both on the right. Flip a section's side if you
// add, remove or reorder one.
export default function HomePage() {
  return (
    <>
      <FrameCanvas />
      <Hero />
      <SpecimenShowcase />
      <Ownership />
      <Classes />
      <Universe />
      <Games />
      <Connect />
    </>
  );
}
