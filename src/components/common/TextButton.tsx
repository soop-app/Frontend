import { Image, type ImageProps } from 'expo-image';
import {
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

import { COLORS } from '@/constants/colors';
import { TYPOGRAPHY } from '@/constants/typography';

type TextButtonVariant = 'skip' | 'more' | 'recalculate';

type TextButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  variant: TextButtonVariant;
  /** 기본 문구 대신 쓸 문구 */
  label?: string;
  style?: StyleProp<ViewStyle>;
};

const VARIANTS: Record<TextButtonVariant, { label: string; text: TextStyle; icon?: ImageProps['source'] }> = {
  skip: { label: '나중에 하기', text: { ...TYPOGRAPHY.b05.regular, color: COLORS.text.subtle } },
  more: { label: '전체 보기 ›', text: { ...TYPOGRAPHY.cap01.regular, color: COLORS.text.muted } },
  recalculate: {
    label: '다시 계산',
    text: { ...TYPOGRAPHY.cap02.regular, color: COLORS.brand.strong },
    icon: require('@/assets/icons/route.svg'),
  },
};

// 피그마 Bora/Button/Text (Skip · More) · Bora/Button/Recalculate
export function TextButton({ variant, label, style, ...rest }: TextButtonProps) {
  const { label: defaultLabel, text, icon } = VARIANTS[variant];

  return (
    <Pressable
      accessibilityRole="button"
      hitSlop={12} // 글자만 있는 버튼이라 누를 수 있는 영역을 넓힘
      style={({ pressed }) => [styles.base, pressed && styles.pressed, style]}
      {...rest}
    >
      {icon != null && <Image source={icon} tintColor={COLORS.brand.primary} style={styles.icon} />}
      <Text style={text}>{label ?? defaultLabel}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 6 },
  pressed: { opacity: 0.6 },
  icon: { width: 13, height: 13 },
});
