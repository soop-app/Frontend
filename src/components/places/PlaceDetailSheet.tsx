import { Image, type ImageProps } from 'expo-image';
import { useEffect, useState } from 'react';
import {
  Animated,
  Modal,
  PanResponder,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/common';
import { COLORS } from '@/constants/colors';
import { TYPOGRAPHY } from '@/constants/typography';
import type { Place } from '@/types/place.types';
import { openMap } from '@/utils/openMap';
import { getPriceLabel, getStationLabel } from '@/utils/placeInfo';

type PlaceDetailSheetProps = {
  place: Place;
  /** 최신 정보를 받지 못했을 때의 안내 (예: 장소 정보가 만료됐어요. 다시 검색해 주세요.) */
  notice?: string;
  added: boolean;
  /** 넘기지 않으면 담기 · 빼기 버튼이 빠짐 (저장한 코스) */
  onToggleAdd?: () => void;
  /** 내려가는 움직임이 끝난 뒤 호출. 여기서 시트를 없애면 됨 */
  onClose: () => void;
};

// 피그마 03-2. 장소 상세 · 바텀 시트
export function PlaceDetailSheet({ place, notice, added, onToggleAdd, onClose }: PlaceDetailSheetProps) {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const [offsetY] = useState(() => new Animated.Value(height));

  useEffect(() => {
    Animated.timing(offsetY, { toValue: 0, duration: 280, useNativeDriver: true }).start();
  }, [offsetY]);

  const close = () => {
    Animated.timing(offsetY, { toValue: height, duration: 220, useNativeDriver: true }).start(onClose);
  };

  // 손잡이와 사진을 아래로 끌면 닫힘
  const dragToClose = PanResponder.create({
    onMoveShouldSetPanResponder: (_, { dx, dy }) => dy > 6 && dy > Math.abs(dx),
    onPanResponderMove: (_, { dy }) => offsetY.setValue(Math.max(0, dy)),
    onPanResponderRelease: (_, { dy, vy }) => {
      if (dy > 120 || vy > 0.8) close();
      else Animated.timing(offsetY, { toValue: 0, duration: 180, useNativeDriver: true }).start();
    },
    onPanResponderTerminate: () => {
      Animated.timing(offsetY, { toValue: 0, duration: 180, useNativeDriver: true }).start();
    },
  });

  const stationLabel = getStationLabel(place);
  const location = stationLabel ?? place.address;
  const dimOpacity = offsetY.interpolate({ inputRange: [0, height], outputRange: [0.49, 0], extrapolate: 'clamp' });

  return (
    <Modal transparent statusBarTranslucent navigationBarTranslucent animationType="none" onRequestClose={close}>
      <Animated.View style={[StyleSheet.absoluteFill, styles.dim, { opacity: dimOpacity }]} />
      <Pressable accessibilityLabel="장소 상세 닫기" onPress={close} style={styles.outside} />
      <Animated.View
        accessibilityViewIsModal
        style={[styles.sheet, { maxHeight: height - insets.top - 24, transform: [{ translateY: offsetY }] }]}
      >
        <View {...dragToClose.panHandlers}>
          <View style={styles.handleArea}>
            <View style={styles.handle} />
          </View>
          <Image source={place.image} contentFit="cover" accessibilityLabel={`${place.name} 사진`} style={styles.photo} />
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="닫기"
          hitSlop={6}
          onPress={close}
          style={({ pressed }) => [styles.close, pressed && styles.pressed]}
        >
          <Image source={require('@/assets/icons/close.svg')} style={styles.closeIcon} />
        </Pressable>

        <ScrollView
          bounces={false}
          showsVerticalScrollIndicator={false}
          style={styles.scroll}
          contentContainerStyle={[styles.content, { paddingBottom: Math.max(29, insets.bottom) }]}
        >
          <Text style={styles.category}>{place.category}</Text>
          <Text accessibilityRole="header" style={styles.name}>
            {place.name}
          </Text>
          {!!place.description && <Text style={styles.description}>{place.description}</Text>}
          {notice !== undefined && (
            <Text accessibilityRole="alert" style={styles.notice}>
              {notice}
            </Text>
          )}

          <View style={styles.rows}>
            {/* 가까운 역을 모르면 주소만 */}
            {location !== undefined && (
              <InfoRow
                icon={require('@/assets/icons/info-pin.svg')}
                label={location}
                value={stationLabel ? place.address : undefined}
              />
            )}
            <InfoRow icon={require('@/assets/icons/info-clock.svg')} label="영업시간" value={place.hours ?? '영업시간 미확인'} />
            <InfoRow
              icon={require('@/assets/icons/info-heart.svg')}
              label="1인 예상 비용"
              value={getPriceLabel(place.price)}
            />
          </View>

          <View style={styles.buttons}>
            <View style={styles.mapButton}>
              <Button
                tone="secondary"
                labelWeight="medium"
                icon={require('@/assets/icons/map.svg')}
                label="지도 보기"
                onPress={() => openMap(place)}
                style={styles.button}
              />
            </View>
            {onToggleAdd && (
              <View style={styles.courseButton}>
                <Button
                  tone={added ? 'secondary' : 'primary'}
                  labelWeight="medium"
                  icon={added ? require('@/assets/icons/close.svg') : require('@/assets/icons/plus-circle.svg')}
                  label={added ? '코스에서 빼기' : '코스에 담기'}
                  onPress={onToggleAdd}
                  style={styles.button}
                />
              </View>
            )}
          </View>
        </ScrollView>
      </Animated.View>
    </Modal>
  );
}

type InfoRowProps = { icon: ImageProps['source']; label: string; value?: string };

function InfoRow({ icon, label, value }: InfoRowProps) {
  return (
    <View style={styles.row}>
      <View style={styles.rowIconBox}>
        <Image source={icon} style={styles.rowIcon} />
      </View>
      <View style={styles.rowTexts}>
        <Text style={styles.rowLabel}>{label}</Text>
        {!!value && <Text style={styles.rowValue}>{value}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  dim: { backgroundColor: COLORS.sheet.dim },
  outside: { flex: 1 },
  sheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: COLORS.surface.white,
    overflow: 'hidden',
  },
  handleArea: { height: 24, paddingTop: 10, alignItems: 'center' },
  handle: { width: 38, height: 4, borderRadius: 2, backgroundColor: COLORS.sheet.handle },
  photo: { width: '100%', height: 238, backgroundColor: COLORS.surface.subtle },
  close: {
    position: 'absolute',
    top: 26,
    right: 11,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.surface.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeIcon: { width: 18, height: 18 },
  pressed: { opacity: 0.7 },
  scroll: { flexGrow: 0, flexShrink: 1 },
  content: { paddingTop: 25, paddingHorizontal: 26 },
  category: { ...TYPOGRAPHY.cap01.medium, lineHeight: 14, color: COLORS.brand.primary },
  name: { ...TYPOGRAPHY.h04.extraBold, lineHeight: 35, marginTop: 10, color: COLORS.text.primary },
  description: { ...TYPOGRAPHY.b05.regular, lineHeight: 15, marginTop: 8, color: COLORS.text.muted },
  notice: { ...TYPOGRAPHY.cap01.medium, marginTop: 8, color: COLORS.brand.strong },
  rows: { marginTop: 21 },
  row: {
    height: 61,
    borderTopWidth: 1,
    borderTopColor: COLORS.border.default,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },
  rowIconBox: {
    width: 34,
    height: 34,
    borderRadius: 9,
    backgroundColor: COLORS.surface.tinted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowIcon: { width: 18, height: 18 },
  rowTexts: { flex: 1, gap: 4 },
  rowLabel: { ...TYPOGRAPHY.b05.bold, lineHeight: 15, color: COLORS.text.primary },
  rowValue: { ...TYPOGRAPHY.cap02.regular, lineHeight: 12, color: COLORS.text.muted },
  buttons: { marginTop: 21, flexDirection: 'row', gap: 10 },
  mapButton: { flex: 154 },
  courseButton: { flex: 186 },
  button: { height: 53 },
});
