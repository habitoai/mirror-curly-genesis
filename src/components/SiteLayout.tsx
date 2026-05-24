import { Link, Outlet } from "@tanstack/react-router";
import { Instagram, Facebook, Menu, X } from "lucide-react";
import { useState } from "react";

const LOGO = "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/9ab4ab0c-5df6-45d9-82d3-20dcf34cb836/logo%403x.png?format=1500w";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/policies", label: "Policies" },
  { to: "/gallery", label: "Gallery" },
  { to: "/appointments", label: "Appointments" },
];

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-primary border-b border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src={LOGO} alt="Curly Coily Bella Mia" className="h-14 sm:h-16 w-auto" />
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm font-medium uppercase tracking-wider text-foreground hover:opacity-60 transition-opacity"
              activeProps={{ className: "text-sm font-semibold uppercase tracking-wider text-foreground underline underline-offset-8" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <nav className="md:hidden bg-primary border-t border-black/10 px-4 py-4 flex flex-col gap-4">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="text-sm font-medium uppercase tracking-wider"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-foreground text-background mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-3">
        <div>
          <img src={LOGO} alt="Curly Coily Bella Mia" className="h-20 w-auto mb-4 bg-primary p-2 rounded" />
          <p className="text-sm opacity-80">You are Curly Coily and you are Beautiful!</p>
        </div>
        <div>
          <h4 className="font-display text-xl mb-3">Visit</h4>
          <p className="text-sm opacity-80">17W715 Butterfield Rd, Suite B<br />Oakbrook Terrace, IL 60181</p>
          <p className="text-sm opacity-80 mt-2">
            <a href="mailto:contact@curlycoilybellamia.com" className="hover:text-primary">contact@curlycoilybellamia.com</a><br />
            <a href="tel:+12244585199" className="hover:text-primary">(224) 458-5199</a>
          </p>
        </div>
        <div>
          <h4 className="font-display text-xl mb-3">Follow</h4>
          <div className="flex gap-4">
            <a href="https://www.instagram.com/curlycoilybellamia" target="_blank" rel="noreferrer" className="hover:text-primary"><Instagram /></a>
            <a href="https://www.facebook.com/curlycoilybellamia" target="_blank" rel="noreferrer" className="hover:text-primary"><Facebook /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs opacity-60">
        © {new Date().getFullYear()} Curly Coily Bella Mia
      </div>
    </footer>
  );
}

export function SiteLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
