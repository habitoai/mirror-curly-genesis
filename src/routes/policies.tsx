import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/PageBanner";
import { Asterisk } from "@/components/Decor";

const sections = [
  {
    title: "Client Expectations",
    body: [
      "The experience from Curly Coily Bella Mia is a partnership that requires your participation and commitment. Partnering with me consists of following up after your initial appointment, maintaining your cuts quarterly every 2-4 months. My goal is to provide a solid hair regimen and offer the best styling techniques between visits. Being consistent is key! New Client appointments are highly requested and limited per month.",
      "To see results the process may take time, depending on the condition of your hair. You must be comfortable wearing your hair in its original natural state. If you are not ready for this commitment, we may not be the right fit for you.",
      "A curly cut is designed for those who wear their curly hair 90-100% of the time. Hair should be cut how you wear it the most. Hair that is frequently straightened with heat will not be compatible with the cutting and styling techniques we use.",
    ],
  },
  {
    title: "What is a Detox? How Do I Prep my Hair?",
    body: [
      "At least 30 days leading up to your appointment you will forgo the use of oils, butters, Eco Styler/Wetliner gel, heavy butters, coconut oil, silicones, petroleum, lanolin, Cantu products, Shea Moisture products, castor oil, Mielle, etc. These products/ingredients prevent water from entering and have a huge impact on the outcome of your hair at our appointment.",
      "1. Clarify with Malibu Un-doo-goo or Kinky Curly Come Clean once every 6-8 weeks. These strong cleansers help start the process of removing build up. Use as directed.",
      "2. Shampoo with AG Naturals Balance and condition with AG Naturals Boost. Shampoo at least 4 times leading up to our appointment. Cleanse and condition every 7-10 days leading up to appointment.",
      "3. Style your wash and go with Uncle Funky's Curly Magic or Mousse Def by The Doux.",
    ],
  },
  {
    title: "Appointment Scheduling",
    body: ["I value our guests' time and ask our guests to extend the same courtesy. I kindly request you reserve your appointments with a 50% deposit using a credit card to guarantee reservations."],
  },
  {
    title: "Appointment Cancellation",
    body: [
      "Tessa Klingler has a 48 hour cancellation policy. If you cancel or change your appointment with less than 48 hours notice, you will either lose your 50% deposit or be charged a fee determined by Tessa based on your service.",
      "Tessa understands things come up. The absolute best way to contact Tessa for last minute cancellations is via text (224) 448-8042 or email contact@curlycoilybellamia.com. Tessa will respond.",
      "This policy is in place out of respect for Tessa's time. Cancellations with less than 48 hours notice are difficult to fill.",
    ],
  },
  {
    title: '"No-Shows"',
    body: ['Non-cancellations or "NO-SHOWS" will be charged 100% of the original service booked on your next scheduled visit. If you miss three consecutive appointments without contacting the salon, you will be unable to schedule future appointments.'],
  },
  {
    title: "Late Guests",
    body: [
      "It's understood — life happens. If you expect to be late by 10 minutes or more, please call me!",
      "I work very hard to schedule the right amount of time for each service. Accommodating late guests is often impossible without disrupting every other guest. We cannot guarantee that your services will be performed that day. Tardiness may require rescheduling.",
    ],
  },
  {
    title: "Appointment Confirmation",
    body: ["As a courtesy, I make every effort to notify you of your appointment date and time. You will receive an email and a confirmation 12 hours before your appointment by text if I have your information on file. It is your responsibility to remember your appointment dates and times and inform me if your contact information has changed."],
  },
  {
    title: "Child Safety",
    body: ["For safety reasons and insurance purposes, no child under the age of 12 may accompany you while you are having a service. We do not have the facilities to care for children. We love children, and we hope you understand that we cannot assure their safety in a professional environment."],
  },
  {
    title: "Service Satisfaction",
    body: ["In the event that you are not satisfied with your service, please contact me within 7 days of your original appointment to receive a complimentary re-do service (instances may vary). I would like every opportunity to meet and exceed your expectations."],
  },
];

export const Route = createFileRoute("/policies")({
  head: () => ({
    meta: [
      { title: "Policies — Curly Coily Bella Mia" },
      { name: "description", content: "Client expectations, detox prep, cancellation, and salon policies." },
      { property: "og:title", content: "Policies — Curly Coily Bella Mia" },
    ],
    links: [{ rel: "canonical", href: "/policies" }],
  }),
  component: Policies,
});

function Policies() {
  return (
    <>
      <PageBanner title="Policies" eyebrow="House Rules" />
      <section className="max-w-3xl mx-auto px-6 py-20 space-y-14">
        {sections.map((s, i) => (
          <article key={s.title} className="relative">
            <span className="absolute -left-2 -top-6 font-display text-7xl text-primary/40 select-none hidden sm:block">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl mb-4 inline-flex items-center gap-3">
              <Asterisk className="w-4 h-4 text-primary" /> {s.title}
            </h2>
            <div className="space-y-3 text-foreground/80 leading-relaxed border-l-2 border-primary pl-5">
              {s.body.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </article>

        ))}
      </section>
    </>
  );
}
