import * as Clipboard from 'expo-clipboard';
import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, Header, SectionTitle, SmallButton, TextField, Toast } from '@/components/common';
import { CoupleAvatars } from '@/components/mypage/CoupleAvatars';
import { COLORS } from '@/constants/colors';
import { RADIUS, SPACE } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';
import { COUPLE, PROFILE } from '@/mocks/mypage';

// 피그마 05-2 · 05-3 (초대 코드 입력 전 · 완료), 05-4 (연결 완료)
export default function CoupleConnectScreen() {
  const [partnerCode, setPartnerCode] = useState('');
  // TODO: 연결 상태 · 연결하기 · 연결 해제 API 연결. 그전까지는 화면을 나가면 초기화됨
  const [connected, setConnected] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const hideToast = useCallback(() => setToastVisible(false), []);

  const copyCode = async () => {
    if (await Clipboard.setStringAsync(COUPLE.inviteCode)) setToastVisible(true);
  };

  const disconnect = () => {
    setPartnerCode('');
    setConnected(false);
  };

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <Header title="마이페이지" onBack={() => router.dismissTo('/mypage')} />
      <ScrollView
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <SectionTitle eyebrow="COUPLE CONNECT" title="연인 연결" />

        {connected ? (
          <View style={styles.connected}>
            <CoupleAvatars names={[PROFILE.name, COUPLE.partnerName]} />
            <Text style={styles.connectedTitle}>{COUPLE.partnerName} 님과 연결되었어요</Text>
            <Text style={styles.since}>{COUPLE.connectedDate}부터 함께 계획 중</Text>
            <Button label="연결 해제" tone="muted" onPress={disconnect} style={styles.disconnect} />
          </View>
        ) : (
          <>
            <View style={styles.card}>
              <Text style={styles.label}>내 초대 코드</Text>
              <View style={styles.codeBox}>
                <Text selectable style={styles.code}>
                  {COUPLE.inviteCode}
                </Text>
                <SmallButton
                  label="복사"
                  accessibilityLabel="내 초대 코드 복사"
                  onPress={copyCode}
                  style={styles.copy}
                />
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.label}>상대방 초대 코드</Text>
              <TextField
                accessibilityLabel="상대방 초대 코드"
                placeholder="초대 코드를 입력하세요"
                placeholderTextColor={COLORS.text.disabled}
                autoCapitalize="characters"
                autoCorrect={false}
                value={partnerCode}
                onChangeText={setPartnerCode}
                style={styles.input}
              />
              <Button label="연결하기" disabled={!partnerCode.trim()} onPress={() => setConnected(true)} />
            </View>
          </>
        )}
      </ScrollView>
      {toastVisible && <Toast message="초대 코드를 복사했어요" onHide={hideToast} style={styles.toast} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.surface.canvas },
  content: { paddingTop: SPACE[20], paddingBottom: SPACE[24], paddingHorizontal: SPACE[20], gap: SPACE[20] },
  card: {
    paddingVertical: SPACE[24],
    paddingHorizontal: 18,
    gap: SPACE[16],
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border.default,
    backgroundColor: COLORS.surface.white,
  },
  label: { ...TYPOGRAPHY.cap03.regular, color: COLORS.mypage.section },
  codeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: SPACE[16],
    borderRadius: RADIUS[12],
    backgroundColor: COLORS.brand.soft,
  },
  code: { ...TYPOGRAPHY.b01.bold, color: COLORS.brand.strong },
  copy: { width: 50 },
  input: { ...TYPOGRAPHY.b04.regular, height: 46, color: COLORS.text.strong },

  connected: { paddingVertical: SPACE[24], paddingHorizontal: 18, gap: SPACE[12], alignItems: 'center' },
  connectedTitle: { ...TYPOGRAPHY.h12.bold, textAlign: 'center', color: COLORS.text.primary },
  since: { ...TYPOGRAPHY.b05.regular, textAlign: 'center', color: COLORS.text.muted },
  disconnect: { alignSelf: 'stretch', marginTop: SPACE[8] }, // 위 문구와 20

  toast: { position: 'absolute', bottom: SPACE[24] },
});
