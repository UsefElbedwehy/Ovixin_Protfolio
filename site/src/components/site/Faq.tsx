import { RevealOnScroll } from "@/components/primitives/RevealOnScroll";
import { SectionEyebrow } from "@/components/primitives/SectionEyebrow";
import { AccordionItem } from "@/components/primitives/AccordionItem";
import { fontDisplay } from "@/lib/utils";
import type { Database } from "@/lib/supabase/types";

type FaqItem = Database["public"]["Tables"]["faq_items"]["Row"];

export function Faq({ faqItems }: { faqItems: FaqItem[] }) {
  return (
    <section id="faq" style={{ position: "relative", zIndex: 1, maxWidth: 820, margin: "0 auto", padding: "110px 24px 60px" }}>
      <RevealOnScroll style={{ textAlign: "center", marginBottom: 48 }}>
        <SectionEyebrow label="FAQ" color="#06B6D4" />
        <h2 style={{ fontFamily: fontDisplay, fontWeight: 700, fontSize: 44, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
          Questions, answered.
        </h2>
      </RevealOnScroll>
      <RevealOnScroll style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {faqItems.map((item) => (
          <AccordionItem key={item.id} question={item.question} answer={item.answer} />
        ))}
      </RevealOnScroll>
    </section>
  );
}
