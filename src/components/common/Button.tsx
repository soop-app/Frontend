import { Image, type ImageProps } from 'expo-image';
import {
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { COLORS } from '@/constants/colors';

/** muted: 흰 배경 + 흐린 글자 (예: 연결 해제) */
type ButtonTone = 'primary' | 'secondary' | 'muted';

type ButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  tone?: ButtonTone;
  /** 라벨 왼쪽 아이콘. assets/icons/*.svg를 require로 넘기면 라벨 색으로 칠해짐 */
  icon?: ImageProps['source'];
  /** 취향 조사 하단의 이전/다음 버튼. 높이 53, 전용 화살표가 붙음 (이전은 왼쪽, 다음은 오른쪽) */
  nav?: 'prev' | 'next';
  /** 글자 굵기. 장소 상세의 지도 보기 · 코스에서 빼기는 medium */
  labelWeight?: 'bold' | 'medium';
  /** 너비·flex 등 배치용 */
  style?: StyleProp<ViewStyle>;
};

// 피그마 Bora/Button 계열 (기본 · 아이콘형 · 이전/다음 · 지도/제외 · 연결/연결 해제)
export function Button({ label, tone = 'primary', icon, nav, labelWeight = 'bold', disabled, style, ...rest }: ButtonProps) {
  const isPrimary = tone === 'primary';
  const color = isPrimary
    ? COLORS.surface.white
    : tone === 'muted'
      ? COLORS.text.muted
      : disabled
        ? COLORS.text.secondary
        : nav
          ? COLORS.text.navigation
          : COLORS.text.primary;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        nav && styles.nav,
        isPrimary ? styles.primary : styles.secondary,
        pressed && (isPrimary ? styles.primaryPressed : styles.secondaryPressed),
        disabled && (isPrimary ? styles.primaryDisabled : styles.secondaryDisabled),
        style,
      ]}
      {...rest}
    >
      {nav === 'prev' && (
        <Image source={require('@/assets/icons/nav-prev.svg')} tintColor={color} style={styles.prevIcon} />
      )}
      {icon != null && <Image source={icon} tintColor={color} style={styles.icon} />}
      <Text style={[styles.label, labelWeight === 'medium' && styles.labelMedium, { color }]} numberOfLines={1}>
        {label}
      </Text>
      {nav === 'next' && (
        <Image source={require('@/assets/icons/nav-next.svg')} tintColor={color} style={styles.nextIcon} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 52,
    paddingHorizontal: 16,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  nav: { height: 53, gap: 8 },
  primary: { backgroundColor: COLORS.brand.primary },
  primaryPressed: { backgroundColor: COLORS.brand.strong },
  // 비활성은 배경만 brand.primary 50% (글자는 흰색 그대로)
  primaryDisabled: { backgroundColor: COLORS.brand.primaryAlpha50 },
  secondary: {
    backgroundColor: COLORS.surface.white,
    borderWidth: 1,
    borderColor: COLORS.border.default,
  },
  secondaryPressed: { backgroundColor: COLORS.brand.soft, borderColor: COLORS.border.selected },
  secondaryDisabled: { backgroundColor: COLORS.surface.subtle, borderColor: COLORS.border.default },
  icon: { width: 18, height: 18 },
  prevIcon: { width: 20, height: 20 },
  nextIcon: { width: 23, height: 29 },
  // b02 15 · Bold
  label: { fontFamily: 'SUIT-Bold', fontSize: 15, lineHeight: 22.5 },
  labelMedium: { fontFamily: 'SUIT-Medium' },
});
