import type { CoreCapability, SkillGroup } from '../types/portfolio';

/**
 * [핵심 역량 & 기술 스택 데이터]
 * 역량 문구나 보유 기술은 이 파일에서 바로 추가·수정할 수 있습니다.
 */
export const coreCapabilities: CoreCapability[] = [
  {
    title: '운영 장애 재현 · 원인 분석',
    description:
      '로그·설정·DB 상태와 코드 흐름으로 재현 조건을 좁히고, 외부 환경 문제와 애플리케이션 결함을 구분해 조치합니다.',
  },
  {
    title: 'Java TCP 클라이언트 · 서버 안정화',
    description:
      'ACK·타임아웃, 세션 상태, 요청-응답 매핑과 스레드 종료 규약을 분석해 구조 개선부터 고객사 배포 패키지 구성까지 수행합니다.',
  },
  {
    title: 'Spring Boot 백엔드 · 운영 도구 개선',
    description:
      '외부 API 데이터 수집 배치 재구성, 분산 서버 로그 조회의 스트리밍·임시파일 전환, 서비스 이관에 맞춘 관리자 웹 수정을 수행했습니다.',
  },
  {
    title: 'C 기반 외부 연동 · 중계 서버 운영',
    description:
      '기존 서버 구조와 외부 규격의 충돌을 구현 전 식별해 HTTP/XML 연동 프로세스를 구현했고, C 중계 서버의 메모리 누수·제어 오류를 분석해 반영했습니다.',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Language',
    items: ['Java', 'C'],
  },
  {
    category: 'Backend',
    items: ['Spring Boot', 'REST API', 'JPA / QueryDSL', 'JDBC'],
  },
  {
    category: 'Database',
    items: ['MySQL', 'Oracle'],
  },
  {
    category: 'Server / Infra',
    items: ['Linux', 'Nginx', 'TCP Socket'],
  },
  {
    category: 'Build / VCS',
    items: ['Gradle', 'Git'],
  },
];
