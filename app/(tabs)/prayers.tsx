import { MaterialIcons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useData } from '../contexts/DataContext';
import { useTheme } from '../contexts/ThemeContext';

export default function PrayersScreen() {
  const { theme } = useTheme();
  const { todayPrayers, markPrayerComplete, markPrayerIncomplete, getWeeklyProgress, getStartDate, getTotalPrayerDays } = useData();
  const [selectedPrayer, setSelectedPrayer] = useState<string | null>(null);
  const [startDate, setStartDate] = useState<string>('');
  const [totalDays, setTotalDays] = useState<number>(0);
  const [weekData, setWeekData] = useState<{ day: string; date: string; completed: number; total: number }[]>([]);
  
  // Prayer details data
  const prayerDetails: Record<string, any> = {
    fajr: {
      steps: [
        { arabic: 'Allahu Akbar', transliteration: 'Allah is the Greatest', meaning: 'Declaration of Allah\'s greatness' },
        { arabic: 'Subhanaka Allahumma wa bihamdika', transliteration: 'Glory be to You, O Allah, and praise be to You', meaning: 'Praising Allah' },
      ],
      tips: ['Focus on the meaning of each phrase', 'Ensure your niyyah (intention) is pure'],
      mistakes: ['Rushing through recitation', 'Not focusing on the meaning']
    },
    zuhr: {
      steps: [
        { arabic: 'Allahu Akbar', transliteration: 'Allah is the Greatest', meaning: 'Declaration of Allah\'s greatness' },
        { arabic: 'Subhana kal la humma wa bi hamdika', transliteration: 'Glory be to You, O Allah, and praise be to You', meaning: 'Praising Allah' },
      ],
      tips: ['Maintain focus throughout all rakats', 'Recite Surah Fatiha clearly'],
      mistakes: ['Skipping Sunnah prayers', 'Inattentive bowing (ruku)']
    },
    asr: {
      steps: [
        { arabic: 'Allahu Akbar', transliteration: 'Allah is the Greatest', meaning: 'Declaration of Allah\'s greatness' },
        { arabic: 'Subhana kal la humma wa bi hamdika', transliteration: 'Glory be to You, O Allah, and praise be to You', meaning: 'Praising Allah' },
      ],
      tips: ['Perform wudu properly before Asr', 'Choose a quiet place for prayer'],
      mistakes: ['Delaying Asr prayer', 'Not performing proper sujood']
    },
    maghrib: {
      steps: [
        { arabic: 'Allahu Akbar', transliteration: 'Allah is the Greatest', meaning: 'Declaration of Allah\'s greatness' },
        { arabic: 'Subhana kal la humma wa bi hamdika', transliteration: 'Glory be to You, O Allah, and praise be to You', meaning: 'Praising Allah' },
      ],
      tips: ['Break fast immediately after Maghrib', 'Recite Dua for breaking fast'],
      mistakes: ['Eating before Maghrib athan', 'Rushing through Maghrib prayer']
    },
    isha: {
      steps: [
        { arabic: 'Allahu Akbar', transliteration: 'Allah is the Greatest', meaning: 'Declaration of Allah\'s greatness' },
        { arabic: 'Subhana kal la humma wa bi hamdika', transliteration: 'Glory be to You, O Allah, and praise be to You', meaning: 'Praising Allah' },
      ],
      tips: ['Perform Isha in congregation when possible', 'Recite longer surahs in Isha'],
      mistakes: ['Speaking during prayer', 'Not completing Witr prayer']
    }
  };

  // Load start date and total days on component mount
  useEffect(() => {
    const fetchData = async () => {
      const startDate = await getStartDate();
      setStartDate(startDate);
      setTotalDays(getTotalPrayerDays());
      
      // Load weekly progress data
      const weeklyData = await getWeeklyProgress();
      setWeekData(weeklyData);
    };
    
    fetchData();
  }, [getStartDate, getTotalPrayerDays, getWeeklyProgress]);

  const togglePrayerStatus = (prayerId: string) => {
    const prayer = todayPrayers.find(p => p.id === prayerId);
    if (prayer) {
      if (prayer.completed) {
        markPrayerIncomplete(prayerId as any);
      } else {
        markPrayerComplete(prayerId as any);
      }
    }
  };

  const renderPrayerCard = (prayer: any) => (
    <TouchableOpacity 
      key={prayer.id}
      style={dynamicStyles.prayerCard}
      onPress={() => setSelectedPrayer(selectedPrayer === prayer.id ? null : prayer.id)}
    >
      <View style={styles.prayerHeader}>
        <Text style={dynamicStyles.prayerName}>{prayer.name}</Text>
        <Text style={dynamicStyles.prayerTime}>{prayer.time}</Text>
      </View>
      
      <TouchableOpacity onPress={() => togglePrayerStatus(prayer.id)}>
        {prayer.completed ? (
          <MaterialIcons 
            name="check-circle" 
            size={32} 
            color="#059669" 
            style={styles.checkIcon}
          />
        ) : (
          <MaterialIcons 
            name="radio-button-unchecked" 
            size={32} 
            color={theme === 'dark' ? '#94a3b8' : '#D1D5DB'} 
            style={styles.checkIcon}
          />
        )}
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const renderPrayerDetail = (prayerId: string) => {
    const detail = prayerDetails[prayerId];
    if (!detail) return null;

    return (
      <View style={dynamicStyles.detailContainer}>
        <Text style={dynamicStyles.detailTitle}>Step-by-Step Guide</Text>
        {detail.steps.map((step: any, index: number) => (
          <View key={`step-${prayerId}-${index}`} style={dynamicStyles.stepCard}>
            <Text style={dynamicStyles.arabicText}>{step.arabic}</Text>
            <Text style={dynamicStyles.transliteration}>{step.transliteration}</Text>
            <Text style={dynamicStyles.meaning}>{step.meaning}</Text>
          </View>
        ))}

        <Text style={dynamicStyles.detailTitle}>Khushu&apos; Tips</Text>
        {detail.tips.map((tip: string, index: number) => (
          <View key={`tip-${prayerId}-${index}`} style={dynamicStyles.tipCard}>
            <MaterialIcons name="tips-and-updates" size={20} color="#059669" />
            <Text style={dynamicStyles.tipText}>{tip}</Text>
          </View>
        ))}

        <Text style={dynamicStyles.detailTitle}>Common Mistakes</Text>
        {detail.mistakes.map((mistake: string, index: number) => (
          <View key={`mistake-${prayerId}-${index}`} style={dynamicStyles.mistakeCard}>
            <MaterialIcons name="warning" size={20} color="#F59E0B" />
            <Text style={dynamicStyles.mistakeText}>{mistake}</Text>
          </View>
        ))}
      </View>
    );
  };

  // Dynamic styles based on theme
  const dynamicStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme === 'dark' ? '#1a2e05' : '#E0F2FE',
    },
    title: {
      fontSize: 26,
      fontWeight: 'bold',
      color: '#059669',
      textAlign: 'center',
      fontFamily: 'sans-serif-medium',
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: '600',
      color: '#059669',
      marginBottom: 16,
      fontFamily: 'sans-serif-medium',
    },
    prayerCard: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: theme === 'dark' ? '#064e3b' : '#FFFFFF',
      borderRadius: 16,
      padding: 20,
      marginBottom: 16,
      shadowColor: theme === 'dark' ? '#000' : '#059669',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: theme === 'dark' ? 0.3 : 0.1,
      shadowRadius: 8,
      elevation: 3,
    },
    prayerName: {
      fontSize: 20,
      fontWeight: '600',
      color: '#059669',
    },
    prayerTime: {
      fontSize: 16,
      color: theme === 'dark' ? '#94a3b8' : '#6B7280',
      marginTop: 4,
    },
    detailContainer: {
      backgroundColor: theme === 'dark' ? '#065f46' : '#F0FDFA',
      borderRadius: 16,
      padding: 20,
      marginTop: 16,
    },
    detailTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: '#059669',
      marginBottom: 12,
    },
    stepCard: {
      backgroundColor: theme === 'dark' ? '#064e3b' : '#FFFFFF',
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
    },
    arabicText: {
      fontSize: 22,
      textAlign: 'right',
      color: theme === 'dark' ? '#e2e8f0' : '#374151',
      marginBottom: 8,
      fontFamily: 'sans-serif-light',
    },
    transliteration: {
      fontSize: 16,
      color: theme === 'dark' ? '#cbd5e1' : '#6B7280',
      fontStyle: 'italic',
      marginBottom: 6,
    },
    meaning: {
      fontSize: 16,
      color: theme === 'dark' ? '#cbd5e1' : '#6B7280',
    },
    tipCard: {
      flexDirection: 'row',
      backgroundColor: theme === 'dark' ? '#064e3b' : '#FFFFFF',
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      alignItems: 'flex-start',
    },
    tipText: {
      fontSize: 16,
      color: theme === 'dark' ? '#cbd5e1' : '#6B7280',
      flex: 1,
      marginLeft: 12,
    },
    mistakeCard: {
      flexDirection: 'row',
      backgroundColor: theme === 'dark' ? '#064e3b' : '#FFFFFF',
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      alignItems: 'flex-start',
    },
    mistakeText: {
      fontSize: 16,
      color: theme === 'dark' ? '#cbd5e1' : '#6B7280',
      flex: 1,
      marginLeft: 12,
    },
    weeklyTracker: {
      backgroundColor: theme === 'dark' ? '#064e3b' : '#FFFFFF',
      borderRadius: 20,
      padding: 20,
      shadowColor: theme === 'dark' ? '#000' : '#059669',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: theme === 'dark' ? 0.3 : 0.1,
      shadowRadius: 12,
      elevation: 5,
    },
    dayLabel: {
      fontSize: 14,
      fontWeight: '600',
      color: theme === 'dark' ? '#94a3b8' : '#6B7280',
      marginBottom: 12,
    },
    dateLabel: {
      fontSize: 12,
      color: theme === 'dark' ? '#94a3b8' : '#6B7280',
      marginBottom: 8,
      textAlign: 'center',
    },
    completedBlock: {
      backgroundColor: '#059669',
    },
    pendingBlock: {
      backgroundColor: theme === 'dark' ? '#065f46' : '#ECFDF5',
      borderWidth: 1,
      borderColor: theme === 'dark' ? '#059669' : '#A7F3D0',
    },
    statsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      backgroundColor: theme === 'dark' ? '#064e3b' : '#FFFFFF',
      borderRadius: 20,
      padding: 20,
      marginVertical: 20,
      shadowColor: theme === 'dark' ? '#000' : '#059669',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: theme === 'dark' ? 0.3 : 0.1,
      shadowRadius: 12,
      elevation: 5,
    },
    statBox: {
      alignItems: 'center',
    },
    statNumber: {
      fontSize: 24,
      fontWeight: 'bold',
      color: '#059669',
    },
    statLabel: {
      fontSize: 14,
      color: theme === 'dark' ? '#94a3b8' : '#6B7280',
      marginTop: 4,
    },
    dateInfo: {
      fontSize: 14,
      color: theme === 'dark' ? '#94a3b8' : '#6B7280',
      textAlign: 'center',
      marginTop: 8,
    },
  });

  return (
    <SafeAreaView style={dynamicStyles.container} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={dynamicStyles.title}>Prayer Tracker</Text>
          <View style={styles.patternLine} />
        </View>

        {/* Stats Section */}
        <View style={dynamicStyles.statsContainer}>
          <View style={dynamicStyles.statBox}>
            <Text style={dynamicStyles.statNumber}>{totalDays}</Text>
            <Text style={dynamicStyles.statLabel}>Days Tracked</Text>
          </View>
          <View style={dynamicStyles.statBox}>
            <Text style={dynamicStyles.statNumber}>{startDate}</Text>
            <Text style={dynamicStyles.statLabel}>Start Date</Text>
          </View>
        </View>

        {/* Prayer Cards */}
        <View style={styles.section}>
          <Text style={dynamicStyles.sectionTitle}>Today&apos;s Prayers</Text>
          {todayPrayers.map(renderPrayerCard)}
          
          {selectedPrayer && renderPrayerDetail(selectedPrayer)}
        </View>

        {/* Weekly Tracker */}
        <View style={styles.section}>
          <Text style={dynamicStyles.sectionTitle}>Weekly Progress</Text>
          <View style={dynamicStyles.weeklyTracker}>
            <View style={styles.weekContainer}>
              {weekData.map((day, index) => (
                <View key={`day-${index}`} style={styles.dayColumn}>
                  <Text style={dynamicStyles.dayLabel}>{day.day}</Text>
                  <Text style={dynamicStyles.dateLabel}>{day.date}</Text>
                  <View style={styles.prayerBlocks}>
                    {Array.from({ length: day.total }).map((_, i) => (
                      <View 
                        key={`block-${index}-${i}`} 
                        style={[
                          styles.prayerBlock, 
                          i < day.completed ? dynamicStyles.completedBlock : dynamicStyles.pendingBlock
                        ]} 
                      />
                    ))}
                  </View>
                </View>
              ))}
            </View>
          </View>
          <Text style={dynamicStyles.dateInfo}>
            Tracking since: {startDate} ({totalDays} days)
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    padding: 16,
  },
  header: {
    marginTop: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  patternLine: {
    height: 2,
    width: 120,
    backgroundColor: '#059669',
    marginTop: 12,
    borderRadius: 2,
  },
  section: {
    marginBottom: 28,
  },
  prayerHeader: {
    flex: 1,
  },
  checkIcon: {
    marginLeft: 12,
  },
  weekContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayColumn: {
    alignItems: 'center',
    flex: 1,
  },
  prayerBlocks: {
    alignItems: 'center',
  },
  prayerBlock: {
    width: 14,
    height: 14,
    marginVertical: 3,
    borderRadius: 3,
  },
});