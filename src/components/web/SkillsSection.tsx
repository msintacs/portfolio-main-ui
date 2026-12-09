import { coreCapabilities, skillGroups } from '../../data/skills';

export default function SkillsSection() {
  return (
    <div className="animate-fade-up">
      {/* 1. Core Capabilities (불필요한 개별 선 제거) */}
      <div>
        <h2 className="font-display text-[11px] font-bold tracking-[0.15em] text-accent-muted">
          CORE CAPABILITIES
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-x-12 gap-y-7 sm:grid-cols-2">
          {coreCapabilities.map((item, idx) => (
            <div key={item.title}>
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-[11px] font-bold text-accent">
                  0{idx + 1}
                </span>
                <h3 className="text-[13.5px] font-semibold text-neutral-900">
                  {item.title}
                </h3>
              </div>
              <p className="mt-1.5 pl-6 text-[13px] leading-6 text-neutral-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Technical Stack */}
      <div className="mt-10 border-t border-neutral-200 pt-10">
        <h2 className="font-display text-[11px] font-bold tracking-[0.15em] text-accent-muted">
          TECHNICAL STACK
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-y-5 sm:grid-cols-2 sm:gap-x-12">
          {skillGroups.map((group) => (
            <div key={group.category} className="flex flex-col gap-2">
              <h3 className="text-[11.5px] font-medium text-neutral-500">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="bg-accent-soft px-2.5 py-1 text-[11.5px] font-medium text-accent"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
