import React from "react";
import { FaStar } from "react-icons/fa6";
import { useProjectFilters } from "../../../hooks/useProjectFilters";
import SkillsAndTechnologies from "./components/SkillsAndTechnologies";
import type { Project } from "../../../types/Project";
import RatingSection from "./components/RatingSection";

export default function ProjectCard({ project }: { project: Project }) {
  const { setExpandedProjectId, expandedProjectId } = useProjectFilters();

  const primaryLink =
    project.liveUrl && project.liveUrl.trim() !== ""
      ? project.liveUrl
      : project.githubUrl;

  return (
    <div className="p-5 px-0 border-2 border-primary-500 rounded-tr-none h-full rounded-3xl w-full md:hover:scale-105 transition-transform duration-500 hover:shadow-[0_4px_12px_rgba(0.8,0.8,0.8,0.6)] shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
      <div className="relative">
        <div className="w-full h-[20px] rounded-tr-3xl rounded-tl-3xl bg-primary-500/70  absolute -top-5 left-0"></div>
        <a href={primaryLink}>
          <img
            src={project.image}
            alt={`${project.name}-project`}
            className=" z-5 bg-light-500 dark:bg-dark-400 w-full h-[200px] sm:h-[300px] "
            //  loading='lazy' decoding='async'
          />
        </a>
        <div className="absolute right-0 p-4 pl-6 font-bold text-light-500 rounded-bl-full bg-primary-500 text-sm sm:text-base -top-5">
          {project.year}
        </div>
        <div
          className={`absolute left-0 px-6 py-2 font-bold  rounded-tr-xl text-sm sm:text-base rounded-br-xl ${project.status == "Completed" ? "bg-primary-400 text-dark-500" : project.status == "Building..." ? "bg-green-400 text-dark-500" : "bg-secondary-500 text-light-500"} bottom-7`}
        >
          {project.status}
        </div>
      </div>
      <div className="flex flex-col flex-wrap gap-2 px-4 py-5 md:px-7">
        <h3 className="text-xl font-bold">
          {project.tag}:{" "}
          <span className="text-primary-500">{project.name}</span>
        </h3>
        <RatingSection project={project} />
        <p
          className={`${expandedProjectId === project.id ? "" : "line-clamp-3"} overflow-hidden pt-2 text-sm text-pretty`}
        >
          {project.description}
        </p>
        <button
          onClick={(e) => {
            setExpandedProjectId((expandedProjectId) =>
              expandedProjectId === project.id ? null : project.id,
            );
          }}
          className="text-secondary-500 text-start text-sm"
        >
          {expandedProjectId === project.id ? "Read less" : "Read more"}
        </button>
        <SkillsAndTechnologies project={project} />
      </div>
    </div>
  );
}
