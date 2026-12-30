import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { COLORS } from '@/constants/colors';
import { TYPOGRAPHY } from '@/constants/typography';

type CalendarProps = {
  value: Date;
  onSelect: (date: Date) => void;
  style?: StyleProp<ViewStyle>;
};

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];
const WEEKS = [0, 1, 2, 3, 4, 5]; // 달이 바뀌어도 높이가 그대로이도록 항상 6주

// 피그마 홈의 날짜 선택 달력
export function Calendar({ value, onSelect, style }: CalendarProps) {
  const [month, setMonth] = useState(() => new Date(value.getFullYear(), value.getMonth(), 1));
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const firstWeekday = month.getDay();
  const dayCount = new Date(year, monthIndex + 1, 0).getDate();
  const selectedDay =
    value.getFullYear() === year && value.getMonth() === monthIndex ? value.getDate() : undefined;

  return (
    <View style={[styles.panel, style]}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="이전 달"
          hitSlop={14}
          onPress={() => setMonth(new Date(year, monthIndex - 1, 1))}
        >
          <Image source={require('@/assets/icons/month-prev.svg')} style={styles.arrow} />
        </Pressable>
        <Text style={styles.title}>{`${year}년 ${monthIndex + 1}월`}</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="다음 달"
          hitSlop={14}
          onPress={() => setMonth(new Date(year, monthIndex + 1, 1))}
        >
          <Image source={require('@/assets/icons/month-next.svg')} style={styles.arrow} />
        </Pressable>
      </View>

      <View style={styles.weekdays}>
        {WEEKDAYS.map((weekday) => (
          <Text key={weekday} style={styles.weekday}>
            {weekday}
          </Text>
        ))}
      </View>

      <View style={styles.weeks}>
        {WEEKS.map((week) => (
          <View key={week} style={styles.week}>
            {WEEKDAYS.map((weekday, index) => {
              const day = week * 7 + index - firstWeekday + 1;
              if (day < 1 || day > dayCount) return <View key={weekday} style={styles.cell} />;
              const selected = day === selectedDay;
              return (
                <Pressable
                  key={weekday}
                  accessibilityRole="button"
                  accessibilityLabel={`${monthIndex + 1}월 ${day}일`}
                  accessibilityState={{ selected }}
                  onPress={() => onSelect(new Date(year, monthIndex, day))}
                  style={styles.cell}
                >
                  <View style={[styles.day, selected && styles.daySelected]}>
                    <Text style={[styles.dayLabel, selected && styles.dayLabelSelected]}>{day}</Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    padding: 11, // 테두리 1 + 11 = 피그마 여백 12
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border.card,
    backgroundColor: COLORS.surface.white,
    boxShadow: '0px 6px 20px rgba(51, 38, 89, 0.12)',
    gap: 6,
  },
  header: {
    height: 32,
    paddingHorizontal: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  arrow: { width: 16, height: 16 },
  title: { ...TYPOGRAPHY.b03.bold, color: COLORS.text.primary },
  weekdays: { height: 24, flexDirection: 'row' },
  weekday: { ...TYPOGRAPHY.cap01.regular, flex: 1, textAlign: 'center', color: COLORS.text.muted },
  weeks: { gap: 2 },
  week: { height: 32, flexDirection: 'row' },
  cell: { flex: 1, alignItems: 'center' },
  day: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  daySelected: { backgroundColor: COLORS.brand.secondary },
  dayLabel: { ...TYPOGRAPHY.b05.regular, color: COLORS.text.primary },
  dayLabelSelected: { ...TYPOGRAPHY.b05.bold, color: COLORS.surface.white },
});
