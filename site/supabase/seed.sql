-- Seed data mirroring the placeholder content currently hardcoded in the
-- Next.js components. Running this after the init migration gives the admin
-- dashboard something to edit and lets task 6 (swap to live reads) render
-- pixel-identical output to the static version.

-- capabilities
insert into capabilities (title, description, icon_key, accent, order_index) values
('Mobile Apps', 'Native iOS & Android. Swift, SwiftUI, Kotlin. Buttery, App-Store-ready.', 'mobile', '#4F46E5', 0),
('Backend Systems', 'Scalable APIs, auth, and data layers built to handle real traffic.', 'backend', '#06B6D4', 1),
('Dashboards', 'Admin panels & analytics that turn raw data into decisions.', 'dashboard', '#10B981', 2),
('Cloud Infrastructure', 'AWS, Docker, CI/CD pipelines. Ship confidently, scale automatically.', 'cloud', '#FFFFFF', 3),
('AI Integrations', 'OpenAI-powered features: chat, search, vision, and smart automation.', 'ai', '#7C3AED', 4),
('Payment Systems', 'Stripe, subscriptions, in-app purchases — secure and PCI-ready.', 'payment', '#635BFF', 5),
('Maps & GPS', 'MapKit & Google Maps. Live location, routing, and geofencing.', 'maps', '#4285F4', 6),
('Notifications', 'Push, in-app, and lifecycle messaging that keeps users coming back.', 'notifications', '#FBBF24', 7);

-- featured_projects
insert into featured_projects (id, name, letter, subtitle, description, tech, accent, mockup_type, app_store_url, google_play_url, case_study_url, align, order_index) values
('11111111-1111-1111-1111-111111111111', 'Lumen', 'L', 'Personal finance · iOS + backend', 'Private-by-design personal finance with real-time account sync. Full encryption, shared backend, native iOS front-end.', array['Swift','Node.js','Stripe'], '#4F46E5', 'finance', '#', null, '#', 'left', 0),
('22222222-2222-2222-2222-222222222222', 'Pulse', 'P', 'Health & fitness · iOS + Android', 'A cross-platform fitness companion with HealthKit & Google Fit sync, AI coaching, and live workout tracking. Shared backend, native front-ends on both platforms.', array['Swift','Kotlin','Firebase','OpenAI'], '#10B981', 'activity_rings', '#', '#', '#', 'right', 1),
('33333333-3333-3333-3333-333333333333', 'Cargo', 'C', 'Logistics · App + Dashboard + Maps', 'A full logistics platform: a driver app with live GPS routing, a real-time ops dashboard, and a backend orchestrating thousands of daily deliveries. End-to-end system, one team.', array['SwiftUI','MapKit','Node.js','AWS','GraphQL'], '#06B6D4', 'dashboard_browser', '#', null, '#', 'left', 2);

-- featured_project_metrics
insert into featured_project_metrics (project_id, label, value, prefix, suffix, color_token, order_index) values
('11111111-1111-1111-1111-111111111111', 'Users', 320, null, 'K', '#4F46E5', 0),
('11111111-1111-1111-1111-111111111111', 'Crash-free', 99, null, '.9%', '#10B981', 1),
('11111111-1111-1111-1111-111111111111', 'API p95', 42, null, 'ms', '#06B6D4', 2),
('22222222-2222-2222-2222-222222222222', 'Downloads', 1, null, '.2M', '#10B981', 0),
('22222222-2222-2222-2222-222222222222', 'Rating', 4, null, '.9★', '#FBBF24', 1),
('22222222-2222-2222-2222-222222222222', 'Scroll', 120, null, 'fps', '#06B6D4', 2),
('33333333-3333-3333-3333-333333333333', 'Deliveries/day', 180, null, 'K', '#06B6D4', 0),
('33333333-3333-3333-3333-333333333333', 'Uptime', 99, null, '.98%', '#10B981', 1),
('33333333-3333-3333-3333-333333333333', 'Fewer calls', 70, null, '%', '#4F46E5', 2);

-- performance_highlights
insert into performance_highlights (title, badge_label, before_value, before_unit, before_bar_percent, after_value, after_unit, after_bar_percent, after_color_from, after_color_to, order_index) values
('API Response Time', '100× faster', '2.0', 's', 100, '20', 'ms', 4, '#10B981', '#06B6D4', 0),
('App Startup Time', '4× faster', '4.8', 's', 100, '1.2', 's', 25, '#4F46E5', '#7C3AED', 1);

