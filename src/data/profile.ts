import type { ProfileData } from '../types/portfolio';

/**
 * [프로필 · 연락처 · 학력 · 자격증 데이터]
 * 문구를 수정하고 싶을 때 이 파일만 고치면 웹(/)과 PDF(/print)에 동시 반영됩니다.
 */
export const profileData: ProfileData = {
  name: '김성봉',
  role: 'Backend · Server Developer',
  headline:
    '기업 메시징 시스템의 백엔드·서버 개발과 운영 개선을 담당하는 김성봉입니다.',
  email: 'ksbthyls@gmail.com',
  github: 'https://github.com/msintacs',
  githubLabel: 'github.com/msintacs',
  introBlocks: [
    {
      title: '원인을 재현으로 확인하고, 구조로 해결합니다.',
      body: '입사 후 고객사 설치형 Java TCP 클라이언트 모듈을 단독으로 담당하며, 재현 조건을 좁혀 요청·응답 처리 구조와 스레드 종료 규약을 개선·배포했습니다.',
    },
    {
      title: '기존 시스템의 규약을 파악한 뒤 변경합니다.',
      body: 'C 기반 메시지 서버에서 외부 규격과 공용 구조체의 충돌을 구현 전 식별해 HTTP/XML 연동 프로세스를 운영에 반영했고, RCS 중계 서버의 메모리 누수와 제어 오류를 분석·수정했습니다.',
    },
    {
      title: '운영 도구의 한계를 구조 개선으로 풉니다.',
      body: 'Spring Boot 기반 외부 API 데이터 수집 배치를 재구성하고, 대량 조회 시 실패하던 분산 서버 로그 조회를 스트리밍·임시파일 방식으로 전환했습니다.',
    },
  ],
  careerIntroSummary: [
    'Java/Spring Boot와 C 기반 기업 메시징 시스템에서 백엔드·서버 개발과 운영 개선 업무를 수행하고 있습니다.',
    '입사 후 고객사 설치형 Java TCP 클라이언트 모듈을 단독으로 담당하며, 재현 조건을 좁혀 요청·응답 처리 구조와 스레드 종료 규약을 개선·배포했습니다.',
    'C 기반 메시지 서버에서는 외부 규격과 공용 구조체의 충돌을 구현 전 식별해 HTTP/XML 연동 프로세스를 운영에 반영했고, RCS 중계 서버의 503 슬롯 고갈 원인을 분석하고 메모리 누수·제어 오류를 수정했습니다.',
    '이외에도 Spring Boot 기반 외부 API 데이터 수집 배치 재구성, 외주 JSP 관리자 웹의 사내 이관 대응, 분산 서버 전송 로그 조회의 스트리밍·임시파일 전환을 수행했습니다.',
  ],
  summaryKeywords: [
    'Java · Spring Boot',
    '외부 시스템 연동',
    '운영 안정성 개선',
    '로그·코드 기반 트러블슈팅',
  ],
  education: [
    {
      school: '한국방송통신대학교',
      major: '컴퓨터과학과 재학 중',
      period: '2025.09 ~',
    },
    {
      school: '부천대학교',
      major: '산업디자인과 졸업',
      period: '2012.03 ~ 2018.02',
    },
  ],
  certifications: [
    {
      name: '네트워크관리사 2급',
      issuer: '한국정보통신자격협회',
    },
    {
      name: 'CCNA',
      issuer: 'CISCO',
    },
  ],
};
