import { Image, type ImageProps } from 'expo-image';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { COLORS } from '@/constants/colors';
import { RADIUS, SPACE } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';

import { PinButton } from './PinButton';
import { formatPrice } from './PlaceCard';

type CoursePlaceItemProps = {
  /** 코스 순서 (1부터) */
  order: number;
  image: ImageProps['source'];
  /** 분류 (예: 소품샵) */
  category: string;
  name: string;
  /** 가까운 역에서의 거리 (예: 성수역 · 도보 6분). null이면 줄이 빠짐 */
  distance: string | null;
  /** 1인 가격 (원). null이면 "가격 미확인" */
  price: number | null;
  /** true면 "필수 장소", false면 "필수로 고정" */
  pinned?: boolean;
  onTogglePin?: () => void;
  /** 넘기지 않으면 위 화살표가 흐려짐 (첫 번째 장소) */
  onMoveUp?: () => void;
  /** 넘기지 않으면 아래 화살표가 흐려짐 (마지막 장소) */
  onMoveDown?: () => void;
  onDelete?: () => void;
  style?: StyleProp<ViewStyle>;
};

// 피그마 코스 장소 (내 코스 · 순서 편집)
export function CoursePlaceItem({
  order,
  image,
  category,
  name,
  distance,
  price,
  pinned = false,
  onTogglePin,
  onMoveUp,
  onMoveDown,
  onDelete,
  style,
}: CoursePlaceItemProps) {
  return (
    <View style={[styles.row, style]}>
      <View style={styles.orderColumn}>
        <MoveButton direction="up" label={`${name} 위로`} onPress={onMoveUp} />
        <View style={styles.badge}>
          <Text style={styles.order}>{order}</Text>
        </View>
        <MoveButton direction="down" label={`${name} 아래로`} onPress={onMoveDown} />
      </View>

      <Image source={image} contentFit="cover" style={styles.photo} />

      <View style={styles.info}>
        <Text style={styles.category} numberOfLines={1}>
          {category}
        </Text>
        <Text style={styles.name} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>
          {name}
        </Text>
        {!!distance && (
          <Text style={styles.distance} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>
            {distance}
          </Text>
        )}
        {price === null ? (
          <Text style={styles.priceUnknown}>가격 미확인</Text>
        ) : (
          <Text style={styles.price}>{formatPrice(price)}원</Text>
        )}
      </View>

      <View style={styles.actions}>
        <Pressable accessibilityRole="button" accessibilityLabel={`${name} 삭제`} hitSlop={12} onPress={onDelete}>
          <Image source={require('@/assets/icons/trash.svg')} style={styles.trash} />
        </Pressable>
        <PinButton
          pinned={pinned}
          accessibilityLabel={`${name} ${pinned ? '필수 장소' : '필수로 고정'}`}
          onPress={onTogglePin}
        />
      </View>
    </View>
  );
}

type MoveButtonProps = { direction: 'up' | 'down'; label: string; onPress?: () => void };

function MoveButton({ direction, label, onPress }: MoveButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !onPress }}
      disabled={!onPress}
      hitSlop={10}
      onPress={onPress}
    >
      <Image
        source={direction === 'up' ? require('@/assets/icons/move-up.svg') : require('@/assets/icons/move-down.svg')}
        tintColor={onPress ? COLORS.text.muted : COLORS.icon.inactive}
        style={styles.move}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 22 },
  orderColumn: { width: 28, alignItems: 'center', gap: SPACE[16] },
  move: { width: 16, height: 16 },
  badge: {
    width: 28,
    height: 28,
    paddingBottom: 2, // 피그마에서 숫자가 가운데보다 1 위에 있음
    borderRadius: 14,
    backgroundColor: COLORS.brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  order: { ...TYPOGRAPHY.b05.bold, color: COLORS.surface.white },
  photo: { width: 84, height: 92, borderRadius: RADIUS[12], backgroundColor: COLORS.surface.subtle },
  info: { flex: 1, gap: SPACE[8] },
  category: { ...TYPOGRAPHY.cap02.regular, color: COLORS.brand.primary },
  name: { ...TYPOGRAPHY.b01.bold, color: COLORS.text.primary },
  distance: { ...TYPOGRAPHY.cap01.regular, color: COLORS.text.muted },
  price: { ...TYPOGRAPHY.b05.bold, color: COLORS.text.primary },
  priceUnknown: { ...TYPOGRAPHY.b05.medium, color: COLORS.text.muted },
  actions: { alignItems: 'flex-end', gap: SPACE[24] },
  trash: { width: 17, height: 17 },
});
