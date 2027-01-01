// 피그마 01-1 ~ 01-5 취향 조사 질문
// id = 서버 필드 이름, codes = 서버에 보내는 값 (options와 같은 순서)
export const TASTE_QUESTIONS = [
  {
    id: 'food',
    title: '어떤 음식을 좋아하세요?',
    description: '데이트에서 함께 먹고 싶은 메뉴를 골라주세요',
    options: ['한식', '양식', '일식', '중식', '기타'],
    codes: ['korean', 'western', 'japanese', 'chinese', 'other'],
    multiple: true,
  },
  {
    id: 'activities',
    title: '어떤 데이트를 즐기나요?',
    description: '평소 좋아하는 활동을 모두 골라주세요',
    options: ['맛집 탐방', '카페', '영화', '전시회', '체험 활동', '산책'],
    codes: ['food_tour', 'cafe', 'movie', 'exhibition', 'experience', 'walk'],
    multiple: true,
  },
  {
    id: 'place',
    title: '어떤 장소가 편한가요?',
    description: '주로 머물고 싶은 공간을 알려주세요',
    options: ['실내', '실외', '상관없음'],
    codes: ['indoor', 'outdoor', 'any'],
    multiple: false,
  },
  {
    id: 'mood',
    title: '좋아하는 분위기는요?',
    description: '둘만의 데이트 무드를 골라주세요',
    options: ['조용한 분위기', '활동적인 분위기', '감성적인 분위기'],
    codes: ['quiet', 'active', 'emotional'],
    multiple: false,
  },
  {
    id: 'walking',
    title: '어느 정도 걷는 게 좋나요?',
    description: '하루 데이트의 활동량을 골라주세요',
    options: ['적게 걷기', '보통', '많이 걷기'],
    codes: ['less', 'normal', 'more'],
    multiple: false,
  },
] as const;
