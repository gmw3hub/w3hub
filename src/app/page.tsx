import Hero from "@/components/sections/Hero";
import AnswerIntro from "@/components/sections/AnswerIntro";
import StatsBand from "@/components/sections/StatsBand";
import TrustedBy from "@/components/sections/TrustedBy";
import FourFrontiers from "@/components/sections/FourFrontiers";
import Events from "@/components/sections/Events";
import Benefits from "@/components/sections/Benefits";
import TheSpace from "@/components/sections/TheSpace";
import Solutions from "@/components/sections/Solutions";
import Testimonials from "@/components/sections/Testimonials";
import VibesMarquee from "@/components/sections/VibesMarquee";
import HousePartners from "@/components/sections/HousePartners";
import Newsletter from "@/components/sections/Newsletter";
import Location from "@/components/sections/Location";
import AboutHost from "@/components/sections/AboutHost";
import KeyFacts from "@/components/sections/KeyFacts";
import Faq from "@/components/sections/Faq";

export default function Home() {
  return (
    <main className="flex flex-col flex-1">
      <Hero />
      <AnswerIntro text="w3.hub is a Circuit Berlin house for teams building in AI, robotics, quantum and blockchain: 2,500 sqm of coworking, private offices and event floors in a listed factory loft at Möckernstraße 120, in Kreuzberg, on the border to Mitte, next to Park am Gleisdreieck. Coworking starts at €180/month, day passes are €30, and event floors host up to 199 guests standing or 100 seated per floor." />
      <StatsBand />
      <TrustedBy />
      <FourFrontiers />
      <Events />
      <Benefits />
      <TheSpace />
      <Solutions />
      <Testimonials />
      <VibesMarquee />
      <HousePartners />
      <Newsletter />
      <Location />
      <AboutHost />
      <KeyFacts />
      <Faq />
    </main>
  );
}
