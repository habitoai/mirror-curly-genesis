import { Asterisk, CurlBlob, SectionDivider } from "./Decor";

export function PageBanner({ title, eyebrow, children }: { title: string; eyebrow?: string; children?: React.ReactNode }) {
  return (
    <section className="relative bg-primary py-20 px-6 text-center overflow-hidden">
      <div className="absolute inset-0 bg-grain opacity-40" />
      <CurlBlob className="absolute -left-20 -top-16 w-72 h-72 text-foreground/5 animate-blob" />
      <CurlBlob className="absolute -right-24 -bottom-20 w-80 h-80 text-foreground/5 animate-blob" />
      <div className="relative">
        {eyebrow && (
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.4em] mb-3">
            <span className="h-px w-6 bg-foreground" /> {eyebrow} <span className="h-px w-6 bg-foreground" />
          </span>
        )}
        <h1 className="font-display text-5xl sm:text-7xl italic">{title}</h1>
        <div className="mt-4 flex justify-center"><Asterisk className="w-5 h-5" /></div>
        {children}
      </div>
      <div className="absolute bottom-0 left-0 right-0 rotate-180">
        <SectionDivider className="text-background" />
      </div>

    </section>
  );
}
