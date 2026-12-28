import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

import { COLORS } from '@/constants/colors';
import { RADIUS } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';

type TasteButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  label?: string;
  style?: StyleProp<ViewStyle>;
};

// 피그마 취향 추천
export function TasteButton({ label = '취향 추천', style, ...rest }: TasteButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      hitSlop={8} // 높이가 30이라 누를 수 있는 영역을 넓힘
      style={({ pressed }) => [styles.base, pressed && styles.pressed, style]}
      {...rest}
    >
      <Image source={require('@/assets/icons/star.svg')} style={styles.icon} />
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minWidth: 81,
    height: 30,
    paddingHorizontal: 10,
    borderRadius: RADIUS[12],
    backgroundColor: COLORS.brand.primary,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    justifyContent: 'center',
    gap: 6,
  },
  pressed: { backgroundColor: COLORS.brand.strong },
  icon: { width: 12, height: 12 },
  label: { ...TYPOGRAPHY.cap02.bold, color: COLORS.surface.white },
});
