import type { PersonalProjectItem } from '../types/portfolio';

/**
 * [개인 프로젝트 라이브 허브 데이터]
 * - 실제 배포가 완료된 프로젝트만 활성화해 노출합니다.
 * - 새 서브 프로젝트를 배포하면 아래 주석 템플릿을 복사해 항목과 URL을 추가하세요.
 */
export const personalProjects: PersonalProjectItem[] = [
  {
    id: 'portfolio-hub',
    title: 'Portfolio Hub & GCE Infra',
    subtitle: '단일 GCE VM 기반 멀티 프로젝트 서브도메인 허브',
    description:
      'Google Compute Engine(e2-micro, 1GB RAM + Swap 2GB) 위에 Nginx 리버스 프록시, Rate Limit · 444 드롭 · Fail2ban 봇 방어, GitHub Actions(SSH/rsync) 자동 배포 파이프라인을 직접 구축한 개인 프로젝트 허브입니다.',
    stack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Nginx',
      'GCE',
      'Fail2ban',
      'GitHub Actions',
    ],
    status: 'live',
    githubUrl: 'https://github.com/msintacs/portfolio-main-ui',
  },
  /*
  // 새 서브 프로젝트 배포 시 주석을 해제해 추가하세요.
  {
    id: 'sub-project-example',
    title: '프로젝트 이름',
    subtitle: '한 줄 요약',
    description: '구현 배경, 핵심 기술, 해결한 문제를 간단히 적습니다.',
    stack: ['Java 21', 'Spring Boot', 'JPA', 'PostgreSQL'],
    status: 'live',
    liveUrl: 'https://sub.myportfolio.kr',
    githubUrl: 'https://github.com/msintacs/...',
  },
  */
];
