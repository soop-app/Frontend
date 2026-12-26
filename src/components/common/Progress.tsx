import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { COLORS } from '@/constants/colors';
import { SPACE } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';

type ProgressProps = {
  /** 현재 단계 (1부터) */
  step: number;
  total?: number;
  style?: StyleProp<ViewStyle>;
};

// 피그마 Bora/Progress (Step 1~5)
export function Progress({ step, total = 5, style }: ProgressProps) {
  const ratio = Math.min(Math.max(step / total, 0), 1);

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: total, now: step }}
      style={[styles.container, style]}
    >
      <Text style={styles.count}>
        {step} / {total}
      </Text>
      <View style={styles.track}>
        <View style={[styles.bar, { width: `${ratio * 100}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { height: 34, gap: SPACE[8] },
  count: {
    ...TYPOGRAPHY.b05.medium,
    lineHeight: 18,
    paddingHorizontal: 12,
    alignSelf: 'flex-end',
    color: COLORS.brand.strong,
  },
  track: { height: 4, borderRadius: 2, overflow: 'hidden', backgroundColor: COLORS.border.default },
  bar: { height: 4, borderRadius: 2, backgroundColor: COLORS.brand.secondary },
});
