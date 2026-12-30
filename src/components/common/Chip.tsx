import { Pressable, StyleSheet, Text, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

import { COLORS } from '@/constants/colors';

type ChipProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  selected?: boolean;
  /** 글자 굵기. 홈 상세 필터는 regular */
  labelWeight?: 'medium' | 'regular';
  style?: StyleProp<ViewStyle>;
};

// 피그마 Bora/Chip (CATEGORY). 좌우 여백은 장소 탐색 화면(03-1) 기준
export function Chip({ label, selected = false, labelWeight = 'medium', style, ...rest }: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={[styles.base, selected && styles.selected, style]}
      {...rest}
    >
      <Text
        style={[
          styles.label,
          labelWeight === 'regular' && styles.labelRegular,
          { color: selected ? COLORS.brand.strong : COLORS.text.secondary },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 34,
    paddingHorizontal: 13, // 테두리 1 + 13 = 피그마 여백 14
    borderRadius: 17,
    borderWidth: 1,
    borderColor: 'transparent',
    backgroundColor: COLORS.surface.subtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selected: { backgroundColor: COLORS.brand.soft, borderColor: COLORS.border.brandSoft },
  // b05 12 · Medium
  label: { fontFamily: 'SUIT-Medium', fontSize: 12, lineHeight: 18 },
  labelRegular: { fontFamily: 'SUIT-Regular' },
});
