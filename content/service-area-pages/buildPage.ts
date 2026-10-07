import { site } from "@/content/site";
import { getServiceAreaSectionImages } from "@/lib/serviceAreaImages";
import type { Service, ServiceArea, ServiceAreaPageContent } from "@/lib/types";

/**
 * Builds service×area page copy from catalog fields when a hand-written
 * file does not exist. Matches the structure and voice of existing pages.
 */
export function buildServiceAreaPage(
  service: Service,
  area: ServiceArea,
): ServiceAreaPageContent {
  const name = service.name;
  const nameLower = name.charAt(0).toLowerCase() + name.slice(1);
  const region = site.serviceArea;
  const images = getServiceAreaSectionImages(
    service.slug,
    area.slug,
    name,
    area.name,
    service.image,
  );

  return {
    title: `${name} in ${area.name}`,
    eyebrow: `Open file · ${area.name}`,
    summary: `${name} cases in ${area.name}: ${service.summary} ${area.summary}`,
    caseTitle: service.caseTitle,
    servingNote: `Serving ${area.name} as part of ${region}.`,
    evidenceHeading: `Clues we see in ${area.name}`,
    evidence: service.evidence,
    investigationHeading: "Local case work",
    investigation: `${service.investigation} For ${area.name} homes, we apply the same evidence-first method used across ${region}.`,
    solutionHeading: "Closing the file",
    solution: `${service.solution} That close applies to ${area.name} files as well.`,
    sections: [
      {
        id: "local-file",
        eyebrow: "Local file",
        heading: `${name} across ${area.name}`,
        paragraphs: [
          `${area.name} is part of our ${region} jurisdiction. When ${nameLower} symptoms show up in ${area.name} homes, we open a case the same way we would anywhere else — evidence first, then diagnosis, then the fix.`,
          `${area.summary} That local context helps us ask better questions, but it never replaces a proper investigation of your ${nameLower} problem.`,
        ],
        image: service.image,
        imageAlt: `${name} work in ${area.name}`,
      },
      {
        id: "what-to-expect",
        eyebrow: "On site",
        heading: `What to expect for ${nameLower} in ${area.name}`,
        paragraphs: [
          `On a ${area.name} visit we gather what you have already noticed, inspect the system, and separate symptoms from cause. ${service.investigation}`,
          "You leave with a clear explanation of what the evidence showed and what we recommend next — repair, replacement, or further investigation — before major work begins.",
        ],
        image: images.onSite.image,
        imageAlt: images.onSite.imageAlt,
      },
      {
        id: "how-we-close",
        eyebrow: "Case close",
        heading: `How we close ${nameLower} cases in ${area.name}`,
        paragraphs: [
          service.solution,
          `For ${area.name} homes, that means a finished repair you can trust and a file you understand — not a quick patch that reopens next month.`,
        ],
        image: images.caseClose.image,
        imageAlt: images.caseClose.imageAlt,
      },
    ],
    faqs: {
      eyebrow: "Local questions",
      title: `${name} FAQs · ${area.name}`,
      lede: `Straight answers for ${area.name} homes dealing with ${nameLower}.`,
      items: [
        {
          id: "01",
          question: `Do you handle ${nameLower} in ${area.name}?`,
          answer: `Yes. ${area.name} is inside our service area. We investigate and complete ${nameLower} work for ${area.name} homes across ${region}.`,
        },
        {
          id: "02",
          question: `How fast can you respond in ${area.name}?`,
          answer: `Urgent water damage and active leaks get priority. Other ${nameLower} cases in ${area.name} are scheduled so we can investigate properly. Tell us what you are seeing when you call.`,
        },
        {
          id: "03",
          question: "What should I prepare before the visit?",
          answer: `Note when the symptoms started, which fixtures are affected, and any recent work nearby. For ${nameLower}, that early evidence helps us work the ${area.name} case faster.`,
        },
        {
          id: "04",
          question: "Is the approach different from other plumbers?",
          answer: `We diagnose before we repair. In ${area.name}, ${nameLower} calls still follow evidence → investigation → solution — not guess-and-replace.`,
        },
      ],
    },
    whyChooseUs: {
      eyebrow: "The difference",
      title: `Why open a ${nameLower} case with us in ${area.name}`,
      lede: `Don't guess. Investigate. The repair comes after the cause is clear — including for ${area.name} homes.`,
      points: [
        {
          step: "01",
          title: "Diagnosis before repair",
          text: `We name the ${nameLower} problem before the wrench turns. ${area.name} homes deserve a clear cause, not a hopeful swap.`,
        },
        {
          step: "02",
          title: "Real cause, not guesswork",
          text: `Symptoms are clues. We follow the evidence through your system until the failed part of the ${nameLower} case is identified.`,
        },
        {
          step: "03",
          title: "Documented local work",
          text: `Scope, findings, and the fix — left clear for ${area.name} homes so you know what was found and what was done.`,
        },
        {
          step: "04",
          title: `${area.name} residential focus`,
          text: `We work ${area.name} homes as part of ${region}. Residential plumbing, handled like a case file.`,
        },
      ],
    },
    callNow: {
      heading: `Call now for ${nameLower} in ${area.name}`,
      paragraphs: [
        `If ${nameLower} clues are stacking up in ${area.name}, call Private I Plumbing. Tell us what you are seeing — we will investigate the evidence and move the case toward a clear fix.`,
      ],
      image: images.callNow.image,
      imageAlt: images.callNow.imageAlt,
    },
    ourServiceArea: {
      eyebrow: "Our service area",
      heading: `${name} in ${area.name} & nearby`,
      paragraphs: [
        `We take ${nameLower} cases for ${area.name} homes as part of ${region}. Same jurisdiction, same evidence-first method — local context without shortcut diagnosis.`,
      ],
    },
    whyChooseUsSummary: {
      heading: `Why choose us for ${nameLower} in ${area.name}`,
      paragraphs: [
        `Private I Plumbing investigates ${nameLower} problems in ${area.name} before the wrench turns. Evidence first, then diagnosis, then the fix — so ${area.name} homes get a clear cause and a repair that holds.`,
      ],
      image: images.whyChooseUs.image,
      imageAlt: images.whyChooseUs.imageAlt,
    },
    ctaPrimary: {
      eyebrow: "Open the file",
      heading: `Need ${nameLower} help in ${area.name}?`,
      text: `Tell us what you are seeing. We will investigate ${nameLower} issues for ${area.name} homes and recommend the right fix.`,
      primaryLabel: site.requestLabel,
      primaryHref: "/#contact",
      secondaryLabel: site.phoneDisplay,
      secondaryHref: site.phoneHref,
    },
    ctaSecondary: {
      eyebrow: "Direct line",
      heading: `Ready to close the ${area.name} case?`,
      text: `Request service or call. We take ${nameLower} cases across ${region}, including ${area.name}.`,
      primaryLabel: site.requestLabel,
      primaryHref: "/#contact",
      secondaryLabel: site.phoneDisplay,
      secondaryHref: site.phoneHref,
    },
    nearbyEyebrow: "Same case · other jurisdictions",
    nearbyTitle: `${name} nearby`,
    backLabel: `← All ${nameLower} areas`,
    metaTitle: `${name} in ${area.name}`,
    metaDescription: `${name} in ${area.name}. ${service.summary} Serving ${area.name} and ${region}.`,
  };
}
