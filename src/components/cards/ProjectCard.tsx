import Image from "next/image";
import Link from "next/link";
import type { ProjectCardItem } from "@/components/projects/ProjectsGrid";

const TINT_CLASSES = [
  "vercel-bezel-lime",
  "vercel-bezel-cyan",
  "vercel-bezel-silver",
] as const;

type ProjectCardProps = {
  project: ProjectCardItem;
  index?: number;
  priority?: boolean;
};

export default function ProjectCard({
  project,
  index = 0,
  priority = false,
}: ProjectCardProps) {
  const tint = TINT_CLASSES[index % TINT_CLASSES.length];
  const primaryTag = project.tags[0] ?? "Engineering";
  const secondaryTag = project.tags[1] ?? "Case Study";

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group vercel-bezel ${tint} flex flex-col p-2.5 pb-3.5 rounded-[20px] text-left w-full h-full overflow-hidden`}
    >
      <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-surface border border-white/[0.08]">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            width={800}
            height={450}
            priority={priority}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full vercel-art-grid grid place-items-center px-4 text-center">
            <span className="font-mono text-xs text-foreground-muted">
              /{project.slug}
            </span>
          </div>
        )}
      </div>

      <div className="pt-3.5 px-1.5 pb-0.5 grid gap-1 mt-auto min-w-0">
        <div className="flex items-baseline justify-between gap-2 min-w-0">
          <h3 className="min-w-0 flex-1 text-[0.95rem] font-semibold text-white tracking-[-0.015em] group-hover:text-[#c1ff72] transition-colors truncate">
            {project.title}
          </h3>
          <span className="min-w-0 max-w-[42%] font-mono text-[0.72rem] text-foreground-muted truncate text-right">
            /{project.slug}
          </span>
        </div>
        <div className="flex items-baseline justify-between gap-2 min-w-0 text-[0.8rem] text-foreground-secondary">
          <span className="min-w-0 flex-1 truncate">{primaryTag}</span>
          <span className="min-w-0 max-w-[48%] truncate text-right">
            {secondaryTag}
          </span>
        </div>
      </div>
    </Link>
  );
}
