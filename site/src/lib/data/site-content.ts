import { unstable_cache } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";

const CACHE_TAG = "site-content";

// Every fetch function below is wrapped in unstable_cache with a shared tag.
// Admin server actions call revalidateTag('site-content') after a
// successful write, so edits show up on the public site immediately without
// a redeploy; the 300s revalidate is just a time-based safety net.

export const getCapabilities = unstable_cache(
  async () => {
    const supabase = createPublicClient();
    const { data } = await supabase
      .from("capabilities")
      .select("*")
      .order("order_index");
    return data ?? [];
  },
  ["capabilities"],
  { tags: [CACHE_TAG], revalidate: 300 }
);

export const getFeaturedProjects = unstable_cache(
  async () => {
    const supabase = createPublicClient();
    const { data: projects } = await supabase
      .from("featured_projects")
      .select("*")
      .order("order_index");
    const { data: metrics } = await supabase
      .from("featured_project_metrics")
      .select("*")
      .order("order_index");

    return (projects ?? []).map((project) => ({
      ...project,
      metrics: (metrics ?? []).filter((m) => m.project_id === project.id),
    }));
  },
  ["featured-projects"],
  { tags: [CACHE_TAG], revalidate: 300 }
);

export const getPerformanceHighlights = unstable_cache(
  async () => {
    const supabase = createPublicClient();
    const { data } = await supabase
      .from("performance_highlights")
      .select("*")
      .order("order_index");
    return data ?? [];
  },
  ["performance-highlights"],
  { tags: [CACHE_TAG], revalidate: 300 }
);

export const getPerformanceReductions = unstable_cache(
  async () => {
    const supabase = createPublicClient();
    const { data } = await supabase
      .from("performance_reductions")
      .select("*")
      .order("order_index");
    return data ?? [];
  },
  ["performance-reductions"],
  { tags: [CACHE_TAG], revalidate: 300 }
);

export const getArchitectureNodes = unstable_cache(
  async () => {
    const supabase = createPublicClient();
    const { data } = await supabase
      .from("architecture_nodes")
      .select("*")
      .order("row_index")
      .order("order_index");
    return data ?? [];
  },
  ["architecture-nodes"],
  { tags: [CACHE_TAG], revalidate: 300 }
);

export const getPortfolioApps = unstable_cache(
  async () => {
    const supabase = createPublicClient();
    const { data } = await supabase
      .from("portfolio_apps")
      .select("*")
      .order("order_index");
    return data ?? [];
  },
  ["portfolio-apps"],
  { tags: [CACHE_TAG], revalidate: 300 }
);

export const getProcessSteps = unstable_cache(
  async () => {
    const supabase = createPublicClient();
    const { data } = await supabase
      .from("process_steps")
      .select("*")
      .order("order_index");
    return data ?? [];
  },
  ["process-steps"],
  { tags: [CACHE_TAG], revalidate: 300 }
);

export const getTestimonials = unstable_cache(
  async () => {
    const supabase = createPublicClient();
    const { data } = await supabase
      .from("testimonials")
      .select("*")
      .order("order_index");
    return data ?? [];
  },
  ["testimonials"],
  { tags: [CACHE_TAG], revalidate: 300 }
);

export const getFounders = unstable_cache(
  async () => {
    const supabase = createPublicClient();
    const { data } = await supabase
      .from("founders")
      .select("*")
      .order("order_index");
    return data ?? [];
  },
  ["founders"],
  { tags: [CACHE_TAG], revalidate: 300 }
);

export const getFaqItems = unstable_cache(
  async () => {
    const supabase = createPublicClient();
    const { data } = await supabase
      .from("faq_items")
      .select("*")
      .order("order_index");
    return data ?? [];
  },
  ["faq-items"],
  { tags: [CACHE_TAG], revalidate: 300 }
);

export const getSiteSettings = unstable_cache(
  async () => {
    const supabase = createPublicClient();
    const { data } = await supabase
      .from("site_settings")
      .select("*")
      .eq("id", 1)
      .single();
    return data;
  },
  ["site-settings"],
  { tags: [CACHE_TAG], revalidate: 300 }
);
