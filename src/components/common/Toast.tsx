import { Image } from 'expo-image';
import { useEffect } from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { COLORS } from '@/constants/colors';
import { HEIGHT, RADIUS, SPACE } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';

type ToastProps = {
  message: string;
  /** 넘기면 duration이 지난 뒤 호출. 여기서 토스트를 숨기면 됨 */
  onHide?: () => void;
  /** 보여줄 시간 (ms) */
  duration?: number;
  /** 위치 등 배치용 */
  style?: StyleProp<ViewStyle>;
};

// 피그마 Bora/Toast (완료 알림)
export function Toast({ message, onHide, duration = 2000, style }: ToastProps) {
  useEffect(() => {
    if (!onHide) return;
    const timer = setTimeout(onHide, duration);
    return () => clearTimeout(timer);
  }, [message, onHide, duration]);

  return (
    <View accessibilityRole="alert" accessibilityLiveRegion="polite" style={[styles.base, style]}>
      <Image source={require('@/assets/icons/check.svg')} style={styles.icon} />
      <Text style={styles.message} numberOfLines={1}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    minWidth: 246,
    height: HEIGHT[44],
    paddingHorizontal: SPACE[16],
    borderRadius: RADIUS[12],
    backgroundColor: COLORS.feedback.toast,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    gap: SPACE[8],
  },
  icon: { width: 14, height: 14 },
  message: { ...TYPOGRAPHY.b05.medium, color: COLORS.surface.white },
});
