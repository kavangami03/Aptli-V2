import type { StaticImageData } from "next/image";
import faqEvaluate from "@/assets/images/home/faq-approve-tablet.jpg";
import faqCombine from "@/assets/images/home/faq-front-desk.jpg";
import faqOutcomes from "@/assets/images/home/after-laptop.jpg";
import faqPms from "@/assets/images/home/faq-what-is-aptli.jpg";
import guestReviews from "@/assets/images/home/hero-manager-approving.jpg";
import guestIssues from "@/assets/images/home/who-general-manager.jpg";
import otaMismatch from "@/assets/images/home/leak-cancelled-stay.jpg";
import virtualCard from "@/assets/images/home/leak-virtual-card.jpg";
import stepAct from "@/assets/images/home/step-act.jpg";
import stepConnect from "@/assets/images/home/step-reconcile.jpg";
import stepReview from "@/assets/images/home/step-prove.jpg";

/**
 * Homepage copy. Source: the live site https://aptli.ai (read 11 Dec 2026), kept word for word
 * except where a note says otherwise.
 */

/** Hero stats. The live site's "*" after "90 days" has no footnote, so it is left off until one exists. */
export const stats = [
  { value: 3, prefix: "$", suffix: "K+", label: "average recovery in first 90 days" },
  { value: 70, suffix: "%", label: "less effort managing guest reviews" },
  { value: 5, to: 8, suffix: "%", label: "OTA discrepancies identified" },
];

export const mission = {
  body: "Aptli helps hotel owners identify missed revenue, spot recurring guest issues, and operate with clearer visibility, without adding more work for already stretched teams.",
  points: [
    "Works alongside your existing PMS and OTA connections",
    "Surfaces issues your team may not have time to track manually",
    "Designed for operators running lean, busy properties",
  ],
  values: [
    { title: "Built for operators", body: "If it doesn't work on a busy day, it doesn't work.", icon: "operators" },
    { title: "Show the problem clearly", body: "Surface what needs attention, not more dashboards.", icon: "target" },
    {
      title: "Reduce work, not add to it",
      body: "Cut down manual checks without creating another system to manage.",
      icon: "bolt",
    },
    { title: "Practical, not theoretical", body: "Built around how real hotels actually operate.", icon: "hotel" },
  ],
} as const;

export type Example = { title: string; body: string; image: StaticImageData; alt: string };

/**
 * Outcomes tabs. "Revenue Recovery" is the live copy. The live "Guest Visibility" tab has no content
 * yet, so its two examples are DRAFTS written from the live site's own claims (recurring guest issues,
 * guest reviews, "a missed charge often comes with a guest complaint"). Confirm with the client.
 */
export const outcomes: { tab: string; examples: Example[] }[] = [
  {
    tab: "Revenue Recovery",
    examples: [
      {
        title: "OTA commission mismatch",
        body: "A reservation outcome and its commission charge do not align. Aptli helps surface the mismatch so your team can review what happened and what should be recovered.",
        image: otaMismatch,
        alt: "A guest with luggage walking down a hotel corridor",
      },
      {
        title: "Virtual card missed or undercharged",
        body: "The guest stays, but the payment is incomplete, delayed, or collected incorrectly. Aptli flags the issue while there is still a clearer path to action.",
        image: virtualCard,
        alt: "A guest paying by card at a hotel terminal",
      },
    ],
  },
  {
    tab: "Guest Visibility",
    examples: [
      {
        title: "The same guest issue, again and again",
        body: "One complaint looks like a one-off until it shows up in review after review. Aptli surfaces recurring guest issues so your team can fix the cause, not just reply.",
        image: guestIssues,
        alt: "A front desk manager standing ready at reception",
      },
      {
        title: "Reviews that take hours to work through",
        body: "Guest reviews arrive across channels faster than a lean team can read them. Aptli brings what needs attention into one view, with less effort spent managing them.",
        image: guestReviews,
        alt: "A manager reading on her phone at a laptop",
      },
    ],
  },
];

export const steps = [
  {
    n: "01",
    verb: "Connect",
    title: "Connect the property",
    body: "Start with the systems your hotel already uses.",
    image: stepConnect,
    alt: "A hotel manager setting up on a laptop at his desk",
  },
  {
    n: "02",
    verb: "Review",
    title: "Review what surfaces",
    body: "Analyze missed revenue and guest-related signals in a cleaner format that delivers actionable operational insights.",
    image: stepReview,
    alt: "Someone going through statements with a calculator",
  },
  {
    n: "03",
    verb: "Act",
    title: "Act on what matters first",
    body: "Focus on the issues that matter most, without adding unnecessary complexity for your team.",
    image: stepAct,
    alt: "A manager acting on a finding from her phone",
  },
];

export const faqs = [
  {
    question: "Do we need to replace our PMS or change how we work?",
    answer:
      "No. Aptli works alongside your existing PMS and OTA connections. There is no system replacement or complex integration required to get started.",
  },
  {
    question: "Why lead with outcomes instead of product labels?",
    answer:
      'Because hotel owners care about results: recovered revenue, clearer visibility, and fewer missed issues. Labels like "AI dashboard" mean nothing if they don\'t solve a real problem.',
  },
  {
    question: "Why combine revenue and guest visibility on one platform?",
    answer:
      "Revenue issues and guest experience are deeply connected. A missed charge often comes with a guest complaint. Seeing both together gives operators a clearer picture without switching between tools.",
  },
  {
    question: "How should an owner evaluate Aptli?",
    answer:
      "Start by connecting one property. Review what Aptli surfaces over the trial period. If the issues it finds are real and actionable, it's working. No training, no ramp-up.",
  },
];

/** One photo per FAQ, same order, none repeated on the page. */
export const faqImages = [faqPms, faqOutcomes, faqCombine, faqEvaluate];

/** Request Access form options (live site). Top bands say "More than" so the ranges don't overlap. */
export const propertyOptions = ["1–5", "6–10", "More than 10"];
export const roomOptions = ["1–49", "50–100", "More than 100"];
