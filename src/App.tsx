import { useEffect, useState } from 'react';
import { NAV_ITEMS } from './components/icons/NavIcons';
import PrintResume from './components/print/PrintResume';
import CareerSection from './components/web/CareerSection';
import FooterInfoSection from './components/web/FooterInfoSection';
import ProfileSection from './components/web/ProfileSection';
import ProjectsSection from './components/web/ProjectsSection';
import SkillsSection from './components/web/SkillsSection';
import { profileData } from './data/profile';
import type { TabId } from './types/portfolio';

export default function App() {
  const [isEntered, setIsEntered] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>('profile');
  const [hoveredTab, setHoveredTab] = useState<TabId | null>(null);

  // 스크롤 위치에 따라 상단 네비 활성 탭 자동 동기화 (Scroll Spy)
  useEffect(() => {
    if (!isEntered) return;

    const sectionIds: TabId[] = ['profile', 'skills', 'career', 'projects'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveTab(visible.target.id as TabId);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isEntered]);

  // 숨겨진 PDF 출력 전용 경로 (/print)
  if (window.location.pathname === '/print') {
    return <PrintResume />;
  }

  const handleSelectNav = (id: TabId) => {
    setActiveTab(id);
    setHoveredTab(null);

    if (!isEntered) {
      setIsEntered(true);
      if (id !== 'profile') {
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (id === 'profile') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResetIntro = () => {
    setIsEntered(false);
    window.scrollTo({ top: 0 });
  };

  const renderNavButtons = (entered: boolean) => (
    <nav
      className={`flex items-center transition-[margin,gap] duration-500 ease-out ${
        entered ? 'mt-0 gap-14 pr-5' : 'mt-6 gap-[72px]'
      }`}
    >
      {NAV_ITEMS.map((item) => {
        const isActive = entered && activeTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleSelectNav(item.id)}
            onMouseEnter={() => {
              if (!entered) setHoveredTab(item.id);
            }}
            onMouseLeave={() => {
              if (!entered) setHoveredTab(null);
            }}
            className={`group relative flex h-12 w-7 cursor-pointer items-center justify-center transition ${
              isActive ? 'text-accent' : 'text-neutral-400'
            }`}
          >
            <span
              className={!entered ? 'animate-icon-float' : ''}
              style={
                !entered
                  ? { animationDelay: `${item.delayMs}ms` }
                  : undefined
              }
            >
              <svg
                className={`h-7 w-7 transition-all ${
                  isActive
                    ? '-translate-y-1 opacity-0 duration-100'
                    : 'duration-150 delay-75 group-hover:-translate-y-1 group-hover:opacity-0 group-hover:delay-0 group-hover:duration-100'
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {item.icon}
              </svg>
            </span>
            <span
              className={`font-display absolute whitespace-nowrap text-sm font-bold tracking-tight text-accent transition-all ${
                isActive
                  ? 'translate-y-0 opacity-100 delay-75 duration-150'
                  : 'translate-y-1 opacity-0 duration-100 group-hover:translate-y-0 group-hover:opacity-100 group-hover:delay-75 group-hover:duration-150'
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );

  // 1. 첫 화면 (인트로)
  if (!isEntered) {
    const hoveredHint =
      NAV_ITEMS.find((item) => item.id === hoveredTab)?.hint ??
      'Select an icon';

    return (
      <div className="bg-dot-grid relative flex min-h-screen items-center justify-center bg-white px-6 text-neutral-900">
        {/* 네 모서리 포스터 메타 프레임 */}
        <span className="font-display pointer-events-none fixed top-7 left-8 hidden text-[10.5px] font-medium tracking-[0.18em] text-neutral-400 sm:block">
          PORTFOLIO / 2026
        </span>
        <span className="font-display pointer-events-none fixed top-7 right-8 hidden text-[10.5px] font-medium tracking-[0.18em] text-neutral-400 sm:block">
          JAVA · SPRING BOOT · C
        </span>
        <a
          href={`mailto:${profileData.email}`}
          className="fixed bottom-7 left-8 hidden text-[11px] tracking-wide text-neutral-400 transition hover:text-accent sm:block"
        >
          {profileData.email}
        </a>
        <a
          href={profileData.github}
          target="_blank"
          rel="noreferrer"
          className="fixed right-8 bottom-7 hidden text-[11px] tracking-wide text-neutral-400 transition hover:text-accent sm:block"
        >
          {profileData.githubLabel} ↗
        </a>

        <div className="w-fit">
          <div>
            <h1 className="text-2xl font-bold tracking-[0.25em] text-neutral-950">
              {profileData.name}
            </h1>
            <p className="mt-1 text-sm text-accent-muted">
              {profileData.role}
            </p>
          </div>

          {renderNavButtons(false)}

          <p
            className={`mt-5 text-right text-xs tracking-wide transition-colors duration-200 ${
              hoveredTab ? 'font-medium text-accent-muted' : 'text-neutral-400'
            }`}
          >
            {hoveredHint}
          </p>
        </div>
      </div>
    );
  }

  // 2. 진입 후 (화면 전체 폭 Sticky 헤더 + 스크롤 본문)
  return (
    <div className="min-h-screen bg-white pb-20 text-neutral-900">
      <header className="sticky top-0 z-30 w-full border-b border-neutral-200/80 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={handleResetIntro}
            className="cursor-pointer text-left"
          >
            <h1 className="text-xl font-bold tracking-[0.25em] text-neutral-950">
              {profileData.name}
            </h1>
            <p className="mt-1 text-xs text-accent-muted">
              {profileData.role}
            </p>
          </button>

          {renderNavButtons(true)}
        </div>
      </header>

      <main className="animate-fade-up mx-auto max-w-5xl px-6">
        <section id="profile" className="scroll-mt-24 pt-12 pb-14">
          <ProfileSection />
        </section>

        <section
          id="skills"
          className="scroll-mt-24 border-t border-neutral-200 py-14"
        >
          <SkillsSection />
        </section>

        <section
          id="career"
          className="scroll-mt-24 border-t border-neutral-200 py-14"
        >
          <CareerSection />
        </section>

        <section
          id="projects"
          className="scroll-mt-24 border-t border-neutral-200 py-14"
        >
          <ProjectsSection />
        </section>

        <footer className="border-t border-neutral-200 pt-14">
          <FooterInfoSection />
        </footer>
      </main>
    </div>
  );
}
