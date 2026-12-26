import { Tabs } from 'expo-router/js-tabs';

import { BottomNavigation, type BottomNavigationTab } from '@/components/common';

// 탭 이름 ↔ (tabs) 폴더의 파일 이름
const ROUTES: Record<BottomNavigationTab, string> = { home: 'index', course: 'course', mypage: 'mypage' };
const TAB_KEYS = Object.keys(ROUTES) as BottomNavigationTab[];

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={({ state, emitter, navigateToTab }) => {
        const current = state.routes[state.index];
        return (
          <BottomNavigation
            active={TAB_KEYS.find((key) => ROUTES[key] === current.name) ?? 'home'}
            onPressTab={(tab) => {
              const route = state.routes.find(({ name }) => name === ROUTES[tab]);
              if (!route) return;
              const event = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
              if (route.key !== current.key && !event.defaultPrevented) {
                navigateToTab(route.key);
              }
            }}
          />
        );
      }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="course" />
      <Tabs.Screen name="mypage" />
    </Tabs>
  );
}
