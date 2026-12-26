import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/colors';
import { TYPOGRAPHY } from '@/constants/typography';

// TODO: 마이페이지 화면 구현
export default function MyPageScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>마이페이지</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.surface.canvas },
  title: { ...TYPOGRAPHY.h12.bold, color: COLORS.text.primary },
});
