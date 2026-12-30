/** 자정부터 지난 분 → 24시간 표기 (예: 780 → 13:00). 자정을 넘기면 다음 날 시각 */
export function formatTime(minutes: number): string {
  const hour = Math.floor(minutes / 60) % 24;
  return [hour, minutes % 60].map((n) => String(n).padStart(2, '0')).join(':');
}
