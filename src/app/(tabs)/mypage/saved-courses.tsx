import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Header, SavedCourseCard, SectionTitle, Toast } from '@/components/common';
import { PlacesStatus } from '@/components/places/PlacesStatus';
import { COLORS } from '@/constants/colors';
import { SPACE } from '@/constants/spacing';
import { useDeleteSavedCourse, useSavedCourses } from '@/hooks/useCourses';

// 피그마 05-6. 마이페이지 · 저장한 데이트 코스
export default function SavedCoursesScreen() {
  const query = useSavedCourses();
  const courses = query.data?.courses ?? [];
  const { mutate: remove, isPending: removing } = useDeleteSavedCourse();
  const [toast, setToast] = useState<string | null>(null);
  const hideToast = useCallback(() => setToast(null), []);

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <Header title="마이페이지" onBack={() => router.dismissTo('/mypage')} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <SectionTitle eyebrow="SAVED COURSES" title="저장한 데이트 코스" />
        {courses.map(({ id, ...course }) => (
          <SavedCourseCard
            key={id}
            {...course}
            onPress={() => router.push({ pathname: '/course-result', params: { id } })}
            onDelete={() => !removing && remove(id, { onError: (error) => setToast(error.message) })}
          />
        ))}
        {courses.length === 0 && (
          <PlacesStatus
            loading={query.isPending}
            error={query.error?.message}
            onRetry={query.refetch}
            emptyMessage="저장한 코스가 없어요"
            style={styles.empty}
          />
        )}
      </ScrollView>
      {toast !== null && <Toast message={toast} onHide={hideToast} style={styles.toast} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.surface.canvas },
  content: { paddingTop: SPACE[20], paddingBottom: SPACE[24], paddingHorizontal: SPACE[20], gap: SPACE[16] },
  empty: { marginTop: SPACE[24] },
  toast: { position: 'absolute', bottom: SPACE[24] },
});
