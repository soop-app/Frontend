import { Image } from 'expo-image';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { COLORS } from '@/constants/colors';
import { TYPOGRAPHY } from '@/constants/typography';

type HeaderProps = {
  title: string;
  /** 넘기면 왼쪽에 뒤로 가기 버튼이 보임 */
  onBack?: () => void;
  /** 오른쪽 아이콘 버튼 (예: 장소 탐색의 필터) */
  right?: ReactNode;
  style?: StyleProp<ViewStyle>;
};

// 피그마 상단 헤더 (마이페이지 05-1 ~ 05-6 기준). 상태 표시줄 여백은 쓰는 화면의 SafeAreaView에서 처리
export function Header({ title, onBack, right, style }: HeaderProps) {
  return (
    <View style={[styles.base, style]}>
      <Text accessibilityRole="header" style={styles.title} numberOfLines={1}>
        {title}
      </Text>
      {onBack && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="뒤로 가기"
          hitSlop={12}
          onPress={onBack}
          style={({ pressed }) => [styles.back, pressed && styles.pressed]}
        >
          <Image source={require('@/assets/icons/chevron-left.svg')} style={styles.icon} />
        </Pressable>
      )}
      {right != null && <View style={styles.right}>{right}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 69, // 68 + 아래 구분선 1
    paddingTop: 25,
    paddingHorizontal: 52, // 긴 제목이 양옆 아이콘과 겹치지 않게
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border.subtle,
    backgroundColor: COLORS.surface.canvas,
  },
  title: { ...TYPOGRAPHY.b01.bold, lineHeight: 20, textAlign: 'center', color: COLORS.text.primary },
  back: { position: 'absolute', top: 25, left: 20 },
  right: { position: 'absolute', top: 25, right: 20 },
  pressed: { opacity: 0.6 },
  icon: { width: 20, height: 20 },
});
