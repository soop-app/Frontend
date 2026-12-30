import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { TextButton } from '@/components/common';
import { RecentCourseCard } from '@/components/home/RecentCourseCard';
import { RecommendedPlaceCard } from '@/components/home/RecommendedPlaceCard';
import { SearchCard, type SearchConditions, type SearchField } from '@/components/home/SearchCard';
import { COLORS } from '@/constants/colors';
import { TYPOGRAPHY } from '@/constants/typography';
import { RECENT_COURSE, RECOMMENDED_PLACES, USER } from '@/mocks/home';

// 780 → 13:00
const formatTime = (minutes: number) =>
  [Math.floor(minutes / 60), minutes % 60].map((n) => String(n).padStart(2, '0')).join(':');

// TODO: 장소 검색 API를 연결하면 검색어 · 이동 수단도 함께 넘김
const search = ({ region, date, start, end, budget, filters }: SearchConditions) =>
  router.push({
    pathname: '/places',
    params: {
      region,
      date: `${date.getMonth() + 1}월 ${date.getDate()}일`,
      time: `${formatTime(start)} - ${formatTime(end)}`,
      budget,
      filters: filters.join(','),
    },
  });

// 피그마 02. 홈 (02-1 ~ 02-8)
export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const [openField, setOpenField] = useState<SearchField | null>(null);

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
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.places}
          contentContainerStyle={styles.placesContent}
        >
          {RECOMMENDED_PLACES.map(({ id, ...place }) => (
            <RecommendedPlaceCard key={id} {...place} />
          ))}
        </ScrollView>

        {/* TODO: 완성된 코스 화면(04-2)을 만들면 onPress 연결 */}
        <RecentCourseCard {...RECENT_COURSE} style={styles.recentCourse} />

        {openField !== null && (
          // 선택 목록이 열려 있을 때 카드 바깥을 누르면 닫힘 (카드는 zIndex로 이 위에 있음)
          <Pressable
            accessibilityLabel="선택 목록 닫기"
            onPress={() => setOpenField(null)}
            style={[StyleSheet.absoluteFill, styles.backdrop]}
          />
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.surface.canvas },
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
  placesContent: { paddingHorizontal: 22, gap: 12 },
  recentCourse: { marginTop: 23, marginHorizontal: 22 },
});
