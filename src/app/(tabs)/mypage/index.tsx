import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Header, SmallButton, Toast } from '@/components/common';
import { MenuRow } from '@/components/mypage/MenuRow';
import { ToggleSwitch } from '@/components/mypage/ToggleSwitch';
import { COLORS } from '@/constants/colors';
import { SPACE } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';
import { useSavedCourses } from '@/hooks/useCourses';
import { useLogout, useMe } from '@/hooks/useMe';
import { useTaste } from '@/hooks/useTaste';
import { useAuthStore } from '@/store/authStore';
import { toTasteAnswers } from '@/types/taste.mappers';

const PROVIDER_LABEL = { kakao: '카카오', google: 'Google', apple: 'Apple' };

// 피그마 05-1. 마이페이지 · 기본
export default function MyPageScreen() {
  // TODO: 알림 설정 API 연결
  const [notificationOn, setNotificationOn] = useState(true);
  const { data: taste } = useTaste();
  const activities = taste ? toTasteAnswers(taste).activities : [];
  const { data: saved } = useSavedCourses(1); // 개수(total)만 씀
  const [toastVisible, setToastVisible] = useState(false);
  const hideToast = useCallback(() => setToastVisible(false), []);

  // TODO: 프로필 수정 · 지난 데이트 기록 화면을 만들면 각각 연결. 그전까지는 준비 중 알림
  const showPreparing = () => setToastVisible(true);

  const loggedIn = useAuthStore((state) => state.token !== null);
  const { data: me } = useMe();
  // 이름은 사용자가 동의하지 않으면 없음
  const name = me?.nickname ?? (loggedIn ? '회원' : '게스트');
  const { mutate: logout } = useLogout();
  const logoutAndLeave = () =>
    logout(undefined, {
      onSettled: () => {
        if (router.canDismiss()) router.dismissAll();
        router.replace('/login');
      },
    });

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <Header title="마이페이지" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={[styles.card, styles.profile]}>
          <View style={styles.avatar}>
            <Text style={styles.initial}>{name.charAt(0)}</Text>
          </View>
          <View style={styles.profileTexts}>
            <Text style={styles.name} numberOfLines={1}>
              {name} 님
            </Text>
            {me?.email && (
              <Text style={styles.email} numberOfLines={1}>
                {me.email}
              </Text>
            )}
            <Text style={styles.loginMethod} numberOfLines={1}>
              {me ? `${PROVIDER_LABEL[me.provider]} 계정으로 로그인` : loggedIn ? '' : '로그인 전이에요'}
            </Text>
          </View>
          <SmallButton label="수정" accessibilityLabel="프로필 수정" onPress={showPreparing} />
        </View>

        <View style={[styles.card, styles.menu]}>
          <Text style={styles.section}>커플 관리</Text>
          <View style={styles.coupleRows}>
            <MenuRow
              icon={require('@/assets/icons/menu-link.svg')}
              iconSize={18}
              label="연인 연결 및 관리"
              description="초대 코드로 연결해요"
              onPress={() => router.push('/mypage/couple-connect')}
            />
          </View>
          <View style={styles.divider} />

          <Text style={styles.section}>나의 데이트</Text>
          <View style={styles.dateRows}>
            <MenuRow
              icon={require('@/assets/icons/menu-heart.svg')}
              label="나의 취향 수정"
              description={activities.join(' · ') || '좋아하는 데이트를 알려주세요'}
              onPress={() => router.push('/mypage/taste')}
            />
            <MenuRow
              icon={require('@/assets/icons/menu-bookmark.svg')}
              label="저장한 데이트 코스"
              description={saved ? `${saved.total}개의 코스` : '저장한 코스를 모아 볼 수 있어요'}
              onPress={() => router.push('/mypage/saved-courses')}
            />
            <MenuRow
              icon={require('@/assets/icons/menu-clock.svg')}
              label="지난 데이트 기록"
              description="추억과 만족도를 기록해요"
              onPress={showPreparing}
            />
          </View>
          <View style={styles.divider} />

          <Text style={styles.section}>계정 및 설정</Text>
          <View style={styles.accountRows}>
            <View style={styles.notification}>
              <Image source={require('@/assets/icons/menu-bell.svg')} style={styles.bell} />
              <Text style={styles.notificationLabel}>알림 설정</Text>
              <ToggleSwitch
                value={notificationOn}
                onValueChange={setNotificationOn}
                accessibilityLabel="알림 설정"
              />
            </View>
            <MenuRow
              icon={require('@/assets/icons/menu-logout.svg')}
              iconSize={18}
              label="로그아웃"
              onPress={logoutAndLeave}
            />
          </View>
        </View>
      </ScrollView>
      {toastVisible && <Toast message="준비 중인 메뉴에요" onHide={hideToast} style={styles.toast} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.surface.canvas },
  content: { paddingTop: SPACE[20], paddingBottom: SPACE[24], paddingLeft: 20, paddingRight: 16, gap: SPACE[16] },
  card: {
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border.default,
    backgroundColor: COLORS.surface.white,
  },

  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    paddingVertical: 26, // 피그마 카드 높이 113
    paddingLeft: 18,
    paddingRight: 17,
  },
  avatar: {
    width: 59,
    height: 59,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.brand.soft,
  },
  initial: { ...TYPOGRAPHY.h10.bold, color: COLORS.brand.strong },
  profileTexts: { flex: 1, gap: 6 },
  name: { ...TYPOGRAPHY.b01.bold, color: COLORS.text.primary },
  email: { ...TYPOGRAPHY.cap02.regular, color: COLORS.text.muted },
  loginMethod: { ...TYPOGRAPHY.cap03.regular, color: COLORS.text.muted },

  menu: { paddingTop: SPACE[24], paddingBottom: 22, paddingHorizontal: SPACE[16] },
  section: { ...TYPOGRAPHY.cap03.regular, color: COLORS.mypage.section },
  divider: { height: 1, marginVertical: SPACE[20], backgroundColor: COLORS.border.subtle },
  coupleRows: { marginTop: 18 },
  dateRows: { marginTop: SPACE[12], gap: 28 },
  accountRows: { marginTop: 22, gap: 35 },
  notification: { flexDirection: 'row', gap: SPACE[16] },
  bell: { width: 16, height: 16 },
  notificationLabel: { ...TYPOGRAPHY.b04.bold, flex: 1, color: COLORS.text.primary },

  toast: { position: 'absolute', bottom: SPACE[24] },
});
