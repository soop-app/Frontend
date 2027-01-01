import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { TextButton, Toast } from '@/components/common';
import { RecentCourseCard } from '@/components/home/RecentCourseCard';
import { RecommendedPlaceCard } from '@/components/home/RecommendedPlaceCard';
import { PlacesStatus } from '@/components/places/PlacesStatus';
import { SearchCard, type SearchConditions, type SearchField } from '@/components/home/SearchCard';
import { BUDGETS } from '@/constants/budgets';
import { COLORS } from '@/constants/colors';
import { TYPOGRAPHY } from '@/constants/typography';
import { useSaveCartSettings } from '@/hooks/useCart';
import { useSavedCourses } from '@/hooks/useCourses';
import { useRecommendedPlaces } from '@/hooks/usePlaces';
import { USER } from '@/mocks/home';
import { useConditionsStore } from '@/store/conditionsStore';
import { toPlacesParams } from '@/utils/courseConditions';
import { toDateString } from '@/utils/formatDate';

// 피그마 02. 홈 (02-1 ~ 02-8)
export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const setConditions = useConditionsStore((state) => state.setConditions);
  const [openField, setOpenField] = useState<SearchField | null>(null);

  const { data: saved } = useSavedCourses(1);
  const recentCourse = saved?.courses[0];
  const { mutate: saveSettings, isPending: saving } = useSaveCartSettings();
  const [toast, setToast] = useState<string | null>(null);
  const hideToast = useCallback(() => setToast(null), []);
  const recommended = useRecommendedPlaces({ date: toDateString(new Date()), limit: 10 });

  const search = ({ keyword, region, date, start, end, budget, transport, filters }: SearchConditions) => {
    if (saving) return; // 두 번 눌러도 화면을 한 번만 엶
    const conditions = { region, date: toDateString(date), start, end, budget, transport };
    // 내 코스 화면과 최적 경로에서 쓰는 설정. 저장하지 못하면 예전 예산이 남으므로 넘어가지 않고 알림
    const { min, max } = BUDGETS.find(({ label }) => label === budget)!;
    saveSettings(
      { transport, budgetMin: min, budgetMax: max },
      {
        onSuccess: () => {
          setConditions(conditions);
          router.push({
            pathname: '/places',
            params: { ...toPlacesParams(conditions), q: keyword.trim(), filters: filters.join(',') },
          });
        },
        onError: (error) => setToast(error.message),
      },
    );
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <View style={styles.greeting}>
            <Text style={styles.eyebrow}>HELLO, {USER.englishName}</Text>
            <Text accessibilityRole="header" style={styles.title}>
              {'오늘은 어디서\n데이트할까?'}
            </Text>
            <Text style={styles.description}>우리 취향에 딱 맞는 하루를 함께 만들어요.</Text>
          </View>
          <View style={styles.profile}>
            <Text style={styles.profileLabel}>{USER.name.charAt(0)}</Text>
          </View>
        </View>

        <SearchCard
          open={openField}
          onOpenChange={setOpenField}
          onSearch={search}
          style={styles.searchCard}
        />

        <View style={styles.sectionHeader}>
          <View style={styles.sectionTexts}>
            <Text style={styles.eyebrow}>FOR YOUR TASTE</Text>
            <Text accessibilityRole="header" style={styles.sectionTitle} numberOfLines={1}>
              {USER.name}님 취향에 딱 맞아요
            </Text>
          </View>
          <TextButton variant="more" onPress={() => router.push('/places')} style={styles.more} />
        </View>
        {recommended.data?.length ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.places}
            contentContainerStyle={styles.placesContent}
          >
            {recommended.data.map((place) => (
              <RecommendedPlaceCard key={place.id} place={place} />
            ))}
          </ScrollView>
        ) : (
          <PlacesStatus
            loading={recommended.isFetching}
            error={recommended.error?.message}
            onRetry={recommended.refetch}
            emptyMessage="아직 추천할 장소가 없어요"
            style={styles.placesStatus}
          />
        )}

        {recentCourse && (
          <RecentCourseCard
            title={recentCourse.title}
            summary={recentCourse.summary}
            onPress={() => router.push({ pathname: '/course-result', params: { id: recentCourse.id } })}
            style={styles.recentCourse}
          />
        )}

        {openField !== null && (
          // 선택 목록이 열려 있을 때 카드 바깥을 누르면 닫힘 (카드는 zIndex로 이 위에 있음)
          <Pressable
            accessibilityLabel="선택 목록 닫기"
            onPress={() => setOpenField(null)}
            style={[StyleSheet.absoluteFill, styles.backdrop]}
          />
        )}
      </ScrollView>
      {toast !== null && <Toast message={toast} onHide={hideToast} style={styles.toast} />}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.surface.canvas },
  toast: { position: 'absolute', bottom: 24 },
  content: { paddingTop: 28, paddingBottom: 24 },
  header: { marginLeft: 22, marginRight: 16, flexDirection: 'row' },
  greeting: { flex: 1 },
  eyebrow: { ...TYPOGRAPHY.cap02BoldTracking2, lineHeight: 12, color: COLORS.brand.strong },
  title: { ...TYPOGRAPHY.h01.extraBold, marginTop: 13, color: COLORS.text.primary },
  description: { ...TYPOGRAPHY.b04.regular, lineHeight: 16, marginTop: 12, color: COLORS.text.muted },
  profile: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.brand.soft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileLabel: { ...TYPOGRAPHY.b02.bold, color: COLORS.brand.strong },
  searchCard: { marginTop: 26, marginHorizontal: 22, zIndex: 2 },
  backdrop: { zIndex: 1 },
  sectionHeader: { marginTop: 16, marginLeft: 22, marginRight: 26, flexDirection: 'row', alignItems: 'flex-end' },
  sectionTexts: { flex: 1 },
  sectionTitle: { ...TYPOGRAPHY.h07.extraBold, lineHeight: 29, marginTop: 13, color: COLORS.text.primary },
  more: { alignSelf: 'flex-end', marginBottom: 2 },
  places: { marginTop: 20 },
  placesStatus: { height: 235, marginTop: 20 }, // 추천 카드와 같은 높이
  placesContent: { paddingHorizontal: 22, gap: 12 },
  recentCourse: { marginTop: 23, marginHorizontal: 22 },
});
