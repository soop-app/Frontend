import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { COLORS } from '@/constants/colors';
import { RADIUS } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';
import type { Place } from '@/types/place.types';
import { getPriceLabel, getStationLabel } from '@/utils/placeInfo';

// 피그마 02 홈 · "취향에 딱 맞아요" 장소
export function RecommendedPlaceCard({ place }: { place: Place }) {
  const { image, name, price, category, matchPercent } = place;
  const distance = getStationLabel(place, ' · ');

  return (
    <View style={styles.card}>
      <Image source={image} contentFit="cover" style={styles.photo} />
      <View style={styles.badge}>
        <Text style={styles.badgeLabel}>{matchPercent === null ? category : `취향 ${matchPercent}%`}</Text>
      </View>
      <Text style={styles.name} numberOfLines={1}>
        {name}
      </Text>
      {!!distance && (
        <Text style={styles.distance} numberOfLines={1}>
          {distance}
        </Text>
      )}
      <Text style={styles.price}>
        {getPriceLabel(price)}
        {price !== null && ' / 1인'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: 212 },
  photo: { width: 212, height: 156, borderRadius: RADIUS[17], backgroundColor: COLORS.surface.subtle },
  badge: {
    position: 'absolute',
    top: 12,
    left: 11,
    minWidth: 44,
    height: 25,
    paddingHorizontal: 10,
    borderRadius: 13,
    backgroundColor: COLORS.surface.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeLabel: { ...TYPOGRAPHY.cap02.bold, color: COLORS.brand.strong },
  name: { ...TYPOGRAPHY.b01.bold, lineHeight: 20, marginTop: 14, color: COLORS.text.primary },
  distance: { ...TYPOGRAPHY.cap01.regular, lineHeight: 14, marginTop: 7, color: COLORS.text.muted },
  price: { ...TYPOGRAPHY.b05.bold, lineHeight: 15, marginTop: 9, color: COLORS.text.primary },
});
