import { Image } from 'expo-image';
import { useState, type ReactNode } from 'react';
import { Keyboard, Pressable, StyleSheet, Text, TextInput, View, type StyleProp, type ViewStyle } from 'react-native';

import {
  Button,
  Calendar,
  Chip,
  Select,
  SelectList,
  TransportChip,
  type SelectOption,
  type Transport,
} from '@/components/common';
import { BUDGETS } from '@/constants/budgets';
import { COLORS } from '@/constants/colors';
import { TYPOGRAPHY } from '@/constants/typography';
import { useRegions } from '@/hooks/usePlaces';

export type SearchField = 'region' | 'date' | 'start' | 'end' | 'budget';

export type SearchConditions = {
  keyword: string;
  region: string;
  date: Date;
  /** 자정부터 지난 분 (예: 오후 1시 = 780) */
  start: number;
  end: number;
  budget: string;
  transport: Transport;
  filters: string[];
};

type SearchCardProps = {
  /** 펼쳐진 선택 목록. 카드 바깥을 눌러 닫을 수 있도록 화면에서 관리 */
  open: SearchField | null;
  onOpenChange: (field: SearchField | null) => void;
  onSearch: (conditions: SearchConditions) => void;
  style?: StyleProp<ViewStyle>;
};

const toOptions = (labels: string[]): SelectOption<string>[] => labels.map((label) => ({ value: label, label }));
// 서버에서 지역 목록을 받기 전이나 받지 못했을 때
const DEFAULT_REGIONS = ['성수동', '홍대', '강남'];
const BUDGET_OPTIONS = toOptions(BUDGETS.map(({ label }) => label));
const FILTERS = ['식당', '카페', '전시', '영화', '체험', '실내'];