-- performance_reductions
insert into performance_reductions (label, display_type, target_value, prefix, suffix, from_value, bar_percent, color_token, note_text, order_index) values
('Memory footprint', 'percent_bar', 45, '−', '%', null, 55, '#10B981', null, 0),
('Network calls', 'percent_bar', 70, '−', '%', null, 30, '#06B6D4', null, 1),
('Battery use', 'percent_bar', 30, '−', '%', null, 70, '#818CF8', null, 2),
('Scrolling FPS', 'fps_arrow', 120, null, ' fps', 45, null, '#10B981', null, 3),
('Bundle size', 'percent_bar', 35, '−', '%', null, 65, '#06B6D4', null, 4),
('Animation smoothness', 'static_note', null, null, null, null, null, null, 'Zero dropped frames', 5);

-- architecture_nodes
insert into architecture_nodes (row_index, title, subtitle, icon_key, accent, width_span, order_index) values
(1, 'iOS App', 'SwiftUI', 'device', '#4F46E5', 'narrow', 0),
(1, 'Android App', 'Kotlin', 'device', '#10B981', 'narrow', 1),
(1, 'Web', 'React', 'device', '#06B6D4', 'narrow', 2),
(2, 'Backend API', 'Node.js · REST & GraphQL · Auth', 'server', '#4F46E5', 'wide', 3),
(3, 'Database', 'PostgreSQL', 'database', '#FFFFFF', 'narrow', 4),
(3, 'Auth', 'JWT · OAuth', 'lock', '#FFFFFF', 'narrow', 5),
(3, 'Cloud', 'AWS · Docker', 'cloud', '#FFFFFF', 'narrow', 6),
(4, 'Dashboard', 'Analytics', 'chart', '#7C3AED', 'narrow', 7),
(4, 'Admin', 'Ops & control', 'shield', '#7C3AED', 'narrow', 8);

-- portfolio_apps
insert into portfolio_apps (name, letter, category, year, description, tech, keywords, bg_gradient_from, bg_gradient_to, icon_gradient_from, icon_gradient_to, order_index) values
('Lumen', 'L', 'iOS', '2025', 'Private-by-design personal finance with real-time sync.', array['SwiftUI','Node.js','Stripe'], 'lumen finance ios swiftui node stripe money budget', '#1a1440', '#0b0b0f', '#4F46E5', '#06B6D4', 0),
('Pulse', 'P', 'Android', '2025', 'Cross-platform fitness tracker with AI coaching.', array['Kotlin','Firebase','OpenAI'], 'pulse fitness health android kotlin firebase openai ai', '#052e2b', '#0b0b0f', '#10B981', '#06B6D4', 1),
('Cargo', 'C', 'iOS', '2024', 'Logistics driver app with live GPS routing.', array['SwiftUI','MapKit','AWS'], 'cargo logistics ios swiftui mapkit maps gps aws delivery', '#06283d', '#0b0b0f', '#06B6D4', '#4F46E5', 2),
('Nimbus', 'N', 'Backend', '2025', 'Multi-tenant API platform with GraphQL gateway.', array['Node.js','GraphQL','PostgreSQL'], 'nimbus backend api graphql node postgresql platform', '#2a1a40', '#0b0b0f', '#7C3AED', '#4F46E5', 3),
('Atlas', 'A', 'Web', '2024', 'Real-time operations dashboard for enterprise fleets.', array['React','GraphQL','Docker'], 'atlas web dashboard react graphql docker ops analytics', '#0a2a2a', '#0b0b0f', '#06B6D4', '#10B981', 4),
('Verse', 'V', 'iOS', '2023', 'Social audio app with spatial playback.', array['Swift','UIKit','Firebase'], 'verse social audio music ios swift uikit firebase', '#3a1030', '#0b0b0f', '#EC4899', '#7C3AED', 5),
('Beacon', 'B', 'Android', '2024', 'Event discovery with geofenced notifications.', array['Kotlin','Google Maps','Firebase'], 'beacon events android kotlin maps geofence notifications', '#1a2a10', '#0b0b0f', '#84CC16', '#10B981', 6),
('Forge', 'F', 'Backend', '2025', 'Auth-as-a-service with OAuth, SSO, and MFA.', array['Node.js','PostgreSQL','Docker'], 'forge backend auth oauth sso mfa node postgresql security', '#2a2010', '#0b0b0f', '#F59E0B', '#EF4444', 7),
('Orbit', 'O', 'iOS', '2023', 'Focus & productivity app with widgets and Watch.', array['SwiftUI','WidgetKit','CloudKit'], 'orbit productivity focus ios swiftui widget watch cloudkit', '#101a3a', '#0b0b0f', '#3B82F6', '#06B6D4', 8);

