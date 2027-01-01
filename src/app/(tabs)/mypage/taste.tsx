import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, Chip, Header, SectionTitle, Toast } from '@/components/common';
import { COLORS } from '@/constants/colors';
import { SPACE } from '@/constants/spacing';
import { TASTE_QUESTIONS } from '@/constants/tasteQuestions';
import { TYPOGRAPHY } from '@/constants/typography';
import { useSaveTaste, useTaste } from '@/hooks/useTaste';
import { toTaste, toTasteAnswers } from '@/types/taste.mappers';
import type { TasteAnswers } from '@/types/taste.types';
import { toggleOption } from '@/utils/toggleOption';

// 피그마 05-5. 마이페이지 · 나의 취향 수정
export default function EditTasteScreen() {
  const { data: saved, error: loadError } = useTaste();
  const { mutate: saveTaste, isPending: saving } = useSaveTaste();
  // 고치기 전에는 저장된 취향을 보여줌
  const [edited, setEdited] = useState<TasteAnswers | null>(null);
  const answers = edited ?? (saved ? toTasteAnswers(saved) : {});
  const [toast, setToast] = useState<string | null>(null);
  const hideToast = useCallback(() => setToast(null), []);

  // 취향 조사(01)처럼 질문마다 하나 이상 골라야 저장 가능
  const incomplete = TASTE_QUESTIONS.some(({ id }) => !answers[id]?.length);

  const save = () =>
    saveTaste(toTaste(answers), {
      onSuccess: () => setToast('취향을 저장했어요'),
      onError: (error) => setToast(error.message),
    });

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <Header title="마이페이지" onBack={() => router.dismissTo('/mypage')} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <SectionTitle eyebrow="MY TASTE" title="나의 취향" />

        {TASTE_QUESTIONS.map(({ id, title, options, multiple }) => (
          <View key={id} style={styles.question}>
            <Text style={styles.questionTitle}>{title}</Text>
            <View
              accessibilityRole={multiple ? undefined : 'radiogroup'}
              accessibilityLabel={title}
              style={styles.options}
            >
              {options.map((option) => {
                const selected = answers[id]?.includes(option) ?? false;
                return (
                  <Chip
                    key={option}
                    label={option}
                    selected={selected}
                    accessibilityRole={multiple ? 'checkbox' : 'radio'}
                    accessibilityState={{ checked: selected }}
                    aria-checked={selected}
                    onPress={() => setEdited({ ...answers, [id]: toggleOption(answers[id] ?? [], option, multiple) })}
                    style={selected ? styles.chipSelected : styles.chip}
                  />
                );
              })}
            </View>
          </View>
        ))}

        <Button label="변경 내용 저장" disabled={incomplete || saving} onPress={save} style={styles.save} />
      </ScrollView>
      {(toast ?? loadError) && (
        <Toast message={toast ?? loadError!.message} onHide={hideToast} style={styles.toast} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.surface.canvas },
  content: { paddingTop: SPACE[20], paddingBottom: SPACE[24], paddingHorizontal: SPACE[20], gap: SPACE[16] },
  question: { gap: SPACE[12] },
  questionTitle: { ...TYPOGRAPHY.b04.bold, color: COLORS.text.primary },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACE[8] },
  // 05-5는 칩 여백과 선택 색이 공통 Chip(장소 탐색 기준)과 다름. 테두리 1 + 14 = 피그마 여백 15
  chip: { paddingHorizontal: 14 },
  chipSelected: {
    paddingHorizontal: 15,
    backgroundColor: COLORS.surface.selected,
    borderColor: COLORS.border.selected,
  },
  save: { marginHorizontal: 8 },
  toast: { position: 'absolute', bottom: SPACE[24] },
});
