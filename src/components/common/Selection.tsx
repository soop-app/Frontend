import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

import { COLORS } from '@/constants/colors';
import { TYPOGRAPHY } from '@/constants/typography';

type SelectionProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  selected?: boolean;
  style?: StyleProp<ViewStyle>;
};

// 피그마 취향 조사 화면의 선택 박스 (Default · Selected)
// 여러 개 고르는 질문에서는 accessibilityRole="checkbox"를 넘길 것
export function Selection({ label, selected = false, style, ...rest }: SelectionProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      aria-checked={selected}
      style={[styles.base, selected && styles.selected, style]}
      {...rest}
    >
      <Text style={[styles.label, selected && styles.labelSelected]} numberOfLines={1}>
        {label}
      </Text>
      {selected && <Image source={require('@/assets/icons/check-bold.svg')} style={styles.check} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 56,
    paddingLeft: 16,
    paddingRight: 14,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border.default,
    backgroundColor: COLORS.surface.white,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  selected: { borderColor: COLORS.border.selected, backgroundColor: COLORS.surface.selected },
  label: { flex: 1, ...TYPOGRAPHY.b02.medium, color: COLORS.text.strong },
  labelSelected: { ...TYPOGRAPHY.b02.bold, color: COLORS.brand.secondary },
  check: { width: 20, height: 27 },
});
