import HeroSlider from "@/components/home/HeroSlider";
import TopFunded from "@/components/home/TopFunded";
import HowItWorks from "@/components/home/HowItWorks";
import Categories from "@/components/home/Categories";
import Impact from "@/components/home/Impact";
import Testimonials from "@/components/home/Testimonials";
import CtaBand from "@/components/home/CtaBand";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <TopFunded />
      <HowItWorks />
      <Categories />
      <Impact />
      <Testimonials />
      <CtaBand />
    </>
  );
}
