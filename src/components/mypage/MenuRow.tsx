import { Image, type ImageProps } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { COLORS } from '@/constants/colors';
import { SPACE } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';

type MenuRowProps = {
  icon: ImageProps['source'];
  /** 연인 연결 · 로그아웃 아이콘만 18 */
  iconSize?: 16 | 18;
  label: string;
  description?: string;
  onPress: () => void;
};

// 피그마 05-1 마이페이지 메뉴 한 줄
export function MenuRow({ icon, iconSize = 16, label, description, onPress }: MenuRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      hitSlop={{ top: 12, bottom: 12 }}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <Image source={icon} style={{ width: iconSize, height: iconSize }} />
      <View style={styles.texts}>
        <Text style={styles.label} numberOfLines={1}>
          {label}
        </Text>
        {description != null && (
          <Text style={styles.description} numberOfLines={1}>
            {description}
          </Text>
        )}
      </View>
      <Image source={require('@/assets/icons/chevron-right.svg')} style={styles.chevron} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: SPACE[16] },
  pressed: { opacity: 0.6 },
  texts: { flex: 1, gap: 6 },
  label: { ...TYPOGRAPHY.b04.bold, color: COLORS.text.primary },
  description: { ...TYPOGRAPHY.cap03.regular, color: COLORS.text.muted },
  chevron: { width: 16, height: 16 },
});
