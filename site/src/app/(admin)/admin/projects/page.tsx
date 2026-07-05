import { createClient } from "@/lib/supabase/server";
import { ProjectEditor } from "./ProjectEditor";
import { fontDisplay } from "@/lib/utils";

export default async function ProjectsPage() {
  const supabase = await createClient();
  const { data: projects } = await supabase.from("featured_projects").select("*").order("order_index");
  const { data: metrics } = await supabase.from("featured_project_metrics").select("*").order("order_index");

  return (
    <div>
      <h1 style={{ fontFamily: fontDisplay, fontSize: 24, fontWeight: 700, marginBottom: 20 }}>Featured Projects</h1>
      {(projects ?? []).map((project) => (
        <ProjectEditor
          key={project.id}
          project={project}
          metrics={(metrics ?? []).filter((m) => m.project_id === project.id)}
        />
      ))}
    </div>
  );
}
