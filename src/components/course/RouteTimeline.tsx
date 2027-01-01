import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import type { Transport } from '@/components/common';
import { COLORS } from '@/constants/colors';
import { TYPOGRAPHY } from '@/constants/typography';
import type { RouteStop } from '@/types/course.types';
import type { Place } from '@/types/place.types';
import { getPriceLabel } from '@/utils/placeInfo';

type RouteTimelineProps = {
  departure: string;
  /** 출발 시각 (예: 13:00) */
  departAt: string;
  stops: RouteStop[];
  transport: Transport;
  /** 장소 오른쪽 ··· 버튼 */
  onPressMenu: (place: Place) => void;
  style?: StyleProp<ViewStyle>;
};

const MOVES = {
  walk: { label: '도보', icon: require('@/assets/icons/walk.svg') },
  car: { label: '자동차', icon: require('@/assets/icons/car.svg') },
} as const;

// 피그마 04-2 · 오늘의 일정
export function RouteTimeline({ departure, departAt, stops, transport, onPressMenu, style }: RouteTimelineProps) {
  const move = MOVES[transport];

  return (
    <View style={style}>
      <View style={styles.line} />
      <View style={styles.departure}>
        <View style={[styles.badge, styles.departureBadge]}>
          <Image source={require('@/assets/icons/place-pin.svg')} tintColor={COLORS.surface.white} style={styles.pin} />
        </View>
        <View style={styles.departureTexts}>
          <Text style={styles.time}>{departAt}</Text>
          <Text style={styles.departureName} numberOfLines={1}>
            {`${departure} 출발`.trim()}
          </Text>
        </View>
      </View>

      {stops.map(({ place, arrival, waitMinutes, stayMinutes, moveMinutes }, index) => (
        <View key={place.id}>
          <View style={[styles.move, index === 0 && styles.firstMove]}>
            <Image source={move.icon} tintColor={COLORS.brand.primary} style={styles.moveIcon} />
            <Text style={styles.moveLabel}>
              {move.label} {moveMinutes}분
            </Text>
          </View>
          <View style={styles.stop}>
            <View style={styles.badge}>
              <Text style={styles.order}>{index + 1}</Text>
            </View>
            <Image
              source={place.image}
              contentFit="cover"
              accessibilityLabel={`${place.name} 사진`}
              style={styles.photo}
            />
            <View style={styles.stopTexts}>
              <Text style={styles.time}>{arrival}</Text>
              <Text style={styles.name} numberOfLines={1}>
                {place.name}
              </Text>
              <Text style={styles.info} numberOfLines={1}>
                {waitMinutes > 0 && `${waitMinutes}분 대기 · `}
                {stayMinutes}분 머물기 · {getPriceLabel(place.price)}
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${place.name} 상세 보기`}
              hitSlop={12}
              onPress={() => onPressMenu(place)}
              style={({ pressed }) => pressed && styles.pressed}
            >
              <Text style={styles.menu}>···</Text>
            </Pressable>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  line: { position: 'absolute', top: 14, bottom: 19, left: 33, width: 1, backgroundColor: COLORS.course.line },
  departure: { height: 35, marginLeft: 20, flexDirection: 'row', gap: 10 },
  badge: {
    width: 28,
    height: 28,
    paddingBottom: 1,
    borderRadius: 14,
    backgroundColor: COLORS.brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  departureBadge: { paddingBottom: 0, backgroundColor: COLORS.courseBar.background },
  pin: { width: 14, height: 14 },
  departureTexts: { flex: 1, marginRight: 26, gap: 7 },
  departureName: { ...TYPOGRAPHY.b04.bold, lineHeight: 16, color: COLORS.text.primary },
  move: { height: 13, marginTop: 20, marginBottom: 11, marginLeft: 60, flexDirection: 'row', alignItems: 'center', gap: 6 },
  firstMove: { marginTop: 22, marginLeft: 62 },
  moveIcon: { width: 13, height: 13 },
  moveLabel: { ...TYPOGRAPHY.cap03.regular, lineHeight: 11, color: COLORS.text.muted },
  stop: { height: 60, marginLeft: 20, marginRight: 26, flexDirection: 'row', alignItems: 'center' },
  order: { ...TYPOGRAPHY.b05.bold, lineHeight: 15, color: COLORS.surface.white },
  photo: { width: 60, height: 60, marginLeft: 10, borderRadius: 11, backgroundColor: COLORS.surface.subtle },
  stopTexts: { flex: 1, marginTop: 2, marginLeft: 12, marginRight: 12, gap: 6 },
  time: { ...TYPOGRAPHY.cap02.medium, lineHeight: 12, color: COLORS.brand.strong },
  name: { ...TYPOGRAPHY.b03.bold, lineHeight: 17, color: COLORS.text.primary },
  info: { ...TYPOGRAPHY.cap02.regular, lineHeight: 12, color: COLORS.text.muted },
  menu: { ...TYPOGRAPHY.h11.regular, width: 28, marginTop: 8, lineHeight: 24, textAlign: 'center', color: COLORS.text.muted },
  pressed: { opacity: 0.6 },
});
