import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

import { COLORS } from '@/constants/colors';
import { HEIGHT, RADIUS, SPACE } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';

type SocialProvider = 'kakao' | 'google' | 'apple';

type SocialButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  provider: SocialProvider;
  style?: StyleProp<ViewStyle>;
};

const PROVIDERS = {
  kakao: { label: '카카오로 시작하기', logo: require('@/assets/icons/kakao.svg') },
  google: { label: 'Google로 계속하기', logo: require('@/assets/images/social/google.png') },
  apple: { label: 'Apple로 시작하기', logo: require('@/assets/images/social/apple.png') },
} as const;

// 피그마 SOCIAL LOGIN (카카오 · Google · Apple)
export function SocialButton({ provider, disabled, style, ...rest }: SocialButtonProps) {
  const { label, logo } = PROVIDERS[provider];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        provider === 'kakao' && styles.kakao,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
      {...rest}
    >
      <Image source={logo} style={styles.logo} />
      <Text style={styles.label} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: HEIGHT[52],
    paddingHorizontal: SPACE[16],
    borderRadius: RADIUS[16],
    borderWidth: 1,
    borderColor: COLORS.border.default,
    backgroundColor: COLORS.surface.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  kakao: { backgroundColor: COLORS.social.kakao },
  // 피그마에 누름·비활성 시안이 없어 투명도로만 표시
  pressed: { opacity: 0.8 },
  disabled: { opacity: 0.5 },
  logo: { width: 20, height: 20 },
  label: { ...TYPOGRAPHY.b02.bold, color: COLORS.text.primary },
});
