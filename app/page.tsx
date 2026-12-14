import { HomeSection } from "@/components/sections/Home";
import { WorkSection } from "@/components/sections/Work";
import { AboutSection } from "@/components/sections/About";
import { ContactSection } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <HomeSection />
      <WorkSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
