import { Image } from 'expo-image';
import { useRef, useState, type ComponentRef, type ReactNode } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ScrollView,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { COLORS } from '@/constants/colors';
import { TYPOGRAPHY } from '@/constants/typography';

export type SelectOption<T> = { value: T; label: string };

type SelectListProps<T> = {
  options: readonly SelectOption<T>[];
  value?: T;
  onSelect: (value: T) => void;
  /** 7줄까지만 보이고 나머지는 스크롤 (시간 선택) */
  scrollable?: boolean;
  /** scrollable이고 고른 값이 없을 때 가운데에 보여줄 값 */
  initialValue?: T;
  style?: StyleProp<ViewStyle>;
};

const VISIBLE_ROWS = 7;
const SCROLL_ROW_HEIGHT = 34;
const VIEWPORT_HEIGHT = VISIBLE_ROWS * SCROLL_ROW_HEIGHT;
const TRACK_HEIGHT = 232;
const THUMB_HEIGHT = 44;

// 피그마 홈의 선택 목록 (지역 · 시작 시간 · 종료 시간 · 예산). Select 아래에 겹쳐 띄워서 사용
export function SelectList<T extends string | number>({
  options,
  value,
  onSelect,
  scrollable = false,
  initialValue,
  style,
}: SelectListProps<T>) {
  const scrolls = scrollable && options.length > VISIBLE_ROWS;

  const rows = options.map((option) => {
    const selected = option.value === value;
    return (
      <Pressable
        key={option.value}
        accessibilityRole="button"
        accessibilityState={{ selected }}
        onPress={() => onSelect(option.value)}
        style={({ pressed }) => [
          styles.option,
          scrollable && styles.optionCompact,
          pressed && styles.optionPressed,
          selected && styles.optionSelected,
        ]}
      >
        <Text style={[styles.label, selected && styles.labelSelected]} numberOfLines={1}>
          {option.label}
        </Text>
        {selected && <Image source={require('@/assets/icons/check-option.svg')} style={styles.check} />}
      </Pressable>
    );
  });

  if (!scrolls) return <View style={[styles.panel, style]}>{rows}</View>;

  // 고른 값이 가운데(4번째 줄)에 오도록 시작 위치를 정함
  const target = options.findIndex((option) => option.value === (value ?? initialValue));
  const maxOffset = (options.length - VISIBLE_ROWS) * SCROLL_ROW_HEIGHT;
  const initialOffset = Math.min(Math.max(0, target - 3) * SCROLL_ROW_HEIGHT, maxOffset);

  return (
    <View style={[styles.panel, style]}>
      <ScrollingRows initialOffset={initialOffset} maxOffset={maxOffset}>
        {rows}
      </ScrollingRows>
    </View>
  );
}

type ScrollingRowsProps = { initialOffset: number; maxOffset: number; children: ReactNode };

function ScrollingRows({ initialOffset, maxOffset, children }: ScrollingRowsProps) {
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const positioned = useRef(false);
  const [scrollY] = useState(() => new Animated.Value(initialOffset));
  const thumbY = scrollY.interpolate({
    inputRange: [0, maxOffset],
    outputRange: [0, TRACK_HEIGHT - THUMB_HEIGHT],
    extrapolate: 'clamp',
  });

  return (
    <>
      <View style={styles.arrow}>
        <Image source={require('@/assets/icons/scroll-up.svg')} style={styles.arrowIcon} />
      </View>
      <Animated.ScrollView
        ref={scrollRef}
        nestedScrollEnabled // 안드로이드: 화면 스크롤 안에서도 목록이 스크롤되도록
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: true })}
        onContentSizeChange={() => {
          if (positioned.current) return;
          positioned.current = true;
          scrollRef.current?.scrollTo({ y: initialOffset, animated: false });
        }}
        style={styles.viewport}
      >
        {children}
      </Animated.ScrollView>
      <View style={styles.arrow}>
        <Image source={require('@/assets/icons/scroll-down.svg')} style={styles.arrowIcon} />
      </View>
      <View pointerEvents="none" style={styles.track}>
        <Animated.View style={[styles.thumb, { transform: [{ translateY: thumbY }] }]} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  panel: {
    padding: 5, // 테두리 1 + 5 = 피그마 여백 6
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border.card,
    backgroundColor: COLORS.surface.white,
    boxShadow: '0px 6px 20px rgba(51, 38, 89, 0.12)',
  },
  option: {
    height: 38,
    paddingHorizontal: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionCompact: { height: SCROLL_ROW_HEIGHT },
  optionPressed: { backgroundColor: COLORS.surface.tinted },
  optionSelected: { backgroundColor: COLORS.brand.soft },
  label: { ...TYPOGRAPHY.b04.regular, flexShrink: 1, color: COLORS.text.primary },
  labelSelected: { ...TYPOGRAPHY.b04.bold, color: COLORS.brand.secondary },
  check: { width: 14, height: 14 },
  viewport: { height: VIEWPORT_HEIGHT, flexGrow: 0 },
  arrow: { height: 16, alignItems: 'center', justifyContent: 'center' },
  arrowIcon: { width: 11, height: 11 },
  track: {
    position: 'absolute',
    top: 24,
    right: 2,
    width: 3,
    height: TRACK_HEIGHT,
    borderRadius: 2,
    backgroundColor: COLORS.surface.subtle,
  },
  thumb: { width: 3, height: THUMB_HEIGHT, borderRadius: 2, backgroundColor: COLORS.scroll.thumb },
});
