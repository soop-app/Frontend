import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { COLORS } from '@/constants/colors';
import { SPACE } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';

type ProgressProps = {
  /** 현재 단계 (1부터) */
  step: number;
  total?: number;
  /** 왼쪽에 보여줄 문구 (예: 취향 알아보기) */
  label?: string;
  style?: StyleProp<ViewStyle>;
};

// 피그마 취향 조사 화면(01-1 ~ 01-5)의 진행 표시
export function Progress({ step, total = 5, label, style }: ProgressProps) {
  const ratio = Math.min(Math.max(step / total, 0), 1);

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: total, now: step }}
      style={[styles.container, style]}
    >
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.count}>
          {step} / {total}
        </Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.bar, { width: `${ratio * 100}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: SPACE[12] },
  header: { flexDirection: 'row', justifyContent: 'space-between' },
  label: { ...TYPOGRAPHY.cap01.regular, color: COLORS.text.subtle },
  count: { ...TYPOGRAPHY.b05.bold, minWidth: 26, color: COLORS.brand.strong },
  track: { height: 4, borderRadius: 2, overflow: 'hidden', backgroundColor: COLORS.border.default },
  bar: { height: 4, borderRadius: 2, backgroundColor: COLORS.brand.primary },
});
