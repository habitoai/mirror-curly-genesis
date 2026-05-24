export function Marquee({ text, items }: { text?: string; items?: string[] }) {
  const list = items ?? Array(8).fill(text ?? "");
  return (
    <div className="overflow-hidden bg-foreground text-primary py-4 border-y-2 border-primary">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...list, ...list].map((t, i) => (
          <span key={i} className="font-display text-2xl sm:text-3xl mx-8 flex items-center gap-8">
            {t}
            <Asterisk />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Asterisk({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`w-5 h-5 inline-block ${className}`} fill="currentColor">
      <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function CurlBlob({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className}>
      <path fill="currentColor" d="M44.7,-67.2C57.5,-58.4,67,-44.8,73.2,-29.8C79.4,-14.8,82.3,1.6,77.8,15.5C73.3,29.4,61.4,40.8,48.4,50.4C35.4,60,21.3,67.8,5.4,71.2C-10.5,74.6,-28.2,73.6,-41.8,65.2C-55.4,56.8,-64.9,41,-70.8,24C-76.7,7,-79,-11.2,-73.4,-26.3C-67.8,-41.4,-54.3,-53.4,-39.5,-62.1C-24.7,-70.8,-8.6,-76.2,5.9,-84.5C20.4,-92.8,31.9,-76,44.7,-67.2Z" transform="translate(100 100)" />
    </svg>
  );
}

export function SectionDivider({ className = "text-primary" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className={`w-full h-6 ${className}`}>
      <path
        fill="currentColor"
        d="M0,20 Q30,0 60,20 T120,20 T180,20 T240,20 T300,20 T360,20 T420,20 T480,20 T540,20 T600,20 T660,20 T720,20 T780,20 T840,20 T900,20 T960,20 T1020,20 T1080,20 T1140,20 T1200,20 L1200,40 L0,40 Z"
      />
    </svg>
  );
}


export function StampBadge({ text }: { text: string }) {
  // circular text badge
  const chars = text.split("");
  return (
    <div className="relative w-32 h-32 sm:w-40 sm:h-40">
      <div className="absolute inset-3 bg-primary rounded-full flex items-center justify-center">
        <Asterisk className="w-8 h-8 text-foreground" />
      </div>
      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full animate-spin-slow text-foreground">
        <defs>
          <path id="circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text fontSize="16" fontFamily="var(--font-display)" fill="currentColor" letterSpacing="3">
          <textPath href="#circle">{chars.join("")}</textPath>
        </text>
      </svg>
    </div>
  );
}
