import type { ReactNode } from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { COLORS } from '@/constants/colors';
import { SPACE } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';

type SectionTitleProps = {
  /** 제목 위 영문 소제목 (예: MY TASTE) */
  eyebrow: string;
  /** 일부만 색을 바꾸려면 Text를 넣어서 넘길 것 */
  title: ReactNode;
  /** 배치용. 장소 탐색·내 코스(03-1 · 04-1)는 간격이 16이라 { gap: 16 }을 넘길 것 */
  style?: StyleProp<ViewStyle>;
};

// 피그마 화면 제목 (영문 소제목 + 큰 제목)
export function SectionTitle({ eyebrow, title, style }: SectionTitleProps) {
  return (
    <View style={[styles.base, style]}>
      <Text style={styles.eyebrow}>{eyebrow}</Text>
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: { gap: SPACE[20] },
  eyebrow: { ...TYPOGRAPHY.cap02BoldTracking2, color: COLORS.brand.strong },
  title: { ...TYPOGRAPHY.h04.extraBold, color: COLORS.text.primary },
});
