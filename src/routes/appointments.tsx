import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Mail, Phone } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";

const hours = [
  ["Sunday", "Closed"],
  ["Monday", "Closed"],
  ["Tuesday", "9:00 AM – 6:00 PM"],
  ["Wednesday", "9:00 AM – 6:00 PM"],
  ["Thursday", "9:00 AM – 6:00 PM"],
  ["Friday", "9:00 AM – 6:00 PM"],
  ["Saturday", "8:00 AM – 4:00 PM"],
];

export const Route = createFileRoute("/appointments")({
  head: () => ({
    meta: [
      { title: "Book an Appointment — Curly Coily Bella Mia" },
      { name: "description", content: "Book your curly hair appointment with Tessa at Curly Coily Bella Mia in Oakbrook Terrace, IL." },
      { property: "og:title", content: "Book an Appointment — Curly Coily Bella Mia" },
    ],
    links: [{ rel: "canonical", href: "/appointments" }],
  }),
  component: Appointments,
});

function Appointments() {
  return (
    <>
      <section className="bg-primary py-16 px-6 text-center">
        <h1 className="font-display text-5xl sm:text-6xl">Book an appointment.</h1>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10">
        <div className="space-y-8 md:col-span-1">
          <div>
            <div className="flex items-center gap-2 mb-2"><MapPin size={18} /><h3 className="font-display text-xl">Location</h3></div>
            <p className="text-foreground/80">17W715 Butterfield Rd, Suite B<br />Oakbrook Terrace, IL 60181</p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2"><Mail size={18} /><h3 className="font-display text-xl">Email</h3></div>
            <a href="mailto:contact@curlycoilybellamia.com" className="text-foreground/80 underline">contact@curlycoilybellamia.com</a>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2"><Phone size={18} /><h3 className="font-display text-xl">Phone</h3></div>
            <a href="tel:+12244585199" className="text-foreground/80 underline">(224) 458-5199</a>
          </div>
          <div>
            <h3 className="font-display text-xl mb-2">Hours</h3>
            <ul className="text-sm">
              {hours.map(([day, h]) => (
                <li key={day} className="flex justify-between border-b border-black/10 py-1.5">
                  <span>{day}</span><span className="text-foreground/70">{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="md:col-span-2 bg-secondary rounded-sm overflow-hidden min-h-[800px]">
          <iframe
            src="https://app.acuityscheduling.com/schedule.php?owner=24745745"
            title="Acuity Scheduling"
            className="w-full h-[1200px] border-0"
          />
          <noscript>
            <a href="https://app.acuityscheduling.com/schedule.php?owner=24745745">Schedule Appointment</a>
          </noscript>
        </div>
      </section>
    </>
  );
}
