/** Date → 서버에 보내는 날짜 (예: 2026-11-14). 기기의 현지 날짜 기준 */
export const toDateString = (date: Date) =>
  [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((n) => String(n).padStart(2, '0')).join('-');

/** 2026-11-14 → 11월 14일 */
export function formatDate(date: string) {
  const [, month, day] = date.split('-').map(Number);
  return `${month}월 ${day}일`;
}

/** 올해면 11월 14일, 아니면 2025.04.19 */
export const formatShortDate = (date: string) =>
  date.startsWith(`${new Date().getFullYear()}-`) ? formatDate(date) : date.replaceAll('-', '.');
