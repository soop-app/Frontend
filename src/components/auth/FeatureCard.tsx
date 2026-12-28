import { Image, type ImageProps } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { COLORS } from '@/constants/colors';
import { SPACE } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';

type FeatureCardProps = {
  icon: ImageProps['source'];
  label: string;
  /** 가운데 카드처럼 그림자를 더 진하게 */
  raised?: boolean;
};

// 피그마 로그인 화면의 소개 카드 (맛집 고르기 · 여행지 보기 · 코스 짜기). 누르는 버튼이 아님
export function FeatureCard({ icon, label, raised = false }: FeatureCardProps) {
  return (
    <View style={[styles.card, raised && styles.raised]}>
      <Image source={icon} style={styles.icon} />
      <Text style={styles.label} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 96,
    flexShrink: 1, // 좁은 화면에서는 세 장이 함께 줄어듦
    height: 80,
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: COLORS.surface.white,
    boxShadow: '0px 4px 16px rgba(0, 0, 0, 0.12)',
    gap: SPACE[8],
  },
  raised: { boxShadow: '0px 6px 20px rgba(0, 0, 0, 0.14)' },
  icon: { width: 24, height: 24 },
  label: { ...TYPOGRAPHY.cap01.medium, color: COLORS.login.feature },
});
