import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { COLORS } from '@/constants/colors';
import { TYPOGRAPHY } from '@/constants/typography';

type CoupleAvatarsProps = {
  /** 이름의 첫 글자만 보여줌 */
  names: [string, string];
};

// 피그마 05-4 두 사람 프로필과 하트
export function CoupleAvatars({ names: [me, partner] }: CoupleAvatarsProps) {
  return (
    <View style={styles.row}>
      <View style={[styles.circle, styles.avatar]}>
        <Text style={styles.initial}>{me.charAt(0)}</Text>
      </View>
      <View style={[styles.circle, styles.heart]}>
        <Image source={require('@/assets/icons/heart-fill.svg')} style={styles.heartIcon} />
      </View>
      <View style={[styles.circle, styles.avatar]}>
        <Text style={styles.initial}>{partner.charAt(0)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  circle: { alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: COLORS.surface.white },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: COLORS.brand.soft },
  initial: { ...TYPOGRAPHY.h08.bold, color: COLORS.brand.strong },
  heart: { width: 36, height: 36, borderRadius: 18, backgroundColor: COLORS.mypage.heart },
  heartIcon: { width: 15, height: 14 },
});
