import Hero from "@/components/home/hero";
import Services from "@/components/home/services";
import FeaturedWork from "@/components/home/featured-work";
import Stats from "@/components/home/stats";
import Process from "@/components/home/process";
import Quote from "@/components/home/quote";
import Cta from "@/components/home/cta";
import Marquee from "@/components/marquee";
import { CATEGORIES } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={[...CATEGORIES, "Showreel ’26"]} />
      <Services />
      <FeaturedWork />
      <Stats />
      <Process />
      <Quote />
      <Cta />
    </>
  );
}
