/** 서버와 주고받는 취향 5문항. 값은 서버 코드 (예: western). 안 고른 문항은 [] 또는 null */
export type Taste = {
  food: string[];
  activities: string[];
  place: string | null;
  mood: string | null;
  walking: string | null;
};

/** 취향 조회 · 저장 응답 */
export type SavedTaste = Taste & {
  /** 저장한 적이 없으면 false ("나중에 하기") */
  saved: boolean;
  updatedAt: string | null;
};

/** 화면에서 쓰는 모양. 질문 id → 고른 보기(한글) */
export type TasteAnswers = Record<string, string[]>;
