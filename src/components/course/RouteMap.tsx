import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { COLORS } from '@/constants/colors';
import { TYPOGRAPHY } from '@/constants/typography';
import type { Place } from '@/types/place.types';

type RouteMapProps = {
  /** 방문 순서대로 */
  places: Place[];
  /** 확대 · 축소 버튼 */
  onPressZoom: () => void;
  style?: StyleProp<ViewStyle>;
};

// 번호 위치 (지도 너비 · 높이에 대한 비율). 1~3번은 피그마 그대로
const POSITIONS = [
  { x: 86 / 370, y: 213 / 318 },
  { x: 207 / 370, y: 103 / 318 },
  { x: 331 / 370, y: 213 / 318 },
  { x: 210 / 370, y: 255 / 318 },
  { x: 75 / 370, y: 65 / 318 },
];

// 피그마 04-2 · 지도
// TODO: 지도 API를 연결하면 실제 지도와 장소 좌표로 바꾸고, 확대 · 축소 버튼 연결
export function RouteMap({ places, onPressZoom, style }: RouteMapProps) {
  return (
    <View style={[styles.map, style]}>
      <Image source={require('@/assets/images/map-roads.svg')} contentFit="fill" style={StyleSheet.absoluteFill} />
      {places.slice(0, POSITIONS.length).map((place, index) => (
        <View
          key={place.id}
          style={[styles.marker, { left: `${POSITIONS[index].x * 100}%`, top: `${POSITIONS[index].y * 100}%` }]}
        >
          <View style={styles.badge}>
            <Text style={styles.order}>{index + 1}</Text>
          </View>
          <View style={styles.nameBox}>
            <Text style={styles.name} numberOfLines={1}>
              {place.name}
            </Text>
          </View>
        </View>
      ))}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="지도 확대 · 축소"
        onPress={onPressZoom}
        style={styles.zoom}
      >
        <Image source={require('@/assets/icons/plus.svg')} tintColor={COLORS.text.primary} style={styles.zoomIcon} />
        <View style={styles.zoomDivider} />
        <View style={styles.minus} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  map: { height: 318, borderRadius: 22, overflow: 'hidden', backgroundColor: COLORS.course.map },
  // 번호 동그라미의 가운데가 위치에 오도록 맞춤
  marker: { position: 'absolute', width: 120, marginLeft: -60, marginTop: -15, alignItems: 'center', gap: 5 },
  badge: {
    width: 30,
    height: 30,
    paddingBottom: 1,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: COLORS.surface.white,
    backgroundColor: COLORS.brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  order: { ...TYPOGRAPHY.cap01.bold, lineHeight: 14, color: COLORS.surface.white },
  nameBox: {
    height: 21,
    paddingHorizontal: 8,
    borderRadius: 6,
    backgroundColor: COLORS.surface.white,
    justifyContent: 'center',
  },
  name: { ...TYPOGRAPHY.cap04.bold, lineHeight: 10, color: COLORS.text.primary },
  zoom: {
    position: 'absolute',
    top: 12,
    right: 14,
    width: 34,
    height: 84,
    borderRadius: 9,
    backgroundColor: COLORS.surface.white,
    alignItems: 'center',
  },
  zoomIcon: { width: 16, height: 16, marginTop: 13 },
  zoomDivider: { width: 22, height: 1, marginTop: 12, backgroundColor: COLORS.border.subtle },
  minus: { width: 10, height: 1, marginTop: 20.5, borderRadius: 1, backgroundColor: COLORS.text.primary },
});
