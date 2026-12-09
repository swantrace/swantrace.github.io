import { createRoute } from "honox/factory";
import { HeroSection } from "../components/hero-section";
import { ProjectsSection } from "../components/projects-section";
import { RecentBlogPostsSection } from "../components/recent-blog-posts-section";
import { getSelectedPosts } from "../utils/posts";
import { getAllProjects } from "../utils/projects";

export default createRoute(async (c) => {
  // Curate representative technical writing
  const recentPosts = getSelectedPosts();

  // Load projects using the utility function
  const projects = (await getAllProjects()).filter(
    (project) => project.featured
  );

  return c.render(
    <>
      <title>Fred Hong — Full Stack Software Engineer</title>
      <meta
        name="description"
        content="Fred Hong is a full stack software engineer working with TypeScript, React, Node.js, healthcare interoperability and application integration."
      />
      <main>
        <HeroSection />
        {projects.length > 0 ? <ProjectsSection projects={projects} /> : null}
        <RecentBlogPostsSection posts={recentPosts} />
      </main>
    </>
  );
});
