import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Header, SavedCourseCard, SectionTitle } from '@/components/common';
import { COLORS } from '@/constants/colors';
import { SPACE } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';
import { SAVED_COURSES } from '@/mocks/savedCourses';

// 피그마 05-6. 마이페이지 · 저장한 데이트 코스
export default function SavedCoursesScreen() {
  // TODO: 저장한 코스 조회 · 삭제 API 연결. 그전까지는 화면을 나가면 초기화됨
  const [courses, setCourses] = useState(SAVED_COURSES);

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <Header title="마이페이지" onBack={() => router.dismissTo('/mypage')} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <SectionTitle eyebrow="SAVED COURSES" title="저장한 데이트 코스" />
        {/* TODO: 코스 상세 화면이 생기면 onPress로 연결 */}
        {courses.map(({ id, ...course }) => (
          <SavedCourseCard
            key={id}
            {...course}
            onDelete={() => setCourses(courses.filter((item) => item.id !== id))}
          />
        ))}
        {courses.length === 0 && <Text style={styles.empty}>저장한 코스가 없어요</Text>}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.surface.canvas },
  content: { paddingTop: SPACE[20], paddingBottom: SPACE[24], paddingHorizontal: SPACE[20], gap: SPACE[16] },
  empty: { ...TYPOGRAPHY.b04.regular, marginTop: SPACE[24], textAlign: 'center', color: COLORS.text.muted },
});
