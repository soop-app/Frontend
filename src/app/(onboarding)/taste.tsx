import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import { BackHandler, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Progress, Selection, TextButton, Toast } from '@/components/common';
import { COLORS } from '@/constants/colors';
import { SPACE } from '@/constants/spacing';
import { TASTE_QUESTIONS } from '@/constants/tasteQuestions';
import { TYPOGRAPHY } from '@/constants/typography';
import { useSaveTaste } from '@/hooks/useTaste';
import { toTaste } from '@/types/taste.mappers';
import type { TasteAnswers } from '@/types/taste.types';
import { toggleOption } from '@/utils/toggleOption';

// 로그인 화면이 뒤에 남지 않게 비우고 홈으로
const goHome = () => {
  if (router.canDismiss()) router.dismissAll();
  router.replace('/');
};

// 피그마 01-1 ~ 01-5. 취향 조사
export default function TasteScreen() {
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<TasteAnswers>({});
  const { mutate: saveTaste, isPending: saving, error, reset } = useSaveTaste();
  const hideError = useCallback(() => reset(), [reset]);

  const question = TASTE_QUESTIONS[step - 1];
  const selected = answers[question.id] ?? [];
  const isLast = step === TASTE_QUESTIONS.length;

  // 안드로이드 뒤로 가기 버튼도 화면을 나가지 않고 이전 질문으로
  useEffect(() => {
    if (Platform.OS !== 'android' || step === 1) return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      setStep(step - 1);
      return true;
    });
    return () => subscription.remove();
  }, [step]);

  const toggle = (option: string) => {
    setAnswers({ ...answers, [question.id]: toggleOption(selected, option, question.multiple) });
  };

  const goPrev = () => {
    if (step > 1) setStep(step - 1);
    else if (router.canGoBack()) router.back();
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />
      {/* key: 질문이 바뀌면 스크롤을 맨 위로 */}
      <ScrollView key={step} showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <TextButton variant="skip" onPress={goHome} style={styles.skip} />
        <Progress step={step} total={TASTE_QUESTIONS.length} label="취향 알아보기" style={styles.progress} />

        <Text style={styles.number}>{String(step).padStart(2, '0')}</Text>
        <Text accessibilityRole="header" style={styles.title}>
          {question.title}
        </Text>
        <Text style={styles.description}>{question.description}</Text>

        <View accessibilityRole={question.multiple ? undefined : 'radiogroup'} style={styles.options}>
          {question.options.map((option) => (
            <Selection
              key={option}
              label={option}
              selected={selected.includes(option)}
              accessibilityRole={question.multiple ? 'checkbox' : 'radio'}
              onPress={() => toggle(option)}
            />
          ))}
        </View>
        {question.multiple && <Text style={styles.hint}>여러 개 선택할 수 있어요</Text>}
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(10, insets.bottom) }]}>
        <Button label="이전" tone="secondary" nav="prev" onPress={goPrev} style={styles.prev} />
        {isLast ? (
          <Button
            label="취향 저장하고 시작하기"
            icon={require('@/assets/icons/check-thin.svg')}
            disabled={selected.length === 0 || saving}
            onPress={() => saveTaste(toTaste(answers), { onSuccess: goHome })}
            style={styles.save}
          />
        ) : (
          <Button
            label="다음"
            nav="next"
            disabled={selected.length === 0}
            onPress={() => setStep(step + 1)}
            style={styles.next}
          />
        )}
      </View>
      {error && <Toast message={error.message} onHide={hideError} style={styles.toast} />}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.surface.canvas },
  content: { paddingTop: 28, paddingHorizontal: 23, paddingBottom: SPACE[24] },
  skip: { alignSelf: 'flex-end', marginRight: 2 },
  progress: { marginTop: 41 },

  number: { ...TYPOGRAPHY.b03.bold, color: COLORS.onboarding.step, marginTop: 51 },
  title: { ...TYPOGRAPHY.h04.bold, color: COLORS.text.primary, marginTop: 11 },
  description: { ...TYPOGRAPHY.b03.regular, color: COLORS.onboarding.description, marginTop: SPACE[12] },
  options: { gap: SPACE[12], marginTop: 36 },
  hint: { ...TYPOGRAPHY.cap01.regular, color: COLORS.onboarding.hint, marginTop: 18 },

  footer: {
    flexDirection: 'row',
    gap: SPACE[12],
    paddingTop: 17,
    paddingLeft: 18,
    paddingRight: 17,
    borderTopWidth: 1,
    borderTopColor: COLORS.border.subtle,
    backgroundColor: COLORS.surface.white,
  },
  prev: { width: 109 },
  next: { flex: 1 },
  save: { flex: 1, height: 53, gap: SPACE[8] },
  toast: { position: 'absolute', bottom: 100 }, // 아래 버튼 영역 위
});