-- process_steps
insert into process_steps (step_number, title, caption, order_index) values
(1, 'Discovery', 'Goals, users & scope', 0),
(2, 'Planning', 'Architecture & roadmap', 1),
(3, 'Design', 'Prototypes & UX', 2),
(4, 'Development', 'Build the system', 3),
(5, 'Testing', 'QA & performance', 4),
(6, 'Deployment', 'Ship to stores & cloud', 5),
(7, 'Support', 'Monitor & iterate', 6);

-- testimonials
insert into testimonials (quote, author_name, author_role, avatar_gradient_from, avatar_gradient_to, rating, order_index) values
('Nexidia rebuilt our iOS app from scratch and cut startup time by 75%. They think like product owners, not just contractors.', 'Sarah Chen', 'VP Product, Fintrack', '#4F46E5', '#06B6D4', 5, 0),
('They delivered the mobile app, the backend, and the admin dashboard as one seamless system. Two engineers, output of a full team.', 'Marcus Reid', 'Founder, Haulr', '#10B981', '#06B6D4', 5, 1),
('Rock-solid engineering and genuinely beautiful design. Our app now holds a 4.9 rating and crash-free sessions above 99.9%.', 'Priya Nair', 'CEO, Wellbe', '#7C3AED', '#EC4899', 5, 2);

-- founders
insert into founders (name, role_title, bio, skills, tile_gradient_from, tile_gradient_to, order_index) values
('Partner One', 'Mobile Software Engineer / iOS Specialist', 'Builds native iOS apps in Swift, SwiftUI, and UIKit — with many published on the App Store. Handles Android when a project needs it, delivering complete mobile solutions end to end.', array['Swift','SwiftUI','UIKit','Architecture','Performance','App Store'], '#4F46E5', '#06B6D4', 0),
('Partner Two', 'Backend Engineer / Systems & Infrastructure', 'Designs scalable backends, APIs, and cloud infrastructure. Owns authentication, databases, dashboards, and admin systems — the engine room that keeps every product running.', array['Node.js','Databases','Cloud','Infrastructure','APIs','Authentication'], '#10B981', '#06B6D4', 1);

-- faq_items
insert into faq_items (question, answer, order_index) values
('What kind of projects do you take on?', 'Complete digital products — native mobile apps, backends, dashboards, and the cloud infrastructure tying them together. Whether you need a single iOS app or an end-to-end system, we scope it with you.', 0),
('You''re only two people — can you handle a full product?', 'Yes. One of us owns mobile, the other owns backend and infrastructure. Between us we cover the entire stack, which means fewer handoffs, tighter communication, and a product that feels coherent end to end.', 1),
('Do you build for both iOS and Android?', 'Our specialty is native iOS in Swift and SwiftUI, and we build native Android in Kotlin whenever a project calls for it — often sharing a single backend across both.', 2),
('Can you take over an existing app?', 'Absolutely. Many of our best results come from rescuing sluggish or unstable apps — profiling, refactoring, and rebuilding critical paths for dramatic gains in speed and crash-free rates.', 3),
('How do you handle deployment and ongoing support?', 'We ship to the App Store, Google Play, and the cloud with CI/CD pipelines, then monitor performance and iterate. Support and maintenance can continue as a retainer after launch.', 4),
('How do we get started?', 'Send us a note or book a call below. We''ll talk through your goals, sketch an approach, and give you a clear scope and timeline — no obligation.', 5);

-- site_settings singleton already inserted by the init migration (id = 1);
-- update it here with the real placeholder copy used across the hero/footer.
update site_settings set
  hero_apps_shipped_count = 40,
  hero_crash_free_percent = 99.9,
  hero_users_reached_millions = 2,
  contact_email = 'hello@nexidia.dev',
  calendly_url = '#',
  linkedin_url = '#',
  github_url = '#',
  footer_tagline = 'Complete digital products, engineered.',
  nav_cta_label = 'Start a Project',
  availability_pill_text = 'Available for new partnerships · 2026'
where id = 1;
