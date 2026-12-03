import { MaterialIcons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useData } from '../contexts/DataContext';
import { useTheme } from '../contexts/ThemeContext';

export default function SettingsScreen() {
  const { theme, setTheme } = useTheme();
  const {
    achievements,
    getStartDate,
    getTotalPrayerDays,
    resetAllData
  } = useData();

  const [startDate, setStartDate] = useState<string>('');
  const [totalDays, setTotalDays] = useState<number>(0);

  const themes = [
    { id: 'light', name: 'Light' },
    { id: 'dark', name: 'Dark' },
  ];

  const settingsOptions = [
    { id: 'rate', title: 'Rate App', icon: 'star' },
    { id: 'share', title: 'Share App', icon: 'share' },
    { id: 'about', title: 'About', icon: 'info' },
    { id: 'privacy', title: 'Privacy Policy', icon: 'lock' },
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

  // Handle option selection
  const handleOptionSelect = (optionId: string) => {
    switch (optionId) {
      case 'rate':
        Alert.alert('Rate App', 'This feature would open the app store rating page in a real implementation.');
        break;
      case 'share':
        Alert.alert('Share App', 'This feature would share the app with others in a real implementation.');
        break;
      case 'about':
        Alert.alert('About', 'Pray Better v1.0\nAn Islamic prayer companion app designed to help you strengthen your connection with Allah.');
        break;
      case 'privacy':
        Alert.alert('Privacy Policy', 'We respect your privacy. This app stores all data locally on your device and does not collect or transmit any personal information.');
        break;
      case 'restart':
        handleRestart();
        break;
      default:
        break;
    }
  };

  // Handle restart with confirmation
  const handleRestart = () => {
    Alert.alert(
      'Restart App',
      'Are you sure you want to restart?\n\nThis will permanently delete:\n• All prayer history and streaks\n• All achievements and progress\n• All saved du\'as\n• Start date will reset to today\n\nThis action CANNOT be undone!',
      [
        {
          text: 'Cancel',
          style: 'cancel'
        },
        {
          text: 'Restart',
          style: 'destructive',
          onPress: async () => {
            try {
              await resetAllData();
              Alert.alert(
                'Success',
                'App has been completely reset!\n\nAll historical data, streaks, and achievements have been cleared. Your journey starts fresh today.'
              );
            } catch (error) {
              Alert.alert('Error', 'Failed to reset app data. Please try again.');
            }
          }
        }
      ]
    );
  };

  // Dynamic styles based on theme
  const dynamicStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme === 'dark' ? '#1a2e05' : '#E0F2FE',
    },
    appName: {
      fontSize: 28,
      fontWeight: 'bold',
      color: '#059669', // Always emerald green
      textAlign: 'center',
      fontFamily: 'sans-serif-medium',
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
    themeContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      backgroundColor: theme === 'dark' ? '#064e3b' : '#FFFFFF',
      borderRadius: 20,
      padding: 12,
      shadowColor: theme === 'dark' ? '#000' : '#059669',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: theme === 'dark' ? 0.3 : 0.1,
      shadowRadius: 12,
      elevation: 5,
      position: 'relative',
      overflow: 'hidden',
    },
    themeOption: {
      flex: 1,
      paddingVertical: 16,
      alignItems: 'center',
      borderRadius: 16,
      marginHorizontal: 4,
    },
    selectedTheme: {
      backgroundColor: '#059669',
    },
    themeText: {
      fontSize: 16,
      color: theme === 'dark' ? '#cbd5e1' : '#6B7280',
      fontWeight: '500',
    },
    selectedThemeText: {
      color: '#FFFFFF',
      fontWeight: '600',
    },
    achievementsContainer: {
      backgroundColor: theme === 'dark' ? '#064e3b' : '#FFFFFF',
      borderRadius: 20,
      padding: 20,
      shadowColor: theme === 'dark' ? '#000' : '#059669',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: theme === 'dark' ? 0.3 : 0.1,
      shadowRadius: 12,
      elevation: 5,
      position: 'relative',
      overflow: 'hidden',
    },
    achievementCard: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      marginBottom: 16,
      borderRadius: 16,
      backgroundColor: theme === 'dark' ? '#065f46' : '#F0FDF4',
      borderWidth: 1,
      borderColor: '#059669',
    },
    lockedAchievement: {
      opacity: 0.7,
      backgroundColor: theme === 'dark' ? '#334155' : '#F9FAFB',
      borderColor: theme === 'dark' ? '#475569' : '#E5E7EB',
    },
    achievementTitle: {
      fontSize: 17,
      fontWeight: '600',
      color: '#059669',
      marginBottom: 6,
    },
    achievementDescription: {
      fontSize: 15,
      color: theme === 'dark' ? '#cbd5e1' : '#6B7280',
    },
    lockedText: {
      color: theme === 'dark' ? '#94a3b8' : '#9CA3AF',
    },
    optionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme === 'dark' ? '#064e3b' : '#FFFFFF',
      borderRadius: 20,
      padding: 20,
      marginBottom: 16,
      shadowColor: theme === 'dark' ? '#000' : '#059669',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: theme === 'dark' ? 0.3 : 0.1,
      shadowRadius: 12,
      elevation: 5,
      position: 'relative',
      overflow: 'hidden',
    },
    optionText: {
      flex: 1,
      fontSize: 17,
      color: theme === 'dark' ? '#e2e8f0' : '#374151',
      marginLeft: 16,
      fontWeight: '500',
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
    restartButton: {
      borderWidth: 1,
      borderColor: '#DC2626',
    },
    restartText: {
      color: '#DC2626',
      fontWeight: '600',
    },
  });

  return (
    <SafeAreaView style={dynamicStyles.container} edges={['top']}>
      <ScrollView style={styles.scrollView}>
        {/* Consistent App Header */}
        <View style={styles.appHeader}>
          <Text style={dynamicStyles.appName}>Pray Better</Text>
        </View>

        <View style={styles.header}>
          <Text style={dynamicStyles.title}>Settings</Text>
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

        {/* Theme Selector */}
        <View style={styles.section}>
          <Text style={dynamicStyles.sectionTitle}>Theme</Text>
          <View style={dynamicStyles.themeContainer}>
            {themes.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  dynamicStyles.themeOption,
                  theme === item.id && dynamicStyles.selectedTheme
                ]}
                onPress={() => setTheme(item.id as any)}
              >
                <Text style={[
                  dynamicStyles.themeText,
                  theme === item.id && dynamicStyles.selectedThemeText
                ]}>
                  {item.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Achievements */}
        <View style={styles.section}>
          <Text style={dynamicStyles.sectionTitle}>Achievements</Text>
          <View style={dynamicStyles.achievementsContainer}>
            {achievements.map((achievement) => (
              <View
                key={achievement.id}
                style={[
                  dynamicStyles.achievementCard,
                  !achievement.earned && dynamicStyles.lockedAchievement
                ]}
              >
                <View style={styles.achievementIcon}>
                  <MaterialIcons
                    name={achievement.earned ? "emoji-events" : "lock"}
                    size={28}
                    color={achievement.earned ? "#F59E0B" : theme === 'dark' ? "#94a3b8" : "#9CA3AF"}
                  />
                </View>
                <View style={styles.achievementContent}>
                  <Text style={[
                    dynamicStyles.achievementTitle,
                    !achievement.earned && dynamicStyles.lockedText
                  ]}>
                    {achievement.title}
                  </Text>
                  <Text style={[
                    dynamicStyles.achievementDescription,
                    !achievement.earned && dynamicStyles.lockedText
                  ]}>
                    {achievement.description}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Other Options */}
        <View style={styles.section}>
          <Text style={dynamicStyles.sectionTitle}>More</Text>
          {settingsOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={dynamicStyles.optionRow}
              onPress={() => handleOptionSelect(option.id)}
            >
              <MaterialIcons name={option.icon as any} size={24} color="#059669" />
              <Text style={dynamicStyles.optionText}>{option.title}</Text>
              <MaterialIcons name="arrow-forward-ios" size={18} color={theme === 'dark' ? "#94a3b8" : "#9CA3AF"} />
            </TouchableOpacity>
          ))}

          {/* Restart Button */}
          <TouchableOpacity
            style={[dynamicStyles.optionRow, dynamicStyles.restartButton]}
            onPress={() => handleOptionSelect('restart')}
          >
            <MaterialIcons name="refresh" size={24} color="#DC2626" />
            <Text style={[dynamicStyles.optionText, dynamicStyles.restartText]}>Restart App</Text>
            <MaterialIcons name="arrow-forward-ios" size={18} color="#DC2626" />
          </TouchableOpacity>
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
  appHeader: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 10,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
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
  achievementIcon: {
    marginRight: 16,
  },
  achievementContent: {
    flex: 1,
  },
});