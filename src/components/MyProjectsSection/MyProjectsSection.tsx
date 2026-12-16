import { useProjectFilters } from "../../hooks/useProjectFilters";
import ProjectCard from "./ProjectCard/ProjectCard";
// import FilterControls from "./FilterControls";

export default function MyProjectsSection() {
  const { filteredProjects } = useProjectFilters();

  return (
    <div
      id="projects-overview"
      className="flex pt-10 flex-col gap-20  md:gap-10 place-content-center place-items-center sm:w-[90%]"
    >
      <h1 className="text-5xl">
        My <span className="text-primary-500">Projects</span>
      </h1>
      <p className="text-center  px-4">
        Here is my all projects where you can find my top work
        {/* and also my first */}
        {/* steps when i started coding so you may learn from me if you were */}
        {/* beginner and i added category filters to make the process more easy for */}
        {/* you to find your need in easy way */}
      </p>

      {/* <FilterControls /> */}
      <section className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))
        ) : (
          <p className="p-10 text-xl text-shadow-primary-500">
            No Projects match your current filters
          </p>
        )}
      </section>
    </div>
  );
}
