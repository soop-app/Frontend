import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { COLORS } from '@/constants/colors';
import { SPACE } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';

type SavedCourseCardProps = {
  /** 데이트 날짜 (예: 2025.04.19) */
  date: string;
  title: string;
  /** 지역과 장소 수 (예: 성수동 · 장소 3곳) */
  summary: string;
  /** 카드를 눌렀을 때 (예: 코스 열기) */
  onPress?: () => void;
  onDelete?: () => void;
  style?: StyleProp<ViewStyle>;
};

// 피그마 저장한 코스
export function SavedCourseCard({ date, title, summary, onPress, onDelete, style }: SavedCourseCardProps) {
  return (
    <View style={[styles.card, style]}>
      <Pressable
        accessibilityRole={onPress ? 'button' : undefined}
        disabled={!onPress}
        onPress={onPress}
        style={styles.content}
      >
        <View style={styles.iconBox}>
          <Image
            source={require('@/assets/icons/heart-course.svg')}
            style={styles.heart}
          />
        </View>
        <View style={styles.info}>
          <Text style={styles.date}>{date}</Text>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          <Text style={styles.summary} numberOfLines={1}>
            {summary}
          </Text>
        </View>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${title} 삭제`}
        hitSlop={8}
        onPress={onDelete}
        style={({ pressed }) => [styles.delete, pressed && styles.deletePressed]}
      >
        <Image source={require('@/assets/icons/delete-x.svg')} style={styles.deleteIcon} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 76,
    padding: 14,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border.default,
    backgroundColor: COLORS.surface.white,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACE[12],
  },
  content: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: SPACE[12] },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: COLORS.brand.soft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heart: { width: 22, height: 22 },
  info: { flex: 1, gap: 3 },
  date: { ...TYPOGRAPHY.cap03.regular, color: COLORS.brand.primary },
  title: { ...TYPOGRAPHY.b04.bold, color: COLORS.text.primary },
  summary: { ...TYPOGRAPHY.cap03.regular, color: COLORS.text.muted },
  delete: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  deletePressed: { backgroundColor: COLORS.surface.subtle },
  deleteIcon: { width: 14, height: 14 },
});
