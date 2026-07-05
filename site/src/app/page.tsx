import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { TechMarquee } from "@/components/site/TechMarquee";
import { Capabilities } from "@/components/site/Capabilities";
import { FeaturedProjects } from "@/components/site/FeaturedProjects";
import { Performance } from "@/components/site/Performance";
import { Architecture } from "@/components/site/Architecture";
import { PortfolioGrid } from "@/components/site/PortfolioGrid";
import { ProcessTimeline } from "@/components/site/ProcessTimeline";
import { Testimonials } from "@/components/site/Testimonials";
import { AboutFounders } from "@/components/site/AboutFounders";
import { Faq } from "@/components/site/Faq";
import { ContactFooter } from "@/components/site/ContactFooter";
import {
  getCapabilities,
  getFeaturedProjects,
  getPerformanceHighlights,
  getPerformanceReductions,
  getArchitectureNodes,
  getPortfolioApps,
  getProcessSteps,
  getTestimonials,
  getFounders,
  getFaqItems,
  getSiteSettings,
} from "@/lib/data/site-content";

export const revalidate = 300;

export default async function Home() {
  const [
    capabilities,
    projects,
    highlights,
    reductions,
    architectureNodes,
    portfolioApps,
    processSteps,
    testimonials,
    founders,
    faqItems,
    settings,
  ] = await Promise.all([
    getCapabilities(),
    getFeaturedProjects(),
    getPerformanceHighlights(),
    getPerformanceReductions(),
    getArchitectureNodes(),
    getPortfolioApps(),
    getProcessSteps(),
    getTestimonials(),
    getFounders(),
    getFaqItems(),
    getSiteSettings(),
  ]);

  if (!settings) {
    throw new Error("site_settings row is missing — run supabase/seed.sql against the linked project.");
  }

  return (
    <div style={{ position: "relative", width: "100%", overflow: "hidden" }}>
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div
          className="animate-pulse-glow"
          style={{
            position: "absolute",
            top: "-15%",
            left: "50%",
            transform: "translateX(-50%)",
            width: 900,
            height: 900,
            background: "radial-gradient(circle,rgba(79,70,229,0.22),transparent 60%)",
            filter: "blur(40px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "30%",
            right: "-10%",
            width: 600,
            height: 600,
            background: "radial-gradient(circle,rgba(6,182,212,0.14),transparent 60%)",
            filter: "blur(40px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "70%",
            left: "-8%",
            width: 600,
            height: 600,
            background: "radial-gradient(circle,rgba(16,185,129,0.12),transparent 60%)",
            filter: "blur(40px)",
          }}
        />
      </div>

      <Nav ctaLabel={settings.nav_cta_label} />
      <Hero settings={settings} />
      <TechMarquee />
      <Capabilities capabilities={capabilities} />
      <FeaturedProjects projects={projects} />
      <Performance highlights={highlights} reductions={reductions} />
      <Architecture nodes={architectureNodes} />
      <PortfolioGrid apps={portfolioApps} />
      <ProcessTimeline steps={processSteps} />
      <Testimonials testimonials={testimonials} />
      <AboutFounders founders={founders} />
      <Faq faqItems={faqItems} />
      <ContactFooter settings={settings} />
    </div>
  );
}