// 780 → 오후 01:00
const formatTime = (minutes: number) => {
  const hour = Math.floor(minutes / 60);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${hour < 12 ? '오전' : '오후'} ${pad(hour % 12 || 12)}:${pad(minutes % 60)}`;
};

// 오전 6시부터 오후 11시 30분까지 30분 간격
const TIMES: SelectOption<number>[] = Array.from({ length: 36 }, (_, i) => {
  const value = 6 * 60 + i * 30;
  return { value, label: formatTime(value) };
});
const START_TIMES = TIMES.slice(0, -1); // 마지막 시간은 종료 시간으로만

// 피그마 02 홈 · 데이트 검색 카드 (02-1 ~ 02-8)
export function SearchCard({ open, onOpenChange, onSearch, style }: SearchCardProps) {
  const { data: regions = DEFAULT_REGIONS } = useRegions();
  const [keyword, setKeyword] = useState('');
  const [region, setRegion] = useState<string>();
  const [date, setDate] = useState(() => new Date());
  const [start, setStart] = useState<number>();
  const [end, setEnd] = useState<number>();
  const [budget, setBudget] = useState<string>();
  const [transport, setTransport] = useState<Transport>('walk');
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState<string[]>([]);

  const endTimes = start === undefined ? TIMES : TIMES.filter(({ value }) => value > start);
  const complete = region !== undefined && start !== undefined && end !== undefined && budget !== undefined;

  const openField = (field: SearchField) => {
    Keyboard.dismiss();
    onOpenChange(field);
  };
  const close = () => onOpenChange(null);

  const selectStart = (value: number) => {
    setStart(value);
    if (end !== undefined && end <= value) setEnd(undefined); // 시작보다 빠른 종료 시간은 다시 고르게 함
    close();
  };

  const toggleFilter = (filter: string) =>
    setFilters((prev) => (prev.includes(filter) ? prev.filter((item) => item !== filter) : [...prev, filter]));

  return (
    <View style={[styles.card, style]}>
      <View style={styles.searchRow}>
        <Image source={require('@/assets/icons/search.svg')} style={styles.searchIcon} />
        <TextInput
          value={keyword}
          onChangeText={setKeyword}
          placeholder="지역이나 가고 싶은 장소 검색"
          placeholderTextColor={COLORS.text.placeholder}
          maxLength={50} // 서버가 받는 최대 길이
          returnKeyType="search"
          style={styles.searchInput}
        />
      </View>
      <View style={styles.divider} />

      <View style={styles.fields}>
        <View style={styles.row}>
          <Field label="데이트 지역" style={styles.left}>
            <Select
              accessibilityLabel={`데이트 지역, ${region ?? '선택 안 함'}`}
              value={region}
              trailingIcon={open === 'region' ? require('@/assets/icons/chevron-up.svg') : undefined}
              onPress={() => openField('region')}
            />
          </Field>
          <Field label="날짜" style={styles.right}>
            <Select
              accessibilityLabel={`날짜, ${date.getMonth() + 1}월 ${date.getDate()}일`}
              value={`${date.getMonth() + 1}월 ${date.getDate()}일`}
              icon={require('@/assets/icons/calendar.svg')}
              trailingIcon={require('@/assets/icons/calendar-thin.svg')}
              onPress={() => openField('date')}
            />
          </Field>
        </View>
        <View style={styles.row}>
          <Field label="데이트 시간" style={styles.left}>
            <Select
              accessibilityLabel={`데이트 시작 시간, ${start === undefined ? '선택 안 함' : formatTime(start)}`}
              value={start === undefined ? undefined : formatTime(start)}
              icon={require('@/assets/icons/clock.svg')}
              trailingIcon={require('@/assets/icons/time.svg')}
              onPress={() => openField('start')}
            />
          </Field>
          <Field label="종료 시간" style={styles.right}>
            <Select
              accessibilityLabel={`종료 시간, ${end === undefined ? '선택 안 함' : formatTime(end)}`}
              value={end === undefined ? undefined : formatTime(end)}
              icon={require('@/assets/icons/clock.svg')}
              trailingIcon={require('@/assets/icons/time.svg')}
              onPress={() => openField('end')}
            />
          </Field>
        </View>
        <Field label="총 예산 (2인)">
          <Select
            accessibilityLabel={`총 예산 2인, ${budget ?? '선택 안 함'}`}
            value={budget}
            icon={require('@/assets/icons/heart.svg')}
            trailingIcon={open === 'budget' ? require('@/assets/icons/chevron-up.svg') : undefined}
            onPress={() => openField('budget')}
          />
        </Field>
      </View>

      <Text style={[styles.label, styles.transportLabel]}>이동 수단</Text>
      <View accessibilityRole="radiogroup" style={styles.transports}>
        <TransportChip type="walk" selected={transport === 'walk'} onPress={() => setTransport('walk')} />
        <TransportChip type="car" selected={transport === 'car'} onPress={() => setTransport('car')} />
      </View>
      <View style={styles.divider} />

      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: filterOpen }}
        onPress={() => setFilterOpen(!filterOpen)}
        style={styles.filterHeader}
      >
        <Image source={require('@/assets/icons/filter.svg')} style={styles.filterIcon} />
        <Text style={styles.filterLabel}>상세 필터</Text>
        <Image
          source={require('@/assets/icons/expand.svg')}
          style={[styles.expandIcon, filterOpen && styles.expandIconOpen]}
        />
      </Pressable>
      {filterOpen && (
        <View style={styles.filters}>
          {FILTERS.map((filter) => (
            <Chip
              key={filter}
              label={filter}
              labelWeight="regular"
              selected={filters.includes(filter)}
              onPress={() => toggleFilter(filter)}
            />
          ))}
        </View>
      )}

      <Button
        label="데이트 장소 찾아보기"
        icon={require('@/assets/icons/search-small.svg')}
        disabled={!complete || open !== null}
        onPress={() => {
          if (!complete) return;
          onSearch({ keyword, region, date, start, end, budget, transport, filters });
        }}
        style={[styles.button, filterOpen && styles.buttonBelowFilters]}
      />

      {open !== null && (
        <>
          <Pressable accessibilityLabel="선택 목록 닫기" onPress={close} style={StyleSheet.absoluteFill} />
          <View pointerEvents="box-none" style={[styles.row, styles.overlay, { top: PANEL_TOP[open] }]}>
            {/* 왼쪽 칸 · 오른쪽 칸 · 전체 너비 중 어디에 띄울지 정함 */}
            {open === 'end' && <View pointerEvents="none" style={styles.left} />}
            <View style={open === 'region' || open === 'start' ? styles.left : open === 'end' ? styles.right : styles.full}>
              {open === 'region' && (
                <SelectList
                  options={toOptions(regions)}
                  value={region}
                  onSelect={(value) => {
                    setRegion(value);
                    close();
                  }}
                />
              )}
              {open === 'date' && (
                <Calendar
                  value={date}
                  onSelect={(value) => {
                    setDate(value);
                    close();
                  }}
                />
              )}
              {open === 'start' && (
                <SelectList
                  scrollable
                  options={START_TIMES}
                  value={start}
                  initialValue={13 * 60}
                  onSelect={selectStart}
                />
              )}
              {open === 'end' && (
                <SelectList
                  scrollable
                  options={endTimes}
                  value={end}
                  initialValue={19 * 60}
                  onSelect={(value) => {
                    setEnd(value);
                    close();
                  }}
                />
              )}
              {open === 'budget' && (
                <SelectList
                  options={BUDGET_OPTIONS}
                  value={budget}
                  onSelect={(value) => {
                    setBudget(value);
                    close();
                  }}
                />
              )}
            </View>
            {(open === 'region' || open === 'start') && <View pointerEvents="none" style={styles.right} />}
          </View>
        </>
      )}
    </View>
  );
}

function Field({ label, style, children }: { label: string; style?: StyleProp<ViewStyle>; children: ReactNode }) {
  return (
    <View style={style}>
      <Text style={styles.label}>{label}</Text>
      {children}
    </View>
  );
}

// 카드 위쪽부터 목록까지의 거리 (피그마 02-4 ~ 02-8, 테두리 1 제외)
const PANEL_TOP: Record<SearchField, number> = { region: 148, date: 142, start: 216, end: 222, budget: 290 };

// 피그마 수치에서 카드 테두리 1을 뺀 값
const styles = StyleSheet.create({
  card: {
    paddingTop: 24,
    paddingBottom: 19,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border.card,
    backgroundColor: COLORS.surface.white,
    boxShadow: '0px 8px 24px rgba(51, 38, 89, 0.06)',
  },
  searchRow: { height: 40, marginBottom: 4, marginHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 9 },
  searchIcon: { width: 20, height: 20 },
  searchInput: { ...TYPOGRAPHY.b03.regular, flex: 1, height: 40, padding: 0, color: COLORS.text.primary },
  divider: { height: 1, marginHorizontal: 15, backgroundColor: COLORS.border.subtle },
  fields: { marginTop: 13, marginLeft: 15, marginRight: 19, gap: 14 },
  row: { flexDirection: 'row', gap: 14 },
  left: { flex: 152 },
  right: { flex: 156 },
  full: { flex: 1 },
  label: { ...TYPOGRAPHY.cap01.medium, lineHeight: 14, marginBottom: 6, color: COLORS.text.muted },
  transportLabel: { marginTop: 30, marginLeft: 15, marginBottom: 9 },
  transports: { marginLeft: 15, marginBottom: 19, flexDirection: 'row', gap: 8 },
  filterHeader: { height: 48, marginLeft: 15, marginRight: 19 },
  filterIcon: { position: 'absolute', top: 20, left: 2, width: 11, height: 10 },
  filterLabel: { ...TYPOGRAPHY.b03.medium, lineHeight: 17, marginTop: 15, marginLeft: 28, color: COLORS.text.primary },
  expandIcon: { position: 'absolute', top: 11, right: 0.5, width: 20, height: 20 },
  expandIconOpen: { transform: [{ rotate: '180deg' }] },
  filters: { marginHorizontal: 15, flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  button: { marginTop: 2, marginHorizontal: 13 },
  buttonBelowFilters: { marginTop: 16 },
  overlay: { position: 'absolute', left: 15, right: 19 },
});
