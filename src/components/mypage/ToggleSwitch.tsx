import { Pressable, StyleSheet, View } from 'react-native';

import { COLORS } from '@/constants/colors';

type ToggleSwitchProps = {
  value: boolean;
  onValueChange: (value: boolean) => void;
  /** 화면 읽기 기능이 읽어 줄 이름 */
  accessibilityLabel: string;
};

// 피그마 05-1 알림 설정 스위치. 꺼짐 모양은 시안에 없어서 회색 트랙 + 흰 손잡이로 정함
export function ToggleSwitch({ value, onValueChange, accessibilityLabel }: ToggleSwitchProps) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked: value }}
      aria-checked={value}
      hitSlop={12}
      onPress={() => onValueChange(!value)}
      style={styles.base}
    >
      <View style={[styles.track, value && styles.trackOn]} />
      <View style={[styles.knob, value && styles.knobOn]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { width: 42, height: 22 },
  track: { width: 39, height: 17, marginTop: 2, borderRadius: 9, backgroundColor: COLORS.icon.inactive },
  trackOn: { backgroundColor: COLORS.brand.primary },
  knob: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.surface.white,
    boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.14)',
  },
  knobOn: { left: 20, backgroundColor: COLORS.status.success },
});
