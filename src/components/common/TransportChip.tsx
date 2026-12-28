import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

import { COLORS } from '@/constants/colors';
import { RADIUS } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';

export type Transport = 'walk' | 'car';

type TransportChipProps = Omit<PressableProps, 'children' | 'style'> & {
  type: Transport;
  selected?: boolean;
  style?: StyleProp<ViewStyle>;
};

const TRANSPORTS = {
  walk: { label: '도보', icon: require('@/assets/icons/walk.svg'), minWidth: 76 },
  car: { label: '자동차', icon: require('@/assets/icons/car.svg'), minWidth: 90 },
} as const;

// 피그마 이동 수단 (도보 · 자동차)
export function TransportChip({ type, selected = false, style, ...rest }: TransportChipProps) {
  const { label, icon, minWidth } = TRANSPORTS[type];
  const color = selected ? COLORS.brand.strong : COLORS.text.secondary;

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      aria-checked={selected}
      hitSlop={6} // 높이가 34라 누를 수 있는 영역을 넓힘
      style={[styles.base, { minWidth }, selected && styles.selected, style]}
      {...rest}
    >
      <Image source={icon} tintColor={color} style={styles.icon} />
      <Text style={[styles.label, { color }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 34,
    paddingLeft: 16, // 테두리 1 + 16 = 피그마 여백 17
    paddingRight: 15,
    borderRadius: RADIUS[17],
    borderWidth: 1,
    borderColor: 'transparent',
    backgroundColor: COLORS.surface.subtle,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  selected: { backgroundColor: COLORS.brand.soft, borderColor: COLORS.border.brandSoft },
  icon: { width: 12, height: 12 },
  label: TYPOGRAPHY.b05.regular,
});
