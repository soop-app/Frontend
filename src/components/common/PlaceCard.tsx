import { Image, type ImageProps } from 'expo-image';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { COLORS } from '@/constants/colors';
import { SPACE } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';

type PlaceCardProps = {
  /** 없으면 회색 빈 칸 */
  image?: ImageProps['source'];
  /** 분류 (예: 전시, 카페) */
  category: string;
  name: string;
  /** null이면 줄이 빠짐 */
  description: string | null;
  /** 가까운 역에서의 거리 (예: 서울숲역 도보 4분). null이면 줄이 빠짐 */
  distance: string | null;
  /** 영업시간 (예: 10:00 - 19:00). null이면 "영업시간 미확인" */
  hours: string | null;
  /** 1인 가격 (원). null이면 "가격 미확인" */
  price: number | null;
  /** 사진 위 "취향 추천" 배지 */
  recommended?: boolean;
  /** true면 "담았어요", false면 "코스에 담기" */
  added?: boolean;
  /** 담기 버튼을 눌렀을 때. 담은 상태는 쓰는 화면에서 관리 */
  onToggleAdd?: () => void;
  /** 사진·장소 정보를 눌렀을 때 (예: 장소 상세 열기) */
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

// 피그마 장소 카드 (담기 전 · 담은 후)
export function PlaceCard({
  image,
  category,
  name,
  description,
  distance,
  hours,
  price,
  recommended = false,
  added = false,
  onToggleAdd,
  onPress,
  style,
}: PlaceCardProps) {
  return (
    <View style={[styles.card, style]}>
      <Pressable
        accessibilityRole={onPress ? 'button' : undefined}
        disabled={!onPress}
        onPress={onPress}
        style={styles.content}
      >
        <View>
          <Image source={image} contentFit="cover" style={styles.photo} />
          {recommended && (
            <View style={styles.badge}>
              <Image source={require('@/assets/icons/star.svg')} style={styles.badgeIcon} />
              <Text style={styles.badgeLabel}>취향 추천</Text>
            </View>
          )}
        </View>
        <View style={styles.info}>
          <View style={styles.texts}>
            <Text style={styles.category}>{category}</Text>
            <Text style={styles.name} numberOfLines={1}>
              {name}
            </Text>
            {!!description && (
              <Text style={styles.description} numberOfLines={2}>
                {description}
              </Text>
            )}
          </View>
          <View style={styles.details}>
            {!!distance && (
              <View style={styles.detail}>
                <Image source={require('@/assets/icons/map-pin.svg')} style={styles.detailIcon} />
                <Text style={styles.detailText}>{distance}</Text>
              </View>
            )}
            <View style={styles.detail}>
              <Image source={require('@/assets/icons/clock.svg')} style={styles.detailIcon} />
              <Text style={styles.detailText}>{hours ?? '영업시간 미확인'}</Text>
            </View>
          </View>
        </View>
      </Pressable>

      <View style={styles.footer}>
        <View style={styles.priceRow}>
          {price === null ? (
            <Text style={styles.priceUnknown}>가격 미확인</Text>
          ) : (
            <>
              <Text style={styles.price}>{formatPrice(price)}원</Text>
              <Text style={styles.priceUnit}>/ 1인</Text>
            </>
          )}
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: added }}
          accessibilityLabel={`${name} ${added ? '담았어요' : '코스에 담기'}`}
          hitSlop={4}
          onPress={onToggleAdd}
          style={({ pressed }) => [styles.add, added && styles.added, pressed && styles.pressed]}
        >
          <Image
            source={added ? require('@/assets/icons/check-circle.svg') : require('@/assets/icons/plus-circle.svg')}
            style={styles.addIcon}
          />
          <Text style={[styles.addLabel, added && styles.addedLabel]}>{added ? '담았어요' : '코스에 담기'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

// 15000 → 15,000 (기기 언어 설정과 상관없이 같은 모양)
export const formatPrice = (price: number) => String(price).replace(/\B(?=(\d{3})+$)/g, ',');

const styles = StyleSheet.create({
  card: {
    padding: 11, // 테두리 1 + 11 = 피그마 여백 12
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border.default,
    backgroundColor: COLORS.surface.white,
    gap: SPACE[16],
  },
  content: { gap: SPACE[16] },
  photo: { width: '100%', height: 180, borderRadius: 14, backgroundColor: COLORS.surface.subtle },
  badge: {
    position: 'absolute',
    top: 11,
    left: 11,
    height: 30,
    paddingHorizontal: 12.5,
    borderRadius: 12,
    backgroundColor: COLORS.brand.primary,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  badgeIcon: { width: 12, height: 12 },
  badgeLabel: { ...TYPOGRAPHY.cap02.bold, color: COLORS.surface.white },
  info: { gap: 14 },
  texts: { gap: SPACE[8] },
  category: { ...TYPOGRAPHY.cap01.medium, color: COLORS.brand.primary },
  name: { ...TYPOGRAPHY.h09.extraBold, color: COLORS.text.primary },
  description: { ...TYPOGRAPHY.b05RegularLh18, color: COLORS.text.muted },
  details: { gap: 10 },
  detail: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  detailIcon: { width: 12, height: 12 },
  detailText: { ...TYPOGRAPHY.cap01.regular, color: COLORS.text.muted },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  price: { ...TYPOGRAPHY.b01.bold, color: COLORS.text.primary },
  priceUnknown: { ...TYPOGRAPHY.b04.medium, color: COLORS.text.muted },
  priceUnit: { ...TYPOGRAPHY.cap03.regular, color: COLORS.text.muted },
  add: {
    minWidth: 104,
    height: 38,
    paddingHorizontal: 13, // 테두리 1 + 13 = 피그마 여백 14
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.brand.primary,
    backgroundColor: COLORS.brand.primary,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACE[8],
  },
  added: { minWidth: 90, borderColor: COLORS.border.brandSoft, backgroundColor: COLORS.brand.soft },
  pressed: { opacity: 0.8 },
  addIcon: { width: 14, height: 14 },
  addLabel: { ...TYPOGRAPHY.cap01.medium, color: COLORS.surface.white },
  addedLabel: { color: COLORS.brand.strong },
});
