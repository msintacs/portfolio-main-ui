import { useState } from 'react';
import { careerProjectDetails, careerSummaries } from '../../data/career';
import HighlightText from '../common/HighlightText';

export default function CareerSection() {
  const [selectedId, setSelectedId] = useState<string>(
    careerProjectDetails[0].id,
  );
  const selectedProject =
    careerProjectDetails.find((p) => p.id === selectedId) ??
    careerProjectDetails[0];

  return (
    <div className="animate-fade-up">
      {/* 1. 경력 요약 타임라인 */}
      <div>
        <h2 className="font-display text-[11px] font-bold tracking-[0.15em] text-accent-muted">
          WORK EXPERIENCE
        </h2>
        <div className="mt-6 space-y-7">
          {careerSummaries.map((item) => (
            <article
              key={item.company}
              className="grid grid-cols-1 gap-2 sm:grid-cols-12 sm:gap-8"
            >
              <div className="flex items-center gap-2.5 self-start pt-0.5 text-[12.5px] text-neutral-500 sm:col-span-3">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    item.isCurrent ? 'bg-accent' : 'bg-neutral-300'
                  }`}
                />
                <span>{item.period}</span>
              </div>
              <div className="sm:col-span-9">
                <div className="flex flex-wrap items-baseline gap-2">
                  <h3 className="text-[15px] font-bold text-neutral-900">
                    {item.company}
                  </h3>
                  <span className="text-[12.5px] text-neutral-500">
                    {item.role}
                  </span>
                </div>
                <ul className="mt-2 space-y-1 text-[13px] text-neutral-600">
                  {item.highlights.map((line, idx) => (
                    <li key={idx} className="leading-6">
                      · {line}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 2. 주요 프로젝트 상세 (좌측 인덱스 목록 + 우측 상세 뷰) */}
      <div className="mt-10 border-t border-neutral-200 pt-10">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-[11px] font-bold tracking-[0.15em] text-accent-muted">
            KEY PROJECTS DETAIL
          </h2>
          <span className="text-[11px] text-neutral-400">
            항목을 선택해 상세 내용을 확인하세요
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 좌측: 01~06 프로젝트 선택 리스트 */}
          <div className="space-y-1 lg:col-span-4">
            {careerProjectDetails.map((project) => {
              const isSelected = project.id === selectedProject.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedId(project.id)}
                  className={`flex w-full cursor-pointer items-start gap-3 border-l-2 px-3.5 py-3 text-left transition ${
                    isSelected
                      ? 'border-accent bg-accent-soft text-accent'
                      : 'border-transparent text-neutral-500 hover:border-neutral-300 hover:text-neutral-800'
                  }`}
                >
                  <span className="font-display pt-0.5 text-xs font-bold">
                    {project.id}
                  </span>
                  <div className="min-w-0">
                    <p
                      className={`text-[13px] leading-snug ${
                        isSelected ? 'font-semibold' : 'font-medium'
                      }`}
                    >
                      {project.title}
                    </p>
                    <p className="mt-1 text-[11.5px] text-neutral-400">
                      {project.period}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 우측: 선택된 프로젝트 상세 내용 */}
          <article
            key={selectedProject.id}
            className="animate-fade-up space-y-6 border-t border-neutral-200 pt-6 lg:col-span-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[17px] font-bold text-neutral-900">
                  {selectedProject.title}
                </h3>
                <span className="text-xs text-neutral-400">
                  {selectedProject.period}
                </span>
              </div>
              {selectedProject.role && (
                <p className="mt-1.5 text-xs text-neutral-500">
                  역할 · {selectedProject.role}
                </p>
              )}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {selectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="bg-accent-soft px-2.5 py-0.5 text-[11.5px] font-medium text-accent"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-[13.5px] leading-7 text-neutral-700">
              {selectedProject.overview}
            </p>

            <div>
              <h4 className="text-[11.5px] font-semibold tracking-wide text-accent-muted">
                수행 내용
              </h4>
              <ul className="mt-2 space-y-2 text-[13px] leading-6 text-neutral-600">
                {selectedProject.tasks.map((task, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="text-accent-muted/50">—</span>
                    <span>
                      <HighlightText text={task} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-neutral-100 pt-4">
              <h4 className="text-[11.5px] font-semibold tracking-wide text-accent-muted">
                결과
              </h4>
              <p className="mt-2 text-[13px] leading-6 text-neutral-600">
                <HighlightText text={selectedProject.result} />
              </p>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
