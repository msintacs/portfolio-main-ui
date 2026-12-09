import { profileData } from '../../data/profile';

export default function ProfileSection() {
  return (
    <div className="animate-fade-up space-y-8">
      {/* 1. 오프닝 헤드라인 */}
      <div>
        <h2 className="font-display text-[11px] font-bold tracking-[0.15em] text-accent-muted">
          PROFILE
        </h2>
        <p className="mt-3 text-[20px] font-bold leading-snug tracking-tight text-neutral-950">
          {profileData.headline}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-neutral-500">
          <a
            href={`mailto:${profileData.email}`}
            className="transition hover:text-accent hover:underline"
          >
            {profileData.email}
          </a>
          <span className="text-neutral-300">·</span>
          <a
            href={profileData.github}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-accent hover:underline"
          >
            {profileData.githubLabel}
          </a>
        </div>
      </div>

      {/* 2. 소제목 + 사실 근거 3블록 */}
      <div className="space-y-5">
        {profileData.introBlocks.map((block) => (
          <div key={block.title} className="space-y-1">
            <p className="text-[14px] font-semibold tracking-tight text-accent">
              {block.title}
            </p>
            <p className="text-[13.5px] leading-6 text-neutral-600">
              {block.body}
            </p>
          </div>
        ))}

        {/* 핵심 키워드 */}
        <div className="flex flex-wrap gap-2 pt-2">
          {profileData.summaryKeywords.map((keyword) => (
            <span
              key={keyword}
              className="bg-accent-soft px-2.5 py-1 text-[11px] font-medium text-accent"
            >
              {keyword}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
