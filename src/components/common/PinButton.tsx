import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

import { COLORS } from '@/constants/colors';
import { TYPOGRAPHY } from '@/constants/typography';

type PinButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  /** true면 "필수 장소", false면 "필수로 고정" */
  pinned?: boolean;
  style?: StyleProp<ViewStyle>;
};

// 피그마 Bora/Button/Pin (Off · On)
export function PinButton({ pinned = false, style, ...rest }: PinButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: pinned }}
      style={[styles.base, pinned && styles.pinned, style]}
      {...rest}
    >
      <Image
        source={pinned ? require('@/assets/icons/bookmark-fill.svg') : require('@/assets/icons/bookmark.svg')}
        tintColor={COLORS.brand.primary}
        style={styles.icon}
      />
      <Text style={styles.label}>{pinned ? '필수 장소' : '필수로 고정'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minWidth: 90,
    height: 38,
    paddingHorizontal: 8,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.border.default,
    backgroundColor: COLORS.surface.canvas,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  pinned: { backgroundColor: COLORS.brand.soft, borderColor: COLORS.border.brandSoft },
  icon: { width: 12, height: 12 },
  label: { ...TYPOGRAPHY.cap01.medium, color: COLORS.brand.strong },
});
