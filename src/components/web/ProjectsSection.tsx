import { personalProjects } from '../../data/projects';

export default function ProjectsSection() {
  return (
    <div className="animate-fade-up">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-[11px] font-bold tracking-[0.15em] text-accent-muted">
          PERSONAL PROJECTS HUB
        </h2>
        <p className="text-[11px] text-neutral-400">
          독립 저장소 · Nginx 서브도메인으로 연결되는 개인 프로젝트
        </p>
      </div>

      <div className="mt-6 space-y-10">
        {personalProjects.map((project) => (
          <article
            key={project.id}
            className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:gap-8"
          >
            <div className="sm:col-span-4">
              <div className="flex items-center gap-2.5">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    project.status === 'live'
                      ? 'bg-accent'
                      : 'bg-neutral-300'
                  }`}
                />
                <span className="font-display text-[11px] font-bold tracking-wider text-accent-muted uppercase">
                  {project.status === 'live' ? 'LIVE' : 'IN PROGRESS'}
                </span>
              </div>
              <h3 className="mt-2 text-[15px] font-bold text-neutral-900">
                {project.title}
              </h3>
              <p className="mt-1 text-xs text-neutral-500">
                {project.subtitle}
              </p>
            </div>

            <div className="space-y-4 sm:col-span-8">
              <p className="text-[13px] leading-6 text-neutral-600">
                {project.description}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="bg-accent-soft px-2.5 py-0.5 text-[11.5px] font-medium text-accent"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 text-xs font-medium">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-neutral-500 transition hover:text-neutral-950 hover:underline"
                    >
                      GitHub ↗
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-neutral-900 underline underline-offset-4 transition hover:text-neutral-600"
                    >
                      서비스 열기 ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
