import { About } from "@/components/sections/About";
import { CaseProcess } from "@/components/sections/CaseProcess";
import { Cases } from "@/components/sections/Cases";
import { Close } from "@/components/sections/Close";
import { Details } from "@/components/sections/Details";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { ServiceAreas } from "@/components/sections/ServiceAreas";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <CaseProcess />
      <WhyChooseUs />
      <Services />
      <Cases />
      <ServiceAreas />
      <Details />
      <Testimonials />
      <Faq />
      <Close />
    </>
  );
}
