import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/colors';
import { SPACE } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';

export type BottomNavigationTab = 'home' | 'course' | 'mypage';

type BottomNavigationProps = {
  active: BottomNavigationTab;
  onPressTab: (tab: BottomNavigationTab) => void;
};

const TABS = [
  { key: 'home', label: '홈', icon: require('@/assets/icons/home.svg') },
  { key: 'course', label: '내 코스', icon: require('@/assets/icons/heart-nav.svg') },
  { key: 'mypage', label: '마이페이지', icon: require('@/assets/icons/user.svg') },
] as const;

// 피그마 Bora/BottomNavigation (홈 · 내 코스 · 마이페이지). 글자 색은 화면 시안 기준
export function BottomNavigation({ active, onPressTab }: BottomNavigationProps) {
  const insets = useSafeAreaInsets();

  return (
    // 홈 인디케이터가 있는 기기에서는 피그마 아래 여백(19)보다 안전 영역을 우선
    <View accessibilityRole="tablist" style={[styles.bar, { paddingBottom: Math.max(19, insets.bottom) }]}>
      <View style={styles.divider} />
      {TABS.map(({ key, label, icon }) => {
        const selected = key === active;
        return (
          <Pressable
            key={key}
            accessibilityRole="tab"
            aria-selected={selected}
            hitSlop={{ top: 16, bottom: 16, left: 40, right: 40 }}
            onPress={() => onPressTab(key)}
            style={styles.tab}
          >
            <Image
              source={icon}
              tintColor={selected ? COLORS.brand.primary : COLORS.text.disabled}
              style={styles.icon}
            />
            <Text style={[styles.label, selected && styles.labelSelected]} numberOfLines={1}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    paddingTop: SPACE[20],
    paddingHorizontal: 42,
    backgroundColor: COLORS.surface.white,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  // 화면 시안의 "하단 경계". 높이에 영향을 주지 않도록 겹쳐 그림
  divider: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: COLORS.border.subtle,
  },
  tab: { width: 46, alignItems: 'center', gap: SPACE[8] },
  icon: { width: 22, height: 22 },
  label: { ...TYPOGRAPHY.cap02.regular, lineHeight: 12, color: COLORS.text.muted },
  labelSelected: { ...TYPOGRAPHY.cap02.bold, color: COLORS.brand.primary },
});
