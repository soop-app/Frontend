import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FeatureCard } from '@/components/auth/FeatureCard';
import { SocialButton } from '@/components/common';
import { COLORS } from '@/constants/colors';
import { SPACE } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';

// TODO: 소셜 로그인 API 연결. 취향 조사 화면(01-1)을 만들면 첫 로그인은 그쪽으로 이동
const login = () => router.replace('/');

// 피그마 00. 로그인 · 소셜 계정 선택
export default function LoginScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <ScrollView bounces={false} showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* 상태 표시줄이 큰 기기에서는 피그마 위 여백(56)보다 안전 영역을 우선 */}
        <View style={[styles.hero, { paddingTop: Math.max(56, insets.top) }]}>
          <View style={styles.logo}>
            <View style={styles.logoIcon}>
              <Image source={require('@/assets/icons/heart-logo.svg')} style={styles.heart} />
            </View>
            <Text style={styles.logoText}>RE:ROUTE</Text>
          </View>

          <Text style={styles.heroEyebrow}>FOR OUR PERFECT DAY</Text>
          <Text accessibilityRole="header" style={styles.heroTitle}>
            {'좋아하는 것들로\n우리의 하루를 이어요'}
          </Text>
          <Text style={styles.heroDescription}>취향에 꼭 맞는 장소부터 가장 편한 동선까지</Text>

          <View style={styles.features}>
            <FeatureCard icon={require('@/assets/icons/utensils.svg')} label="맛집 고르기" />
            <FeatureCard icon={require('@/assets/icons/map-pin-large.svg')} label="여행지 보기" raised />
            <FeatureCard icon={require('@/assets/icons/route-line.svg')} label="코스 짜기" />
          </View>
        </View>

        <View style={[styles.welcome, { paddingBottom: Math.max(40, insets.bottom) }]}>
          <Text style={styles.eyebrow}>WELCOME</Text>
          <Text accessibilityRole="header" style={styles.title}>
            {'우리만의 완벽한\n데이트 코스를 만들어보세요'}
          </Text>
          <Text style={styles.description}>
            {'간편하게 로그인하고 각자만의 취향을 알려주세요.\n나머지는 브이데이트가 준비 할게요.'}
          </Text>

          <View style={styles.buttons}>
            <SocialButton provider="kakao" onPress={login} />
            <SocialButton provider="google" onPress={login} />
            <SocialButton provider="apple" onPress={login} />
          </View>

          <Text style={styles.terms}>
            {'계속 진행하면 서비스 이용약관 및 개인정보 처리방침에\n동의하는 것으로 간주됩니다.'}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.surface.white },
  content: { flexGrow: 1 },

  hero: {
    paddingHorizontal: 28,
    paddingBottom: 64, // 카드 아래 24 + 흰 영역이 겹치는 40
    backgroundColor: COLORS.brand.primary,
  },
  logo: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 48 },
  logoIcon: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: COLORS.surface.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heart: { width: 16, height: 16 },
  logoText: { ...TYPOGRAPHY.b04.bold, color: COLORS.surface.white, opacity: 0.9 },
  heroEyebrow: { ...TYPOGRAPHY.cap02.extraBold, color: COLORS.surface.white, opacity: 0.7, marginBottom: 10 },
  heroTitle: { ...TYPOGRAPHY.h04.bold, color: COLORS.surface.white, marginBottom: SPACE[16] },
  heroDescription: { ...TYPOGRAPHY.b04.regular, color: COLORS.surface.white, opacity: 0.85, marginBottom: 40 },
  features: { flexDirection: 'row', gap: 14 },

  welcome: {
    flexGrow: 1,
    marginTop: -40,
    paddingTop: 36,
    paddingHorizontal: 28,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: COLORS.surface.white,
    boxShadow: '0px -4px 20px rgba(0, 0, 0, 0.08)',
  },
  eyebrow: { ...TYPOGRAPHY.cap02.heavy, color: COLORS.brand.accent, marginBottom: SPACE[12] },
  title: { ...TYPOGRAPHY.h06.extraBold, color: COLORS.login.title, marginBottom: SPACE[12] },
  description: { ...TYPOGRAPHY.b04.regular, color: COLORS.login.description, marginBottom: SPACE[24] },
  buttons: { gap: SPACE[12], marginBottom: SPACE[16] },
  terms: { ...TYPOGRAPHY.cap01.regular, color: COLORS.login.terms, textAlign: 'center' },
});
