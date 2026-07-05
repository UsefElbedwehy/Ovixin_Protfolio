// Minimal hand-written Supabase Database type. Every table gets Row (exact
// shape), Insert (all fields optional — matches Postgres defaults), and
// Update (Partial<Row>), which is enough for supabase-js to type `.from()`
// calls without generating a full CLI schema dump.
type Table<Row> = {
  Row: Row;
  Insert: Partial<Row>;
  Update: Partial<Row>;
  Relationships: [];
};

export type Database = {
  public: {
    Tables: {
      capabilities: Table<{
        id: string;
        title: string;
        description: string;
        icon_key: string;
        accent: string;
        order_index: number;
        is_published: boolean;
      }>;
      featured_projects: Table<{
        id: string;
        name: string;
        letter: string;
        subtitle: string;
        description: string;
        tech: string[];
        accent: string;
        mockup_type: string;
        app_store_url: string | null;
        google_play_url: string | null;
        case_study_url: string | null;
        align: "left" | "right";
        order_index: number;
        is_published: boolean;
      }>;
      featured_project_metrics: Table<{
        id: string;
        project_id: string;
        label: string;
        value: number;
        prefix: string | null;
        suffix: string | null;
        color_token: string;
        order_index: number;
      }>;
      performance_highlights: Table<{
        id: string;
        title: string;
        badge_label: string;
        before_value: string;
        before_unit: string;
        before_bar_percent: number;
        after_value: string;
        after_unit: string;
        after_bar_percent: number;
        after_color_from: string;
        after_color_to: string;
        order_index: number;
        is_published: boolean;
      }>;
      performance_reductions: Table<{
        id: string;
        label: string;
        display_type: "percent_bar" | "fps_arrow" | "static_note";
        target_value: number | null;
        prefix: string | null;
        suffix: string | null;
        from_value: number | null;
        bar_percent: number | null;
        color_token: string | null;
        note_text: string | null;
        order_index: number;
        is_published: boolean;
      }>;
      architecture_nodes: Table<{
        id: string;
        row_index: number;
        title: string;
        subtitle: string;
        icon_key: string;
        accent: string;
        width_span: "narrow" | "wide";
        order_index: number;
        is_published: boolean;
      }>;
      portfolio_apps: Table<{
        id: string;
        name: string;
        letter: string;
        category: "iOS" | "Android" | "Backend" | "Web";
        year: string;
        description: string;
        tech: string[];
        keywords: string;
        bg_gradient_from: string;
        bg_gradient_to: string;
        icon_gradient_from: string;
        icon_gradient_to: string;
        app_store_url: string | null;
        website_url: string | null;
        order_index: number;
        is_published: boolean;
      }>;
      process_steps: Table<{
        id: string;
        step_number: number;
        title: string;
        caption: string;
        order_index: number;
        is_published: boolean;
      }>;
      testimonials: Table<{
        id: string;
        quote: string;
        author_name: string;
        author_role: string;
        avatar_gradient_from: string | null;
        avatar_gradient_to: string | null;
        avatar_url: string | null;
        rating: number;
        order_index: number;
        is_published: boolean;
      }>;
      founders: Table<{
        id: string;
        name: string;
        role_title: string;
        bio: string;
        skills: string[];
        photo_url: string | null;
        tile_gradient_from: string;
        tile_gradient_to: string;
        order_index: number;
        is_published: boolean;
      }>;
      faq_items: Table<{
        id: string;
        question: string;
        answer: string;
        order_index: number;
        is_published: boolean;
      }>;
      site_settings: Table<{
        id: number;
        hero_apps_shipped_count: number;
        hero_crash_free_percent: number;
        hero_users_reached_millions: number;
        contact_email: string;
        calendly_url: string | null;
        linkedin_url: string | null;
        github_url: string | null;
        footer_tagline: string;
        nav_cta_label: string;
        availability_pill_text: string;
      }>;
      contact_submissions: Table<{
        id: string;
        name: string;
        email: string;
        project_type: string;
        message: string;
        created_at: string;
      }>;
      admin_users: Table<{ email: string }>;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
};
