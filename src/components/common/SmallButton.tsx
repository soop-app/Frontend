import { Pressable, StyleSheet, Text, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

import { COLORS } from '@/constants/colors';
import { TYPOGRAPHY } from '@/constants/typography';

type SmallButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  /** 너비 등 배치용 (피그마: 수정 38, 복사 50) */
  style?: StyleProp<ViewStyle>;
};

// 피그마 Bora/Button/Small (수정 · 복사)
export function SmallButton({ label, style, ...rest }: SmallButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      hitSlop={8} // 높이가 28이라 누를 수 있는 영역을 넓힘
      style={({ pressed }) => [styles.base, pressed && styles.pressed, style]}
      {...rest}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minWidth: 38,
    height: 28,
    paddingHorizontal: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border.default,
    backgroundColor: COLORS.surface.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { backgroundColor: COLORS.surface.subtle },
  label: { ...TYPOGRAPHY.cap02.regular, color: COLORS.text.muted },
});
