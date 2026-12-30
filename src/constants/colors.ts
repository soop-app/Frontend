// 피그마 디자인 시스템 01 · 컬러의 의미 기반 토큰
export const COLORS = {
  brand: {
    primary: '#8C78D5',
    strong: '#6B54CE',
    soft: '#F0EAFF',
    secondary: '#7B61C8',
    accent: '#7B61E8', // 피그마 홈 저장한 코스 카드의 하트·화살표
    primaryAlpha50: '#8C78D580', // 피그마 Brand/Primary Opacity-50 (변수 purple/500-alpha-50)
  },
  text: {
    primary: '#2D2A36',
    strong: '#5C5668',
    secondary: '#706978',
    muted: '#928C9E',
    disabled: '#C4BFD0',
    navigation: '#292733', // 피그마 이전 버튼 글자·아이콘
    placeholder: '#A29BAB', // 피그마 홈 장소 검색 안내 문구
    subtle: '#8D8999', // 피그마 변수 legacy/gray-01 (나중에 하기)
  },
  surface: {
    canvas: '#FAF9FC',
    white: '#FFFFFF',
    tinted: '#F7F5FE',
    subtle: '#F4F2F7',
    selected: '#F8F6FF', // 피그마 변수 surface/selected (선택 박스 Selected)
  },
  border: {
    default: '#ECE9F1',
    subtle: '#EFECF4',
    card: '#EEEBF3', // 피그마 홈 검색 카드·선택 목록 테두리
    selected: '#AD99EF', // 피그마 변수 border/selected (Secondary 버튼 Pressed)
    dashed: '#DDD7E8', // 피그마 장소 더 담기 점선 테두리
    brandSoft: '#DCD2FB', // 피그마 purple/300 (Chip Selected 테두리)
    error: '#EF8D88', // 피그마 변수 accent/coral (TextField Error 테두리)
  },
  scroll: {
    thumb: '#C4B8E5', // 피그마 시간 선택 목록의 스크롤 위치
  },
  icon: {
    inactive: '#DDD9E3', // 피그마 코스 장소: 더 올리거나 내릴 수 없는 화살표
  },
  status: {
    error: '#FF4641',
    success: '#009B8B',
  },
  // 피그마 01. 취향 조사 화면에서만 쓰는 색
  onboarding: {
    step: '#EF8D88', // 질문 번호 01 ~ 05
    description: '#9893A2',
    hint: '#AAA5B2', // 여러 개 선택할 수 있어요
  },
  feedback: {
    toast: '#332F3B', // 피그마 변수 feedback/toast (완료 알림 배경)
  },
  // 피그마 03-1 화면 아래 내 코스 요약
  courseBar: {
    background: '#40394C',
    icon: '#EF8D88',
    label: '#C7C1D1',
  },
  // 피그마 03-2 바텀 시트
  sheet: {
    dim: '#282531', // 투명도 49%로 사용
    handle: '#DAD6E0',
  },
  // 피그마 04. 내 코스 화면
  course: {
    track: '#E5DFF1', // 04-1 예산 막대의 바탕
    accent: '#FFD0C6', // 04-2 배너의 완성!
    stats: '#FFFFFF26', // 흰색 15%
    statDivider: '#FFFFFF33', // 흰색 20%
    statLabel: '#E9E2F8',
    map: '#EEECE7',
    line: '#DED9E7', // 일정의 세로 선
  },
  mypage: {
    section: '#AAA3B2', // 피그마 05-1 메뉴 묶음 이름, 05-2 카드 이름 (내 초대 코드 등)
    heart: '#F18888', // 피그마 05-4 연결 표시 하트 배경
  },
  social: {
    kakao: '#FEE500',
    label: '#292733', // 소셜 로그인 버튼 글자
  },
  // 피그마 00. 로그인 화면에서만 쓰는 색
  login: {
    title: '#1A1A2E',
    description: '#666666',
    feature: '#333333', // 맛집 고르기 · 여행지 보기 · 코스 짜기
    terms: '#AAAAAA',
  },
} as const;

// 참고: 피그마 Palette(이름이 색 코드인 색 40여 개)는 그대로 옮기지 않음.
// 화면에서 필요해지면 위 그룹에 의미 있는 이름으로 추가할 것.
