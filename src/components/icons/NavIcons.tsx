import type { ReactNode } from 'react';
import type { TabId } from '../../types/portfolio';

export interface NavItemConfig {
  id: TabId;
  label: string;
  hint: string;
  delayMs: number;
  icon: ReactNode;
}

export const NAV_ITEMS: NavItemConfig[] = [
  {
    id: 'profile',
    label: 'PROFILE',
    hint: '01 — 소개 및 핵심 강점',
    delayMs: 0,
    icon: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </>
    ),
  },
  {
    id: 'skills',
    label: 'SKILLS',
    hint: '02 — 핵심 역량 · 실무 기술 스택',
    delayMs: 350,
    icon: (
      <>
        <polyline points="4 17 10 11 4 5" />
        <line x1="12" y1="19" x2="20" y2="19" />
      </>
    ),
  },
  {
    id: 'career',
    label: 'CAREER',
    hint: '03 — 업무 경력 · 주요 프로젝트',
    delayMs: 700,
    icon: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <line x1="8" y1="8" x2="16" y2="8" />
        <line x1="8" y1="12" x2="16" y2="12" />
        <line x1="8" y1="16" x2="12" y2="16" />
      </>
    ),
  },
  {
    id: 'projects',
    label: 'PROJECTS',
    hint: '04 — 개인 프로젝트 허브',
    delayMs: 1050,
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3.6 9h16.8M3.6 15h16.8" />
        <path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </>
    ),
  },
];
