/** 취향 질문에서 보기를 눌렀을 때의 새 선택. 하나만 고르는 질문은 바꾸고, 여러 개 고르는 질문은 넣고 뺌 */
export function toggleOption(selected: readonly string[], option: string, multiple: boolean): string[] {
  if (!multiple) return [option];
  return selected.includes(option) ? selected.filter((item) => item !== option) : [...selected, option];
}
