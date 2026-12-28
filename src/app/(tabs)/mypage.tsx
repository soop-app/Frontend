import { Image } from 'expo-image';
import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Header, Toast } from '@/components/common';
import { MenuRow } from '@/components/mypage/MenuRow';
import { ToggleSwitch } from '@/components/mypage/ToggleSwitch';
import { COLORS } from '@/constants/colors';
import { SPACE } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';
import { PROFILE } from '@/mocks/mypage';

// 피그마 05-1. 마이페이지 · 기본
export default function MyPageScreen() {
  // TODO: 알림 설정 API 연결
  const [notificationOn, setNotificationOn] = useState(true);
  const [toastVisible, setToastVisible] = useState(false);
  const hideToast = useCallback(() => setToastVisible(false), []);

  // TODO: 05-2 ~ 05-6 화면과 로그아웃을 만들면 각각 연결. 그전까지는 준비 중 알림
  const showPreparing = () => setToastVisible(true);

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <Header title="마이페이지" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={[styles.card, styles.profile]}>
          <View style={styles.avatar}>
            <Text style={styles.initial}>{PROFILE.name.charAt(0)}</Text>
          </View>
          <View style={styles.profileTexts}>
            <Text style={styles.name} numberOfLines={1}>
              {PROFILE.name} 님
            </Text>
            <Text style={styles.email} numberOfLines={1}>
              {PROFILE.email}
            </Text>
            <Text style={styles.loginMethod} numberOfLines={1}>
              {PROFILE.loginMethod}
            </Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="프로필 수정"
            hitSlop={8}
            onPress={showPreparing}
            style={({ pressed }) => [styles.edit, pressed && styles.pressed]}
          >
            <Text style={styles.editLabel}>수정</Text>
          </Pressable>
        </View>

        <View style={[styles.card, styles.menu]}>
          <Text style={styles.section}>커플 관리</Text>
          <View style={styles.coupleRows}>
            <MenuRow
              icon={require('@/assets/icons/menu-link.svg')}
              iconSize={18}
              label="연인 연결 및 관리"
              description="초대 코드로 연결해요"
              onPress={showPreparing}
            />
          </View>
          <View style={styles.divider} />

          <Text style={styles.section}>나의 데이트</Text>
          <View style={styles.dateRows}>
            <MenuRow
              icon={require('@/assets/icons/menu-heart.svg')}
              label="나의 취향 수정"
              description={PROFILE.tastes.join(' · ')}
              onPress={showPreparing}
            />
            <MenuRow
              icon={require('@/assets/icons/menu-bookmark.svg')}
              label="저장한 데이트 코스"
              description={`${PROFILE.savedCourseCount}개의 코스`}
              onPress={showPreparing}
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
              onPress={showPreparing}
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
  pressed: { opacity: 0.6 },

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
  edit: {
    width: 38,
    height: 28,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border.default,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editLabel: { ...TYPOGRAPHY.cap02.regular, color: COLORS.text.muted },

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
