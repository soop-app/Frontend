import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { COLORS } from '@/constants/colors';
import { TYPOGRAPHY } from '@/constants/typography';

type CourseSummaryBarProps = {
  /** 담은 장소 수 */
  count: number;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
};

// 피그마 03-1 · 화면 아래 "내 코스" 요약
export function CourseSummaryBar({ count, onPress, style }: CourseSummaryBarProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`내 코스, ${count}곳 담았어요`}
      onPress={onPress}
      style={({ pressed }) => [styles.bar, pressed && styles.pressed, style]}
    >
      <View style={styles.iconBox}>
        <Image source={require('@/assets/icons/basket.svg')} style={styles.basket} />
      </View>
      <View style={styles.texts}>
        <Text style={styles.label}>내 코스</Text>
        <Text style={styles.count}>{count}곳 담았어요</Text>
      </View>
      <Image source={require('@/assets/icons/arrow-right.svg')} style={styles.arrow} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 64,
    paddingLeft: 15,
    paddingRight: 18,
    borderRadius: 18,
    backgroundColor: COLORS.courseBar.background,
    boxShadow: '0px 5px 16px rgba(38, 26, 51, 0.15)',
    flexDirection: 'row',
    alignItems: 'center',
  },
  pressed: { opacity: 0.9 },
  iconBox: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: COLORS.courseBar.icon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  basket: { width: 18, height: 18 },
  texts: { flex: 1, marginLeft: 11, gap: 6 },
  label: { ...TYPOGRAPHY.cap03.regular, lineHeight: 11, color: COLORS.courseBar.label },
  count: { ...TYPOGRAPHY.b04.bold, lineHeight: 16, color: COLORS.surface.white },
  arrow: { width: 14, height: 14 },
});
