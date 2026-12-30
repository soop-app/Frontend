import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { COLORS } from '@/constants/colors';
import { RADIUS } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';

type RecentCourseCardProps = {
  title: string;
  /** 지역과 장소 수 (예: 성수동 · 장소 3곳) */
  summary: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

// 피그마 02 홈 · 최근 저장한 코스
export function RecentCourseCard({ title, summary, onPress, style }: RecentCourseCardProps) {
  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      disabled={!onPress}
      onPress={onPress}
      style={[styles.card, style]}
    >
      <View style={styles.iconBox}>
        <Image source={require('@/assets/icons/heart-outline.svg')} style={styles.heart} />
      </View>
      <View style={styles.info}>
        <Text style={styles.label}>최근 저장한 코스</Text>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.summary} numberOfLines={1}>
          {summary}
        </Text>
      </View>
      <Image source={require('@/assets/icons/course-open.svg')} style={styles.arrow} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 84,
    paddingTop: 14,
    paddingLeft: 16,
    paddingRight: 20.5,
    borderRadius: 18,
    backgroundColor: COLORS.surface.tinted,
    flexDirection: 'row',
  },
  iconBox: {
    width: 50,
    height: 50,
    marginTop: 3,
    borderRadius: RADIUS[15],
    backgroundColor: COLORS.surface.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heart: { width: 23, height: 21 },
  info: { flex: 1, marginLeft: 11, gap: 5 },
  label: { ...TYPOGRAPHY.cap02.regular, lineHeight: 12, color: COLORS.brand.primary },
  title: { ...TYPOGRAPHY.b02.bold, lineHeight: 19, color: COLORS.text.primary },
  summary: { ...TYPOGRAPHY.cap02.regular, lineHeight: 12, color: COLORS.text.muted },
  arrow: { width: 20, height: 20, marginTop: 17 },
});
