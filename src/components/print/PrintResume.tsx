import { useState } from 'react';
import { careerProjectDetails, careerSummaries } from '../../data/career';
import { profileData } from '../../data/profile';
import { coreCapabilities, skillGroups } from '../../data/skills';
import HighlightText from '../common/HighlightText';

/**
 * 숨겨진 PDF 출력 전용 뷰 (/print)
 * - 웹 포트폴리오(/)와 동일한 미니멀 타이포그래피 톤의 1단 에디토리얼 레이아웃
 * - Page 1: 이력서 (헤더 · Profile · Core Capabilities · Work Experience · Skills · Education/Cert)
 * - Page 2~3: 주요 프로젝트 상세 (01~06, 중복 요약 페이지 제거)
 */
export default function PrintResume() {
  // 개인정보 보호를 위해 전화번호는 코드·Git에 저장하지 않고 인쇄 직전에만 임시 입력
  const [tempPhone, setTempPhone] = useState('');

  return (
    <div className="min-h-screen bg-neutral-100 py-8 text-neutral-900 print:bg-white print:py-0">
      {/* 화면에서만 보이는 인쇄 도우미 바 (PDF 출력 시 자동 숨김) */}
      <div className="mx-auto mb-6 flex max-w-[210mm] flex-wrap items-center justify-between gap-3 px-4 print:hidden">
        <a
          href="/"
          className="text-xs text-neutral-500 transition hover:text-neutral-900"
        >
          ← 웹 포트폴리오로 돌아가기
        </a>
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            value={tempPhone}
            onChange={(e) => setTempPhone(e.target.value)}
            placeholder="전화번호 (인쇄 시에만 표시)"
            className="w-44 border border-neutral-300 bg-white px-2.5 py-1.5 text-xs text-neutral-800 placeholder:text-neutral-400 focus:border-accent focus:outline-none"
          />
          <button
            type="button"
            onClick={() => window.print()}
            className="cursor-pointer bg-accent px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90"
          >
            PDF 저장 / 인쇄
          </button>
        </div>
      </div>

      {/* A4 문서 본체 */}
      <div className="mx-auto max-w-[210mm] bg-white px-12 py-11 shadow-sm print:max-w-none print:px-0 print:py-0 print:shadow-none">
        {/* ==================== PAGE 1: 이력서 ==================== */}
        <section>
          {/* 상단 풀-폭 헤더 */}
          <header className="flex items-end justify-between border-b border-accent pb-4">
            <div>
              <h1 className="text-[26px] font-bold tracking-[0.22em] text-neutral-950">
                {profileData.name}
              </h1>
              <p className="mt-1 text-xs font-medium text-accent-muted">
                {profileData.role}
              </p>
            </div>
            <div className="space-y-0.5 text-right text-[11px] leading-4 text-neutral-600">
              {tempPhone.trim() && <p>{tempPhone.trim()}</p>}
              <p>{profileData.email}</p>
              <p>{profileData.githubLabel}</p>
            </div>
          </header>

          {/* 1. PROFILE */}
          <div className="mt-6">
            <h2 className="font-display text-[10px] font-bold tracking-[0.16em] text-accent-muted">
              PROFILE
            </h2>
            <p className="mt-2 text-[14px] font-bold leading-snug text-neutral-950">
              {profileData.headline}
            </p>
            <p className="mt-2 text-[11.5px] leading-[1.65] text-neutral-600">
              {profileData.intro}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {profileData.summaryKeywords.map((keyword) => (
                <span
                  key={keyword}
                  className="bg-accent-soft px-2 py-0.5 text-[10px] font-medium text-accent"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>

          {/* 2. CORE CAPABILITIES */}
          <div className="mt-5 border-t border-neutral-200 pt-4">
            <h2 className="font-display text-[10px] font-bold tracking-[0.16em] text-accent-muted">
              CORE CAPABILITIES
            </h2>
            <div className="mt-2.5 grid grid-cols-2 gap-x-8 gap-y-3">
              {coreCapabilities.map((cap, idx) => (
                <div key={cap.title}>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-[10px] font-bold text-accent">
                      0{idx + 1}
                    </span>
                    <p className="text-[11.5px] font-semibold text-neutral-900">
                      {cap.title}
                    </p>
                  </div>
                  <p className="mt-0.5 pl-5 text-[10.5px] leading-[1.5] text-neutral-600">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 3. WORK EXPERIENCE */}
          <div className="mt-5 border-t border-neutral-200 pt-4">
            <h2 className="font-display text-[10px] font-bold tracking-[0.16em] text-accent-muted">
              WORK EXPERIENCE
            </h2>
            <div className="mt-2.5 space-y-3">
              {careerSummaries.map((career) => (
                <div
                  key={career.company}
                  className="grid grid-cols-12 gap-4 text-[11px]"
                >
                  <div className="col-span-3 flex items-center gap-2 self-start pt-0.5 text-[10.5px] text-neutral-500">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        career.isCurrent ? 'bg-accent' : 'bg-neutral-300'
                      }`}
                    />
                    <span>{career.period}</span>
                  </div>
                  <div className="col-span-9">
                    <p className="text-[12px] font-bold text-neutral-950">
                      {career.company}{' '}
                      <span className="font-normal text-neutral-500">
                        · {career.role}
                      </span>
                    </p>
                    <ul className="mt-1 space-y-0.5 text-[10.5px] leading-[1.5] text-neutral-600">
                      {career.highlights.map((h, i) => (
                        <li key={i}>— {h}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. SKILLS · EDUCATION · CERTIFICATION (하단 2단 깔끔 정리) */}
          <div className="mt-5 grid grid-cols-12 gap-8 border-t border-neutral-200 pt-4">
            <div className="col-span-7">
              <h2 className="font-display text-[10px] font-bold tracking-[0.16em] text-accent-muted">
                TECHNICAL STACK
              </h2>
              <div className="mt-2.5 space-y-1.5 text-[10.5px]">
                {skillGroups.map((group) => (
                  <div key={group.category} className="grid grid-cols-12 gap-2">
                    <span className="col-span-3 font-medium text-neutral-400">
                      {group.category}
                    </span>
                    <span className="col-span-9 text-neutral-700">
                      {group.items.join(' · ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-span-5 space-y-3.5">
              <div>
                <h2 className="font-display text-[10px] font-bold tracking-[0.16em] text-accent-muted">
                  EDUCATION
                </h2>
                <div className="mt-2 space-y-1.5 text-[10.5px]">
                  {profileData.education.map((edu) => (
                    <div key={edu.school}>
                      <p className="font-semibold text-neutral-900">
                        {edu.school}
                      </p>
                      <p className="text-[10px] text-neutral-500">
                        {edu.major} · {edu.period}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-display text-[10px] font-bold tracking-[0.16em] text-accent-muted">
                  CERTIFICATION
                </h2>
                <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[10.5px]">
                  {profileData.certifications.map((cert) => (
                    <span key={cert.name} className="text-neutral-700">
                      <strong className="font-semibold text-neutral-900">
                        {cert.name}
                      </strong>{' '}
                      <span className="text-[10px] text-neutral-400">
                        ({cert.issuer})
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== PAGE 2~3: 주요 프로젝트 상세 (01~06) ==================== */}
        <section className="mt-12 border-t border-neutral-200 pt-10 print:mt-0 print:border-t-0 print:pt-0 print:break-before-page">
          <header className="flex items-baseline justify-between border-b border-accent pb-3">
            <h2 className="font-display text-xs font-bold tracking-[0.16em] text-accent">
              KEY PROJECTS DETAIL
            </h2>
            <span className="text-[10.5px] text-neutral-400">
              {profileData.name} · {profileData.role}
            </span>
          </header>

          <div className="mt-5 divide-y divide-neutral-200">
            {careerProjectDetails.map((project) => (
              <article
                key={project.id}
                className="py-5 first:pt-1 last:pb-0 print:break-inside-avoid"
              >
                {/* 프로젝트 제목 라인 */}
                <div className="flex items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-xs font-bold text-accent">
                      {project.id}
                    </span>
                    <h3 className="text-[13.5px] font-bold text-neutral-950">
                      {project.title}
                    </h3>
                  </div>
                  <span className="shrink-0 text-[10.5px] text-neutral-400">
                    {project.period}
                  </span>
                </div>

                {/* 역할 & 기술 스택 */}
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 pl-6 text-[10.5px] text-neutral-500">
                  {project.role && <span>{project.role}</span>}
                  {project.role && <span className="text-neutral-300">|</span>}
                  <span className="font-medium text-accent-muted">
                    {project.tech.join(' · ')}
                  </span>
                </div>

                {/* 개요 */}
                <p className="mt-2.5 pl-6 text-[11px] leading-[1.6] text-neutral-700">
                  {project.overview}
                </p>

                {/* 수행 내용 */}
                <ul className="mt-2.5 space-y-1.5 pl-6 text-[11px] leading-[1.6] text-neutral-600">
                  {project.tasks.map((task, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-neutral-300">—</span>
                      <span>
                        <HighlightText text={task} />
                      </span>
                    </li>
                  ))}
                </ul>

                {/* 결과 */}
                <p className="mt-2.5 pl-6 text-[11px] leading-[1.6] text-neutral-600">
                  <span className="mr-2 font-semibold text-accent">결과</span>
                  <HighlightText text={project.result} />
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
