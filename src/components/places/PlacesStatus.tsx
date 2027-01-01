import { ActivityIndicator, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { SmallButton } from '@/components/common';
import { COLORS } from '@/constants/colors';
import { TYPOGRAPHY } from '@/constants/typography';

type PlacesStatusProps = {
  /** 불러오지 못했을 때의 안내. 없으면 불러오는 중이거나 결과가 없는 것 */
  error?: string;
  onRetry: () => void;
  loading: boolean;
  /** 다 불러왔는데 보여줄 장소가 없을 때 */
  emptyMessage: string;
  style?: StyleProp<ViewStyle>;
};

// 보여줄 장소가 없을 때 목록 대신 들어감: 불러오는 중 · 오류 · 결과 없음
export function PlacesStatus({ error, onRetry, loading, emptyMessage, style }: PlacesStatusProps) {
  if (loading) {
    return (
      <View style={[styles.base, style]}>
        <ActivityIndicator accessibilityLabel="장소를 불러오는 중" color={COLORS.brand.primary} />
      </View>
    );
  }
  return (
    <View style={[styles.base, style]}>
      <Text style={styles.message}>{error ?? emptyMessage}</Text>
      {error !== undefined && <SmallButton label="다시 시도" onPress={onRetry} />}
    </View>
  );
}

const styles = StyleSheet.create({
  base: { paddingHorizontal: 24, alignItems: 'center', justifyContent: 'center', gap: 12 },
  message: { ...TYPOGRAPHY.b04.regular, textAlign: 'center', color: COLORS.text.muted },
});
