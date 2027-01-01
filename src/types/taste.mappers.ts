import { TASTE_QUESTIONS } from '@/constants/tasteQuestions';

import type { Taste, TasteAnswers } from './taste.types';

// 한 질문 안에서 from 목록의 값을 같은 자리의 to 값으로 바꿈. 목록에 없는 값은 버림
const convert = (values: readonly string[], from: readonly string[], to: readonly string[]) =>
  values.map((value) => to[from.indexOf(value)]).filter((value) => value !== undefined);

/** 화면에서 고른 보기(한글) → 서버에 보낼 취향 */
export const toTaste = (answers: TasteAnswers) =>
  Object.fromEntries(
    TASTE_QUESTIONS.map(({ id, options, codes, multiple }) => {
      const selected = convert(answers[id] ?? [], options, codes);
      return [id, multiple ? selected : (selected[0] ?? null)];
    }),
  ) as Taste;

/** 서버에서 받은 취향 → 화면에서 고른 보기(한글) */
export const toTasteAnswers = (taste: Taste): TasteAnswers =>
  Object.fromEntries(
    TASTE_QUESTIONS.map(({ id, options, codes }) => [id, convert([taste[id] ?? []].flat(), codes, options)]),
  );
