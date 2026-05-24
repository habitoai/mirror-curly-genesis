import { createFileRoute, Link } from "@tanstack/react-router";
import { PageBanner } from "@/components/PageBanner";

const newClient = [
  { name: "New Client", price: "$185", desc: "This service is for new clients looking to partner with a professional stylist to start a healthy hair regimen and make frequent visits to the Salon. Includes any treatments needed (hair detox, olaplex treatment or scalp treatment). You can pick any existing client style of choice. Doesn't include hands on or product education. Doesn't include a haircut. Client must shampoo, condition and detangle hair 7-10 days before appointment." },
  { name: "Bella Mia Curl Discovery Session", price: "$375", desc: "A one on one session designed to teach naturals how to achieve beautiful, healthy, manageable hair and reach your hair goals. Includes: Consultation, hair detox (to remove buildup), any necessary treatments, personalized product recommendations. Hair will be styled in a Hydrate and Define (washngo) and end with nightly/morning maintenance direction." },
  { name: "Curl Discovery Follow-up", price: "$170", desc: "Available up to one month after the Bella Mia Curl Discovery Session. For clients who had their Curl Discovery Session but have additional questions on technique, or require additional support on new hair care regimen. A hydrate and define service is included." },
  { name: "New Client Curly Cut", price: "$250", desc: "For new clients (or any existing client that hasn't seen me in 16 weeks or more). Consultation, customized curl by curl shaping, any necessary hair treatments, hydrate and define, and product recommendations included." },
];

const existing = [
  { name: "Bella Mia Maintenance Curly Cut", price: "$200", desc: "A curly cut maintenance service for clients who received their cut within the last 3-4 months. Includes the cut, cleanse + build-up treatment + condition. Come in with a fresh Hydrate + Define that is no older than 3 days." },
  { name: "Bella Mia Express Cut", price: "$135", desc: "Do not book if it's been more than 4 months since your last service. A refresh dry cut for established clients who have mastered their wash and go style. Come styled in a fresh 1-2 day washngo. Cleansing or styling not included." },
  { name: "Bella Mia Cut Short Taper", price: "$150", desc: "Available only to existing clients who return every 4-6 weeks to maintain their short taper hairstyle. Styling included." },
  { name: "Bella Mia Hydrate and Define", price: "$125", desc: "Available only to existing guests who see us regularly. Includes cleanse, condition and hydrate and define." },
  { name: "Bella Mia Rodset", price: "$125", desc: "Perm rod or flexi rod style." },
  { name: "Bella Mia Twist-out/Twist-in", price: "$125", desc: "Two strand or flat twists done on hair that has been blown out. Includes shampoo and deep conditioner. Twists can be left in or fluffed and styled in salon." },
  { name: "Silk Press", price: "$125 and up", desc: "For existing clients. Please allow 1½-2 hours. Includes detox, steam treatment, blow dry with weightless press and style." },
  { name: "Blowout Service", price: "$95", desc: "No styling. For clients preparing for alternative styles like braids, weaves, wigs, etc. Includes customized treatment/conditioner." },
];

const addons = [
  { name: "Grey Coverage / Root Color", price: "$100" },
  { name: "Mini Grey Coverage (Hairline)", price: "$40" },
  { name: "Detangling for Natural Hair", price: "$50", desc: "Starting at $50 (30 min) and add $10 for every 15 minutes after the first thirty." },
  { name: "Haircut (on straight hair)", price: "$60", desc: "For clients scheduling a straightening service who wish to cut or maintain their ends." },
];

