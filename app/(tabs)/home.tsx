import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useData } from '../contexts/DataContext';
import { useTheme } from '../contexts/ThemeContext';

export default function HomeScreen() {
  const { theme } = useTheme();
  const { todayPrayers, getStartDate, getTotalPrayerDays } = useData();
  const router = useRouter();
  const [startDate, setStartDate] = useState<string>('');
  const [totalDays, setTotalDays] = useState<number>(0);

  // Animation values for progress tracker
  const progressAnimation = useRef(new Animated.Value(0)).current;
  const pulseAnimation = useRef(new Animated.Value(1)).current;

  // Calculate prayer progress
  const completedPrayers = todayPrayers.filter(p => p.completed).length;
  const totalPrayers = todayPrayers.length;
  const progressPercentage = totalPrayers > 0 ? (completedPrayers / totalPrayers) * 100 : 0;

  // Daily reflection data with Allah's names
  const dailyReflection = {
    allahName: {
      arabic: "الرحمن",
      transliteration: "Ar-Rahman",
      meaning: "The Most Gracious, The Most Merciful",
      description: "The One who possesses infinite mercy and compassion for all creation."
    },
    hadith: {
      arabic: "قال رسول الله صلى الله عليه وسلم من قال سبحان الله وبحمده في يوم مائة مرة حطت خطاياه ولو كانت مثل زبد البحر",
      transliteration: "Qāla Rasūlullāh ṣallallāhu ʿalayhi wa sallam: man qāla subhānallāhi wa bihamdihi fī yawm miʾatun maratun ḥuṭtat khaṭāyāhu law kānat millat zamad al-baḥr",
      translation: "The Messenger of Allah (peace be upon him) said: Whoever says 'Subhanallah wa bihamdihi' (Glory be to Allah and praise be to Him) one hundred times in a day, his sins will be erased even if they were as much as the foam of the sea.",
      reference: "Sahih al-Bukhari 3292, Sahih Muslim 2690"
    },
    reward: {
      arabic: "مائة حسنة ومائة درجة في الجنة",
      transliteration: "Miʾatun ḥasanatun wa miʾatun darajatun fī al-jannah",
      translation: "One hundred good deeds and one hundred degrees in Paradise"
    }
  };

  const quickActions = [
    { id: 1, title: 'Khushu\' Booster', icon: 'spa', route: '/home/khushu-booster' },
    { id: 2, title: 'Micro Lessons', icon: 'school', route: '/home/micro-lessons' },
    { id: 3, title: 'Motivation Mode', icon: 'emoji-events', route: '/home/motivation-mode' },
    { id: 4, title: 'Du\'a Library', icon: 'menu-book', route: '/home/dua-library' },
  ];

  // Load start date and total days on component mount
  useEffect(() => {
    const fetchData = async () => {
      const startDate = await getStartDate();
      setStartDate(startDate);
      setTotalDays(getTotalPrayerDays());
    };

    fetchData();
  }, [getStartDate, getTotalPrayerDays]);

  // Start animations
  useEffect(() => {
    // Animate progress when it changes
    Animated.spring(progressAnimation, {
      toValue: progressPercentage,
      useNativeDriver: false,
      friction: 8,
      tension: 50,
    }).start();

    // Pulse animation for completed state
    if (completedPrayers === totalPrayers && totalPrayers > 0) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnimation, {
            toValue: 1.05,
            duration: 1000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnimation, {
            toValue: 1,
            duration: 1000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [completedPrayers, totalPrayers]);

  // Dynamic styles based on theme
  const dynamicStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme === 'dark' ? '#1a2e05' : '#E0F2FE', // Sky blue for light theme
    },
    greeting: {
      fontSize: 24,
      fontWeight: 'bold',
      color: '#059669', // Always emerald green
      textAlign: 'center',
      fontFamily: 'sans-serif-medium',
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: '#059669', // Always emerald green
      marginBottom: 12,
      fontFamily: 'sans-serif-medium',
    },
    progressContainer: {
      backgroundColor: theme === 'dark' ? '#064e3b' : '#FFFFFF',
      borderRadius: 20,
      padding: 20,
      marginBottom: 24,
      shadowColor: theme === 'dark' ? '#000' : '#059669',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: theme === 'dark' ? 0.3 : 0.1,
      shadowRadius: 12,
      elevation: 5,
      position: 'relative',
      overflow: 'hidden',
    },
    progressHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 16,
    },
    progressTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: '#059669',
    },
    progressPercentage: {
      fontSize: 16,
      fontWeight: '600',
      color: '#059669',
    },
    progressBarBackground: {
      height: 12,
      backgroundColor: theme === 'dark' ? '#065f46' : '#ECFDF5',
      borderRadius: 6,
      overflow: 'hidden',
    },
    progressBarFill: {
      height: '100%',
      backgroundColor: '#059669',
      borderRadius: 6,
    },
    progressDetails: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 16,
    },
    progressStat: {
      alignItems: 'center',
    },
    statNumber: {
      fontSize: 20,
      fontWeight: 'bold',
      color: '#059669',
    },
    statLabel: {
      fontSize: 14,
      color: theme === 'dark' ? '#94a3b8' : '#6B7280',
      marginTop: 4,
    },
    actionTitle: {
      fontSize: 16,
      fontWeight: '500',
      color: '#059669',
      textAlign: 'center',
      fontFamily: 'sans-serif-medium',
    },
    iconContainer: {
      width: 60,
      height: 60,
      borderRadius: 30,
      backgroundColor: theme === 'dark' ? '#064e3b' : '#FFFFFF',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 12,
    },
    actionCard: {
      width: '48%',
      backgroundColor: theme === 'dark' ? '#1a2e05' : '#FFFFFF',
      borderRadius: 20,
      padding: 20,
      marginBottom: 16,
      alignItems: 'center',
      shadowColor: theme === 'dark' ? '#000' : '#059669',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: theme === 'dark' ? 0.3 : 0.1,
      shadowRadius: 12,
      elevation: 5,
      position: 'relative',
      overflow: 'hidden',
    },
    reflectionCard: {
      backgroundColor: theme === 'dark' ? '#064e3b' : '#FFFFFF',
      borderRadius: 20,
      padding: 24,
      shadowColor: theme === 'dark' ? '#000' : '#059669',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: theme === 'dark' ? 0.3 : 0.1,
      shadowRadius: 12,
      elevation: 5,
      position: 'relative',
      overflow: 'hidden',
      marginBottom: 10, // Add some bottom margin
    },
    allahNameSection: {
      marginBottom: 20,
      paddingBottom: 15,
      borderBottomWidth: 1,
      borderBottomColor: theme === 'dark' ? '#065f46' : '#ECFDF5',
    },
    allahNameArabic: {
      fontSize: 28,
      textAlign: 'center',
      color: '#059669',
      marginBottom: 10,
      fontFamily: 'sans-serif-light',
    },
    allahNameTransliteration: {
      fontSize: 18,
      textAlign: 'center',
      color: theme === 'dark' ? '#e2e8f0' : '#374151',
      fontStyle: 'italic',
      marginBottom: 8,
    },
    allahNameMeaning: {
      fontSize: 16,
      textAlign: 'center',
      color: theme === 'dark' ? '#cbd5e1' : '#6B7280',
      fontWeight: '500',
    },
    allahNameDescription: {
      fontSize: 15,
      color: theme === 'dark' ? '#cbd5e1' : '#6B7280',
      lineHeight: 22,
      fontStyle: 'italic',
      marginTop: 10,
    },
    hadithSection: {
      marginBottom: 15,
    },
    hadithArabic: {
      fontSize: 18,
      textAlign: 'right',
      color: theme === 'dark' ? '#e2e8f0' : '#374151',
      lineHeight: 28,
      marginBottom: 12,
      fontFamily: 'sans-serif-light',
    },
    hadithTransliteration: {
      fontSize: 15,
      color: theme === 'dark' ? '#cbd5e1' : '#6B7280',
      fontStyle: 'italic',
      lineHeight: 22,
      marginBottom: 10,
    },
    hadithTranslation: {
      fontSize: 15,
      color: theme === 'dark' ? '#cbd5e1' : '#6B7280',
      lineHeight: 22,
      marginBottom: 10,
    },
    hadithReference: {
      fontSize: 14,
      color: theme === 'dark' ? '#94a3b8' : '#9CA3AF',
      textAlign: 'right',
      fontStyle: 'italic',
    },
    rewardSection: {
      marginTop: 15,
      paddingTop: 15,
      borderTopWidth: 1,
      borderTopColor: theme === 'dark' ? '#065f46' : '#ECFDF5',
    },
    rewardLabel: {
      fontSize: 16,
      fontWeight: '600',
      color: '#059669',
      marginBottom: 8,
      textAlign: 'center',
    },
    rewardArabic: {
      fontSize: 18,
      textAlign: 'center',
      color: '#059669',
      marginBottom: 8,
      fontFamily: 'sans-serif-light',
    },
    rewardTransliteration: {
      fontSize: 15,
      textAlign: 'center',
      color: theme === 'dark' ? '#e2e8f0' : '#374151',
      fontStyle: 'italic',
      marginBottom: 6,
    },
    rewardTranslation: {
      fontSize: 15,
      textAlign: 'center',
      color: theme === 'dark' ? '#cbd5e1' : '#6B7280',
    },
    statsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      backgroundColor: theme === 'dark' ? '#064e3b' : '#FFFFFF',
      borderRadius: 20,
      padding: 20,
      marginBottom: 24,
      shadowColor: theme === 'dark' ? '#000' : '#059669',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: theme === 'dark' ? 0.3 : 0.1,
      shadowRadius: 12,
      elevation: 5,
    },
    statBox: {
      alignItems: 'center',
    },
    appName: {
      fontSize: 28,
      fontWeight: 'bold',
      color: '#059669',
      textAlign: 'center',
      fontFamily: 'sans-serif-medium',
      marginBottom: 20,
    },
  });

  return (
    <SafeAreaView style={dynamicStyles.container} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        {/* Header with decorative pattern */}
        <View style={styles.header}>
          <Text style={dynamicStyles.appName}>Pray Better</Text>
          <Text style={dynamicStyles.greeting}>Assalamu Alaikum</Text>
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

        {/* Advanced Prayer Progress Tracker */}
        <View style={dynamicStyles.progressContainer}>
          <View style={dynamicStyles.progressHeader}>
            <Text style={dynamicStyles.progressTitle}>Today&apos;s Prayer Progress</Text>
            <Text style={dynamicStyles.progressPercentage}>
              {Math.round(progressPercentage)}%
            </Text>
          </View>

          {/* Animated Progress Bar */}
          <View style={dynamicStyles.progressBarBackground}>
            <Animated.View
              style={[
                dynamicStyles.progressBarFill,
                {
                  width: progressAnimation.interpolate({
                    inputRange: [0, 100],
                    outputRange: ['0%', '100%'],
                  }),
                }
              ]}
            />
          </View>

          {/* Progress Details */}
          <View style={dynamicStyles.progressDetails}>
            <View style={dynamicStyles.progressStat}>
              <Text style={dynamicStyles.statNumber}>{completedPrayers}</Text>
              <Text style={dynamicStyles.statLabel}>Completed</Text>
            </View>
            <View style={dynamicStyles.progressStat}>
              <Animated.Text
                style={[
                  dynamicStyles.statNumber,
                  completedPrayers === totalPrayers && totalPrayers > 0 ? { transform: [{ scale: pulseAnimation }] } : {}
                ]}
              >
                {totalPrayers - completedPrayers}
              </Animated.Text>
              <Text style={dynamicStyles.statLabel}>Remaining</Text>
            </View>
            <View style={dynamicStyles.progressStat}>
              <Text style={dynamicStyles.statNumber}>{totalPrayers}</Text>
              <Text style={dynamicStyles.statLabel}>Total</Text>
            </View>
          </View>
        </View>

        {/* Quick Action Cards */}
        <View style={styles.section}>
          <Text style={dynamicStyles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={dynamicStyles.actionCard}
                onPress={() => router.push(action.route as any)}
              >
                <View style={dynamicStyles.iconContainer}>
                  <MaterialIcons name={action.icon as any} size={32} color="#059669" />
                </View>
                <Text style={dynamicStyles.actionTitle}>{action.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Daily Reflection with Allah's Name and Hadith */}
        <View style={styles.section}>
          <Text style={dynamicStyles.sectionTitle}>Daily Reflection</Text>
          <View style={dynamicStyles.reflectionCard}>
            <View style={dynamicStyles.allahNameSection}>
              <Text style={dynamicStyles.allahNameArabic}>{dailyReflection.allahName.arabic}</Text>
              <Text style={dynamicStyles.allahNameTransliteration}>{dailyReflection.allahName.transliteration}</Text>
              <Text style={dynamicStyles.allahNameMeaning}>{dailyReflection.allahName.meaning}</Text>
              <Text style={dynamicStyles.allahNameDescription}>{dailyReflection.allahName.description}</Text>
            </View>

            <View style={dynamicStyles.hadithSection}>
              <Text style={dynamicStyles.hadithArabic}>{dailyReflection.hadith.arabic}</Text>
              <Text style={dynamicStyles.hadithTransliteration}>{dailyReflection.hadith.transliteration}</Text>
              <Text style={dynamicStyles.hadithTranslation}>{dailyReflection.hadith.translation}</Text>
              <Text style={dynamicStyles.hadithReference}>{dailyReflection.hadith.reference}</Text>
            </View>

            <View style={dynamicStyles.rewardSection}>
              <Text style={dynamicStyles.rewardLabel}>Reward for Recitation</Text>
              <Text style={dynamicStyles.rewardArabic}>{dailyReflection.reward.arabic}</Text>
              <Text style={dynamicStyles.rewardTransliteration}>{dailyReflection.reward.transliteration}</Text>
              <Text style={dynamicStyles.rewardTranslation}>{dailyReflection.reward.translation}</Text>
            </View>
          </View>
        </View>

        {/* Banner Ad */}
        <BannerAdComponent />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    padding: 16,
  },
  header: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  patternLine: {
    height: 2,
    width: 100,
    backgroundColor: '#059669',
    marginTop: 10,
    borderRadius: 2,
  },
  section: {
    marginBottom: 24,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});