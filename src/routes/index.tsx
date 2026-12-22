import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/About";
import { Clients } from "@/components/site/Clients";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Industries } from "@/components/site/Industries";
import { Works } from "@/components/site/Works";

const title = "Builder Exhibitions Pvt. Ltd. — Creative Exhibition Stalls";
const description =
  "Builder Exhibitions designs and builds creative stalls for large commercial events, exhibitions and trade shows across pharma, food, glass, electrical, engineering, paper and agriculture.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <About />
        <Industries />
        <Works />
        <Clients />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
