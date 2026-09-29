import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { CaseProcess } from "@/components/sections/CaseProcess";
import { Cases } from "@/components/sections/Cases";
import { Close } from "@/components/sections/Close";
import { Contact } from "@/components/sections/Contact";
import { Details } from "@/components/sections/Details";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { ServiceAreas } from "@/components/sections/ServiceAreas";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { site } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  description: site.description,
  path: "/",
});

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
      <Contact />
      <Details />
      <Testimonials />
      <Faq />
      <Close />
    </>
  );
}
