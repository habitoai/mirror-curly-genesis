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
      <section className="relative h-[78vh] min-h-[520px] flex items-center justify-center text-center overflow-hidden">
        <img src={HERO_IMG} alt="Beautiful curly hair" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 px-6 text-white max-w-3xl">
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl leading-[0.95] font-semibold">
            Curly Coily<br /><span className="text-primary">BELLA MIA</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl font-light italic">You are Curly Coily and you are Beautiful!</p>
          <Link to="/appointments" className="inline-block mt-8 bg-primary text-foreground px-8 py-3 text-sm uppercase tracking-widest font-semibold hover:bg-white transition-colors">
            Book Today
          </Link>
        </div>
      </section>

      {/* Meet Tessa */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <img src={TESSA_IMG} alt="Tessa, curly hair specialist" className="w-full aspect-[4/5] object-cover rounded-sm" />
          <div>
            <h2 className="font-display text-3xl sm:text-4xl mb-6 leading-tight">
              Hello my curly, coily, beautiful friends, I'm <span className="bg-primary px-2">TESSA</span>.
            </h2>
            <p className="uppercase text-sm tracking-widest font-medium mb-6 text-muted-foreground">
              I specialize in the art, science, and education of naturally curly hair.
            </p>
            <p className="text-base leading-relaxed text-foreground/80">
              I've always had a love and passion for hair and fashion. Previously, I owned a shoe and clothing boutique on Chicago's Westside for 10 years. I decided to pivot my focus to the hair industry and hold a professional hair license from Paul Mitchell the School. While in school, I did the big chop and went natural myself. During the pandemic, I found Black Girl Curls and started learning from Aishia and Aeleise — that's when I fell in love with my curls and the community. After working in different salons, I joined the Cut It Kinky team to be mentored by Aishia. Thank you for choosing me as your Curly, Coily hair partner.
            </p>
          </div>
        </div>
      </section>

      {/* Welcome */}
      <section className="bg-primary py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-display text-2xl uppercase tracking-wider">Welcome</p>
          <h2 className="font-display text-4xl sm:text-6xl mt-2 mb-8">NEW CURL FRIENDS!</h2>
          <p className="text-lg leading-relaxed">
            Being able to service you efficiently is a top priority for me. Thank you for choosing me for your Healthy Hair Journey. I'm looking forward to meeting you in the Salon.
          </p>
          <div className="mt-12 text-left bg-white p-8 sm:p-12 rounded-sm">
            <h3 className="font-display text-2xl mb-4">Client Expectations</h3>
            <div className="space-y-4 text-foreground/80">
              <p>The experience from Curly Coily Bella Mia is a partnership that requires your participation and commitment. Partnering with me will consist of following up after your initial appointment, maintaining your cuts quarterly every 2-3 months. My goal is to provide you with a solid hair regimen, and offer you the best styling techniques in between visits. Being consistent is key.</p>
              <p>To see results the process may take time, depending on the condition of your hair. You must be comfortable wearing your hair in its original natural state.</p>
              <p>A curly cut is designed for those who wear their curly hair 90-100% of the time. Curly hair is made up of different curl patterns that will read completely different when it is in an altered state. Hair should be cut how you wear it the most.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-5xl mb-12 text-center">Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((s) => (
              <article key={s.title} className="flex flex-col">
                <img src={s.img} alt={s.title} className="w-full aspect-square object-cover rounded-sm" />
                <h3 className="font-display text-xl mt-4 mb-2">{s.title}</h3>
                <p className="text-sm text-foreground/70 leading-relaxed">{s.desc}</p>
              </article>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/services" className="inline-block border-2 border-foreground px-8 py-3 text-sm uppercase tracking-widest font-semibold hover:bg-foreground hover:text-background transition-colors">
              View More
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
