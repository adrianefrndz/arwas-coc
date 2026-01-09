import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import HeroSection from "../features/hero/HeroSection";

import EventsSection from "../features/events/EventsSection";
import PastorSection from "../features/pastor/PastorSection";
import FAQSection from "../features/faq/FAQSection";
import ContactSection from "../features/contact/ContactSection";
import MissionSection from "../features/mission/MissionSection";
// import OfficersSection from "../features/officers/Officers";
import { AutoScrollGallery } from "../features/gallery/Gallery";
import { AutoScrollText } from "../features/scrolling-text/ScrollingText";
import SubscribeSection from "../features/subscribe/SubscribeSection";
import Quiz from "../features/games/Quiz";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <AutoScrollText />
      <MissionSection />
      <AutoScrollGallery />
      <EventsSection />
      <PastorSection />
      <Quiz />
      {/* <OfficersSection /> */}
      <FAQSection />
      <SubscribeSection />
      <ContactSection />
      <Footer />
    </>
  );
}
