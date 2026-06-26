import BusinessPlatform from "@/components/sections/BusinessPlatform";
import CTA from "@/components/sections/CTA";
import FAQ from "@/components/sections/FAQ";
import Hero from "@/components/sections/Hero";
import HowWeWork from "@/components/sections/HowWeWork";
import Industries from "@/components/sections/Industries";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import WhyChooseUs from "@/components/sections/WhyChooseUs";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <WhyChooseUs />
      <BusinessPlatform />
      <HowWeWork />
      <Industries />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}
