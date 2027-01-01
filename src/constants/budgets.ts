/** 홈의 총 예산 (2인) 선택지. 한도는 원, 없으면 null */
export const BUDGETS = [
  { label: '3만원 이하', min: null, max: 30000 },
  { label: '3~5만원', min: 30000, max: 50000 },
  { label: '5~8만원', min: 50000, max: 80000 },
  { label: '8~10만원', min: 80000, max: 100000 },
  { label: '10만원 이상', min: 100000, max: null },
];
