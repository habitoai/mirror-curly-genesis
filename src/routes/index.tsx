import { createFileRoute, Link } from "@tanstack/react-router";
import { Marquee, CurlBlob, SectionDivider, StampBadge, Asterisk } from "@/components/Decor";


const HERO_IMG = "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/1638487030449-J3APVADEPR1LGQ2R11BU/unsplash-image-fAEF1KP_j_s.jpg";
const TESSA_IMG = "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/06f0459e-fef2-42ca-8e7d-b721b1386370/Screen+Shot+2021-12-08+at+1.24.12+PM.png";

const services = [
  {
    img: "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/1638894618381-TL3Y0X5D7GRS9Z8OHAZ9/Screen+Shot+2021-12-07+at+9.52.06+AM.png",
    title: "Bella Mia Curl Discovery Session",
    desc: "A one on one master class designed to teach naturals how to achieve beautiful, healthy, manageable hair and reach your hair goals. If you are looking to partner with an experienced, knowledgeable and passionate stylist for more instruction on styling and to enhance your natural curl pattern this appointment is for you.",
  },
  {
    img: "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/1638892482062-ERTXAE97BQ4R521H8J9H/Screen+Shot+2021-12-07+at+9.54.16+AM.png",
    title: "Bella Mia Maintenance Curly Cut",
    desc: "A curly cut maintenance service is for clients who received their cut within the last 3-4 months. This comes with the cut, cleanse + build-up treatment + condition. This service keeps your curls healthy, maintained and at their best.",
  },
  {
    img: "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/1638894634766-O418KCLZWA3YCGX2I32Q/Screen+Shot+2021-12-07+at+9.52.59+AM.png",
    title: "Bella Mia Twist-out/Twist-in",
    desc: "Two strand or flat twists done on hair that has been blown out. Includes shampoo and deep conditioner. Twists can be left in (allowing them to cure 23-38 hours, results in a more defined, longer lasting style), or fluffed and styled in salon.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Curly Coily Bella Mia" },
      { name: "description", content: "You are Curly Coily and you are Beautiful! Naturally curly hair specialist with Tessa in Oakbrook Terrace, IL." },
      { property: "og:title", content: "Curly Coily Bella Mia" },
      { property: "og:description", content: "You are Curly Coily and you are Beautiful!" },
      { property: "og:image", content: HERO_IMG },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[88vh] min-h-[560px] flex items-center justify-center text-center overflow-hidden">
        <img src={HERO_IMG} alt="Beautiful curly hair" className="absolute inset-0 w-full h-full object-cover scale-105" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black/70" />
        <CurlBlob className="absolute -left-16 top-20 w-56 h-56 text-primary/40 animate-blob hidden sm:block" />
        <CurlBlob className="absolute -right-20 bottom-24 w-72 h-72 text-primary/30 animate-blob hidden sm:block" />
        <div className="absolute top-6 right-6 hidden md:block">
          <StampBadge text="• CURLS • COILS • COMMUNITY " />
        </div>

        <div className="relative z-10 px-6 text-white max-w-3xl">
          <span className="inline-flex items-center gap-2 text-primary text-xs uppercase tracking-[0.3em] mb-4">
            <Asterisk className="w-3 h-3" /> Curly Hair Atelier <Asterisk className="w-3 h-3" />
          </span>
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl leading-[0.95] font-semibold">
            Curly Coily<br /><span className="text-primary italic">BELLA MIA</span>
          </h1>
          <div className="flex items-center justify-center gap-3 mt-6">
            <span className="h-px w-10 bg-primary" />
            <p className="text-lg sm:text-xl font-light italic">You are Curly Coily and you are Beautiful!</p>
            <span className="h-px w-10 bg-primary" />
          </div>
          <Link to="/appointments" className="group relative inline-flex items-center gap-3 mt-10 bg-primary text-foreground px-10 py-4 text-sm uppercase tracking-widest font-semibold shadow-brand-dark hover:translate-x-1 hover:-translate-y-1 transition-transform">
            Book Today
            <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
        <div className="absolute bottom-0 left-0 right-0 rotate-180">
          <SectionDivider />
        </div>
      </section>

      <Marquee items={["Curls", "Coils", "Community", "Education", "Healthy Hair", "Bella Mia"]} />

      {/* Meet Tessa */}
      <section className="relative py-24 px-6 overflow-hidden">
        <CurlBlob className="absolute -right-24 top-10 w-72 h-72 text-primary/20 animate-blob -z-0" />
        <div className="absolute inset-0 bg-dot-pattern text-foreground/5 -z-0" />
        <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-primary translate-x-5 translate-y-5 -z-10" />
            <img src={TESSA_IMG} alt="Tessa, curly hair specialist" className="relative w-full aspect-[4/5] object-cover" />
            <div className="absolute -bottom-6 -left-6 bg-foreground text-primary font-display italic text-xl px-5 py-3 rotate-[-6deg] shadow-lg">
              Meet Tessa ✿
            </div>
          </div>
          <div>
            <span className="inline-block text-xs uppercase tracking-[0.3em] text-foreground/60 mb-3">— About</span>
            <h2 className="font-display text-3xl sm:text-5xl mb-6 leading-tight">
              Hello my curly, coily, beautiful friends, I'm <span className="bg-primary px-2 italic">TESSA</span>.
            </h2>
            <p className="uppercase text-sm tracking-widest font-medium mb-6 text-muted-foreground border-l-4 border-primary pl-4">
              I specialize in the art, science, and education of naturally curly hair.
            </p>
            <p className="text-base leading-relaxed text-foreground/80">
              I've always had a love and passion for hair and fashion. Previously, I owned a shoe and clothing boutique on Chicago's Westside for 10 years. I decided to pivot my focus to the hair industry and hold a professional hair license from Paul Mitchell the School. While in school, I did the big chop and went natural myself. During the pandemic, I found Black Girl Curls and started learning from Aishia and Aeleise — that's when I fell in love with my curls and the community. After working in different salons, I joined the Cut It Kinky team to be mentored by Aishia. Thank you for choosing me as your Curly, Coily hair partner.
            </p>
          </div>
        </div>
      </section>

      {/* Welcome */}
      <section className="relative bg-primary py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-grain opacity-50" />
        <CurlBlob className="absolute -left-32 -top-20 w-96 h-96 text-foreground/5" />
        <div className="relative max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.4em]">
            <span className="h-px w-8 bg-foreground" /> Welcome <span className="h-px w-8 bg-foreground" />
          </span>
          <h2 className="font-display text-5xl sm:text-7xl mt-4 mb-8 italic">NEW CURL FRIENDS!</h2>
          <p className="text-lg leading-relaxed max-w-2xl mx-auto">
            Being able to service you efficiently is a top priority for me. Thank you for choosing me for your Healthy Hair Journey. I'm looking forward to meeting you in the Salon.
          </p>
          <div className="relative mt-16 text-left bg-white p-8 sm:p-12 shadow-brand-dark">
            <div className="absolute -top-4 left-8 bg-foreground text-primary px-4 py-1 text-xs uppercase tracking-widest font-semibold">
              ✦ The Partnership
            </div>
            <h3 className="font-display text-3xl mb-4">Client Expectations</h3>
            <div className="space-y-4 text-foreground/80">
              <p>The experience from Curly Coily Bella Mia is a partnership that requires your participation and commitment. Partnering with me will consist of following up after your initial appointment, maintaining your cuts quarterly every 2-3 months. My goal is to provide you with a solid hair regimen, and offer you the best styling techniques in between visits. Being consistent is key.</p>
              <p>To see results the process may take time, depending on the condition of your hair. You must be comfortable wearing your hair in its original natural state.</p>
              <p>A curly cut is designed for those who wear their curly hair 90-100% of the time. Curly hair is made up of different curl patterns that will read completely different when it is in an altered state. Hair should be cut how you wear it the most.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-[0.4em] text-foreground/60">— Signature —</span>
            <h2 className="font-display text-5xl sm:text-6xl mt-2">Services</h2>
            <div className="flex justify-center mt-4">
              <Asterisk className="w-6 h-6 text-primary" />
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {services.map((s, i) => (
              <article key={s.title} className="group flex flex-col">
                <div className="relative overflow-hidden">
                  <div className="absolute -inset-2 bg-primary translate-x-3 translate-y-3 -z-10 transition-transform group-hover:translate-x-5 group-hover:translate-y-5" />
                  <img src={s.img} alt={s.title} className="relative w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute top-3 left-3 bg-white text-foreground w-9 h-9 flex items-center justify-center font-display text-sm rounded-full">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="font-display text-2xl mt-6 mb-2">{s.title}</h3>
                <p className="text-sm text-foreground/70 leading-relaxed">{s.desc}</p>
              </article>
            ))}
          </div>
          <div className="text-center mt-16">
            <Link to="/services" className="inline-flex items-center gap-3 group border-2 border-foreground px-10 py-4 text-sm uppercase tracking-widest font-semibold hover:bg-foreground hover:text-background transition-colors">
              View More <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </section>

      <MailingList />
    </>
  );
}


function MailingList() {
  return (
    <section className="bg-foreground text-background py-16 px-6">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="font-display text-4xl mb-3">Join our mailing list.</h2>
        <p className="opacity-80 mb-6">Stay in tune about events and new updates.</p>
        <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
          <input type="email" required placeholder="Email address" className="flex-1 px-4 py-3 text-foreground rounded-sm bg-white" />
          <button type="submit" className="bg-primary text-foreground px-6 py-3 text-sm uppercase tracking-widest font-semibold hover:opacity-90">Subscribe</button>
        </form>
        <p className="text-xs opacity-60 mt-3">We respect your privacy.</p>
      </div>
    </section>
  );
}
