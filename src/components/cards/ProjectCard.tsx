import { FC } from "react";
import { JSX } from "react";

interface Project {
  title: string;
  description: string;
  tags: string[];
  icon: JSX.Element;
}

interface Props {
  project: Project;
}

const ProjectCard: FC<Props> = ({ project }) => {
  return (
    <div className="group bg-[#232325] rounded-sm px-6 py-5 shadow hover:bg-teal-500/10 transition duration-200 hover:scale-[1.02]">
      <div className="flex items-center gap-4 mb-2 group-hover:text-[#121212] transition-colors">
        <div className="text-3xl group-hover:text-[#121212]">{project.icon}</div>
        <h3 className="text-white font-semibold text-lg group-hover:text-[#121212] transition">
          {project.title}
        </h3>
      </div>
      <p className="text-sm text-gray-400">{project.description}</p>
      <div className="flex flex-wrap gap-2 mt-4">
        {project.tags.map((tag, idx) => (
          <span
            key={idx}
            className="text-xs font-medium text-teal-400 bg-zinc-800 px-2 py-1 rounded-sm"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ProjectCard;
