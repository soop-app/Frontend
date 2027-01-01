import { useState } from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { PlaceInput } from '@/components/common';
import { PlacesStatus } from '@/components/places/PlacesStatus';
import { COLORS } from '@/constants/colors';
import { TYPOGRAPHY } from '@/constants/typography';
import { useSearchLocations } from '@/hooks/useLocations';
import type { CartSettings } from '@/types/cart.types';

type Departure = NonNullable<CartSettings['start']>;

type DepartureSearchProps = {
  /** 저장된 출발 위치 이름. 안 정했으면 undefined */
  value?: string;
  onSelect: (departure: Departure) => void;
  style?: StyleProp<ViewStyle>;
};

const MAX_RESULTS = 5;
const MAX_LENGTH = 50; // 서버가 받는 검색어 · 이름의 최대 길이

// 피그마 04-1 · 출발 위치. 서버가 좌표까지 받으므로 검색 결과에서 골라야 저장됨
export function DepartureSearch({ value = '', onSelect, style }: DepartureSearchProps) {
  // 고치는 중인 글자. null이면 저장된 위치를 보여줌
  const [text, setText] = useState<string | null>(null);
  const [query, setQuery] = useState<string | null>(null);
  const { data: locations, error, isFetching, refetch } = useSearchLocations(query);

  const reset = () => {
    setText(null);
    setQuery(null);
  };

  // 완료를 누르거나 다른 곳을 눌러 입력을 마쳤을 때만 검색
  const search = () => {
    const keyword = text?.trim();
    if (!keyword || keyword === value) reset();
    else setQuery(keyword);
  };

  return (
    <View style={style}>
      <PlaceInput
        accessibilityLabel="출발 위치"
        placeholder="출발할 곳을 입력해 주세요"
        returnKeyType="search"
        maxLength={MAX_LENGTH}
        value={text ?? value}
        onChangeText={(next) => {
          setText(next);
          setQuery(null);
        }}
        onBlur={search}
      />
      {query !== null && (
        <View style={styles.panel}>
          {locations?.length ? (
            locations.slice(0, MAX_RESULTS).map(({ name, address, lat, lng }) => (
              <Pressable
                key={`${name}-${lat}-${lng}`}
                accessibilityRole="button"
                onPress={() => {
                  onSelect({ name: name.slice(0, MAX_LENGTH), lat, lng });
                  reset();
                }}
                style={({ pressed }) => [styles.option, pressed && styles.optionPressed]}
              >
                <Text style={styles.name} numberOfLines={1}>
                  {name}
                </Text>
                <Text style={styles.address} numberOfLines={1}>
                  {address}
                </Text>
              </Pressable>
            ))
          ) : (
            <PlacesStatus
              loading={isFetching}
              error={error?.message}
              onRetry={refetch}
              emptyMessage="찾는 곳이 없어요. 다른 이름으로 검색해 주세요"
              style={styles.status}
            />
          )}
        </View>
      )}
    </View>
  );
}

// 홈의 선택 목록(SelectList)과 같은 모양
const styles = StyleSheet.create({
  panel: {
    marginTop: 6,
    padding: 5,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border.card,
    backgroundColor: COLORS.surface.white,
  },
  option: { height: 48, paddingHorizontal: 12, borderRadius: 8, justifyContent: 'center', gap: 4 },
  optionPressed: { backgroundColor: COLORS.surface.tinted },
  name: { ...TYPOGRAPHY.b04.regular, lineHeight: 16, color: COLORS.text.primary },
  address: { ...TYPOGRAPHY.cap02.regular, lineHeight: 12, color: COLORS.text.muted },
  status: { paddingVertical: 16 },
});
