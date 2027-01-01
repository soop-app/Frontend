import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { formatPrice } from '@/components/common/PlaceCard';
import { COLORS } from '@/constants/colors';
import { RADIUS } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';

type BudgetSummaryProps = {
  /** 담은 장소의 2인 가격 합계 (원) */
  total: number;
  /** 가격을 몰라서 합계에서 빠진 장소 수 */
  unknownCount?: number;
  /** 설정한 2인 예산 (원). null이면 제한 없음 */
  budget: number | null;
  style?: StyleProp<ViewStyle>;
};

// 피그마 04-1 · 예산 요약 카드
export function BudgetSummary({ total, unknownCount = 0, budget, style }: BudgetSummaryProps) {
  const left = budget === null ? 0 : budget - total;

  return (
    <View style={[styles.card, style]}>
      <View style={styles.totalRow}>
        <Text style={styles.label}>예상 총비용</Text>
        <Text style={styles.total}>{formatPrice(total)}원</Text>
      </View>
      <Text style={styles.left}>
        {budget === null
          ? '설정 예산 제한 없음'
          : `설정 예산 ${formatPrice(budget)}원 · ${formatPrice(Math.abs(left))}원 ${left < 0 ? '초과' : '여유'}`}
        {unknownCount > 0 && ` · ${unknownCount}곳 가격 미확인`}
      </Text>
      <View style={styles.track}>
        {!!budget && <View style={[styles.bar, { width: `${Math.min(total / budget, 1) * 100}%` }]} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 96,
    paddingTop: 17,
    paddingHorizontal: 16,
    borderRadius: RADIUS[16],
    backgroundColor: COLORS.surface.tinted,
  },
  totalRow: {
    marginRight: -9, // 피그마에서 금액은 카드 오른쪽 끝에서 7
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: { ...TYPOGRAPHY.cap02.regular, lineHeight: 12, color: COLORS.text.muted },
  total: { ...TYPOGRAPHY.h09.bold, lineHeight: 26, color: COLORS.brand.strong },
  left: { ...TYPOGRAPHY.cap03.regular, lineHeight: 11, marginTop: 13, color: COLORS.text.muted },
  track: { height: 4, marginTop: 10, borderRadius: 2, overflow: 'hidden', backgroundColor: COLORS.course.track },
  bar: { height: 4, borderRadius: 2, backgroundColor: COLORS.brand.primary },
});
