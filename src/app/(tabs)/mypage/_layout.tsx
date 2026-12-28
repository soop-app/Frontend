import { Stack } from 'expo-router';

// 하위 화면 주소로 바로 들어와도 뒤에 05-1이 있도록
export const unstable_settings = { anchor: 'index' };

// 05-2 ~ 05-6은 하단 탭이 보이는 화면이라 (stacks)가 아니라 마이페이지 탭 안에 쌓음
export default function MyPageLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
