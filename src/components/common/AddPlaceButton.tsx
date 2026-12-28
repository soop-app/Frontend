import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

import { COLORS } from '@/constants/colors';
import { HEIGHT } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';

type AddPlaceButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  /** 지금까지 담은 장소 수 */
  count: number;
  /** 담을 수 있는 최대 장소 수 */
  max?: number;
  style?: StyleProp<ViewStyle>;
};

// 피그마 장소 더 담기. 최대 개수를 채우면 눌리지 않음
export function AddPlaceButton({ count, max = 5, disabled, style, ...rest }: AddPlaceButtonProps) {
  const isDisabled = !!disabled || count >= max;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`장소 더 담기, ${max}개 중 ${count}개 담음`}
      accessibilityState={{ disabled: isDisabled }}
      disabled={isDisabled}
      style={({ pressed }) => [styles.base, pressed && styles.pressed, style]}
      {...rest}
    >
      <Image source={require('@/assets/icons/plus.svg')} style={styles.icon} />
      <View style={styles.texts}>
        <Text style={styles.label}>장소 더 담기</Text>
        <Text style={styles.count}>
          {count}/{max}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: HEIGHT[52],
    borderRadius: 14,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.border.dashed,
    backgroundColor: COLORS.surface.canvas,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  pressed: { backgroundColor: COLORS.surface.subtle },
  icon: { width: 16, height: 16 },
  texts: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  label: { ...TYPOGRAPHY.b04.medium, color: COLORS.text.muted },
  count: { ...TYPOGRAPHY.cap02.regular, color: COLORS.text.muted },
});
