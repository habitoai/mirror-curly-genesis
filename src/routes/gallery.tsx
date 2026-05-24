import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/PageBanner";


const images = [
  "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/d4e1f6a4-271d-4d21-8eb1-6ea34301b5ca/Screen+Shot+2021-12-25+at+11.53.59+PM.png",
  "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/54821122-d1af-4b41-9289-dfbb860d838a/Screen+Shot+2021-12-07+at+9.54.16+AM.png",
  "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/ed15387e-75ab-403d-b913-6ce38103296e/Screen+Shot+2021-12-07+at+9.53.13+AM.png",
  "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/b1365c11-4a28-48d1-83b1-1181f4f491d0/Screen+Shot+2021-12-07+at+9.52.59+AM.png",
  "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/9e918731-f63c-4820-bc8c-b576beef60fb/Screen+Shot+2021-12-07+at+9.52.06+AM.png",
  "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/49cc4dce-7203-4799-9664-e5de1b189a62/Screen+Shot+2021-12-07+at+12.40.32+PM.png",
  "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/1f35b6e6-0fd4-45c9-8f97-192dcf9c5e8f/Screen+Shot+2021-12-07+at+12.40.25+PM.png",
  "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/e82fdda1-e384-4824-832e-02fed49b8e8d/Screen+Shot+2021-12-07+at+9.54.28+AM.png",
  "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/4fbe3cfa-8f17-4d73-a08a-2ea11d48822a/Screen+Shot+2021-12-07+at+12.40.16+PM.png",
  "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/5c791b7e-52c9-48d4-b658-cd7a9f2b36cf/Screen+Shot+2021-12-07+at+12.40.07+PM.png",
  "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/d855473c-1cb6-4357-8c96-dd028facfb7b/Screen+Shot+2021-12-07+at+12.39.55+PM.png",
  "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/416d795e-27a3-4823-ad2c-b7cf86438955/Screen+Shot+2021-12-25+at+11.55.05+PM.png",
  "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/88f3cc0b-8c85-4676-8c7c-7932b8d22d19/Screen+Shot+2021-12-07+at+12.39.36+PM.png",
  "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/02891883-c09c-4d2c-86a4-3e8575b25fe5/Screen+Shot+2021-12-07+at+12.39.21+PM.png",
  "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/61f051f9-305a-4d47-bc08-848dc74c6dac/Screen+Shot+2021-12-07+at+12.39.05+PM.png",
  "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/db5b71c6-e328-4a8d-9471-5e922383191e/Screen+Shot+2021-12-25+at+11.55.20+PM.png",
  "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/7cb967ce-bc26-46c0-852a-bf5539b660a7/Screen+Shot+2021-12-25+at+11.55.13+PM.png",
  "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/536a3945-7a5a-49fe-a949-a02ca76e7e86/Screen+Shot+2021-12-25+at+11.54.56+PM.png",
  "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/e9431419-3d12-4c73-bddd-d9f3a3cfde2f/Screen+Shot+2021-12-25+at+11.54.43+PM.png",
  "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/ebb48414-6c2e-46aa-9ca9-f5cd3a2c45bb/Screen+Shot+2021-12-25+at+11.54.35+PM.png",
  "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/9d2eb583-1b72-41a7-8131-540c6bf5147c/Screen+Shot+2021-12-25+at+11.54.25+PM.png",
  "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/45f36b1a-3055-4a89-a639-c6a1dd7c86b8/Screen+Shot+2021-12-25+at+11.54.16+PM.png",
  "https://images.squarespace-cdn.com/content/v1/619d37908df1a4495baac08e/5cbef12d-be0d-4f96-8245-07ad15c02667/Screen+Shot+2021-12-25+at+11.54.08+PM.png",
];

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Curly Coily Bella Mia" },
      { name: "description", content: "A gallery of curls, coils and styles by Tessa at Curly Coily Bella Mia." },
      { property: "og:title", content: "Gallery — Curly Coily Bella Mia" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: Gallery,
});

function Gallery() {
  return (
    <>
      <PageBanner title="Gallery" eyebrow="Curls in the Wild" />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {images.map((src, i) => (
            <a key={src} href={src} target="_blank" rel="noreferrer" className={`relative block overflow-hidden bg-secondary group ${i % 5 === 0 ? "md:row-span-2 md:col-span-1" : ""}`}>
              <img
                src={src}
                alt={`Curly hair style ${i + 1}`}
                loading="lazy"
                className="w-full h-full aspect-square object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors flex items-end p-3">
                <span className="text-primary text-xs uppercase tracking-widest font-semibold opacity-0 group-hover:opacity-100 transition-opacity">View ↗</span>
              </div>
            </a>
          ))}
        </div>

      </section>
    </>
  );
}