const treatments = [
  { name: "Olaplex Reconstruction", price: "$75", desc: "Helps to repair and prevent damage, bringing back life and shine. Restores broken disulfide bonds from hair weakened by chemicals, heat damage, transitioning or color services." },
  { name: "Scalp Treatment", price: "$50", desc: "A scalp facial, pre cleanse exfoliation treatment to remove dead skin cells and stimulate blood flow." },
  { name: "Hair Detox Treatment", price: "$50", desc: "A detox treatment that removes heavy buildup, well water, oils, butters, dust, and smoke allowing shine and moisture to enter the hair shaft." },
];

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Curly Coily Bella Mia" },
      { name: "description", content: "Curly cuts, curl discovery sessions, twist-outs, silk press and more — services for naturally curly and coily hair." },
      { property: "og:title", content: "Services — Curly Coily Bella Mia" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServiceItem({ name, price, desc }: { name: string; price: string; desc?: string }) {
  return (
    <div className="py-6 border-b border-black/10">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
        <h3 className="font-display text-xl">{name}</h3>
        <span className="font-semibold italic">{price}</span>
      </div>
      {desc && <p className="text-sm text-foreground/70 leading-relaxed">{desc}</p>}
    </div>
  );
}

function ServicesPage() {
  return (
    <>
      <PageBanner title="My Services" eyebrow="What We Offer">
        <div className="mt-6 flex justify-center gap-6 text-sm uppercase tracking-widest">
          <a href="#newclients" className="underline underline-offset-4 hover:opacity-70">New Clients</a>
          <span aria-hidden>•</span>
          <a href="#existingclients" className="underline underline-offset-4 hover:opacity-70">Existing Clients</a>
        </div>
      </PageBanner>


      <section id="newclients" className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="font-display text-4xl mb-2">New Client</h2>
        <p className="text-sm uppercase tracking-widest text-muted-foreground mb-8">Start your journey</p>
        {newClient.map((s) => <ServiceItem key={s.name} {...s} />)}
        <Link to="/appointments" className="inline-block mt-8 bg-foreground text-background px-8 py-3 text-sm uppercase tracking-widest font-semibold">Book Appointment</Link>
      </section>

      <section id="existingclients" className="bg-secondary py-16">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-display text-4xl mb-8">Existing Client</h2>
          {existing.map((s) => <ServiceItem key={s.name} {...s} />)}

          <h2 className="font-display text-3xl mt-12 mb-4">Add Ons</h2>
          {addons.map((s) => <ServiceItem key={s.name} {...s} />)}

          <h2 className="font-display text-3xl mt-12 mb-4">Add On Treatments</h2>
          {treatments.map((s) => <ServiceItem key={s.name} {...s} />)}

          <Link to="/appointments" className="inline-block mt-8 bg-foreground text-background px-8 py-3 text-sm uppercase tracking-widest font-semibold">Book Appointment</Link>
        </div>
      </section>

      <section className="py-16 px-6 max-w-3xl mx-auto">
        <h2 className="font-display text-4xl mb-4">Curl Education</h2>
        <p className="text-foreground/80 leading-relaxed mb-4">
          #SeeSomeCurls is a resource library for naturals curated by Aeleise and Aishia of <a className="underline" href="https://www.cutitkinky.com/" target="_blank" rel="noreferrer">Cut It Kinky</a>, two licensed curl artists, for the natural who wants to make this hair cute and simple. Easy access to accurate natural hair care knowledge on cleansing, conditioning, styling, cutting, coloring, and products — salon tested on thousands of clients.
        </p>
        <p className="text-foreground/80 leading-relaxed mb-4">
          The library includes full length cosmetology classes, monthly topical live classes with Q&A, guest instructor pop-ups, live streaming from their salons in Chicago and Atlanta, and a discussion forum.
        </p>
        <p className="text-foreground/80 leading-relaxed mb-6">
          There are 2 access points to See Some Curls: 30 day access at $45 and 90 day access at $105.
        </p>
        <p className="font-semibold mb-6">To get the most out of your experience, it would be highly beneficial to complete the See Some Curls course prior to your appointment.</p>
        <a href="https://30dayhairdetox.teachable.com/p/see-some-curls-library/?affcode=66400_5p33ylqj" target="_blank" rel="noreferrer" className="inline-block bg-primary px-8 py-3 text-sm uppercase tracking-widest font-semibold">Enroll Now</a>
      </section>
    </>
  );
}
