import { createRoute } from "honox/factory";
import { ProjectCard } from "../../components/project-card";
import { getAllProjects } from "../../utils/projects";
import { url } from "../../utils/url";

export default createRoute(async (c) => {
  const projects = await getAllProjects();
  const groups = [
    ["professional", "Professional & Client Work"],
    ["research", "Research & Interoperability"],
    ["independent", "Independent Projects"],
  ] as const;

  return c.render(
    <main>
      <title>Projects — Fred Hong</title>
      <meta
        name="description"
        content="Full-stack, frontend, and FHIR interoperability case studies by Fred Hong."
      />
      <div className="py-8">
        <nav className="mb-8">
          <a
            className="link link-hover text-base-content/60 text-sm"
            href={url("/")}
          >
            ← Back to home
          </a>
        </nav>

        <header className="mb-10 max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Projects
          </h1>
          <p className="text-base-content/70 mt-4 text-lg">
            Selected engineering work across full-stack products, frontend
            systems, healthcare interoperability, security, and AI applications.
          </p>
        </header>

        {projects.length > 0 ? (
          <div className="space-y-12">
            {groups.map(([group, label]) => {
              const entries = projects.filter(
                (project) => project.group === group
              );
              return entries.length > 0 ? (
                <section key={group} aria-label={label}>
                  <h2 className="mb-4 text-2xl font-semibold">{label}</h2>
                  <div className="space-y-3">
                    {entries.map((project) => (
                      <ProjectCard key={project.slug} {...project} />
                    ))}
                  </div>
                </section>
              ) : null;
            })}
          </div>
        ) : (
          <div className="alert">
            <span>Project case studies are being prepared.</span>
          </div>
        )}
      </div>
    </main>
  );
});
