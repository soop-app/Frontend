import { Image } from 'expo-image';
import { useState } from 'react';
import { StyleSheet, TextInput, View, type StyleProp, type TextInputProps, type ViewStyle } from 'react-native';

import { COLORS } from '@/constants/colors';
import { SPACE } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';

type PlaceInputProps = Omit<TextInputProps, 'style'> & {
  /** 너비 등 배치용 */
  style?: StyleProp<ViewStyle>;
};

// 피그마 장소 입력 (출발 위치)
export function PlaceInput({ style, onFocus, onBlur, ...rest }: PlaceInputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={[styles.box, focused && styles.focused, style]}>
      <Image source={require('@/assets/icons/place-pin.svg')} style={styles.icon} />
      <TextInput
        placeholderTextColor={COLORS.text.secondary}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        style={styles.input}
        {...rest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    height: 46,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border.default,
    backgroundColor: COLORS.surface.white,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACE[8],
  },
  focused: { borderColor: COLORS.border.selected },
  icon: { width: 17, height: 17 },
  input: { flex: 1, height: '100%', padding: 0, ...TYPOGRAPHY.b04.regular, color: COLORS.text.primary },
});
