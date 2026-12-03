import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

// Types
type PrayerType = 'fajr' | 'zuhr' | 'asr' | 'maghrib' | 'isha';

interface Prayer {
  id: PrayerType;
  name: string;
  time: string;
  completed: boolean;
  timestamp?: number;
}

interface DailyPrayerData {
  date: string; // YYYY-MM-DD
  prayers: Prayer[];
}

interface Dua {
  id: string;
  title: string;
  arabic: string;
  transliteration?: string;
  translation?: string;
  category?: string;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  earned: boolean;
  earnedDate?: string;
}

// Initial data
const INITIAL_PRAYERS: Prayer[] = [
  { id: 'fajr', name: 'Fajr', time: '5:30 AM', completed: false },
  { id: 'zuhr', name: 'Zuhr', time: '12:45 PM', completed: false },
  { id: 'asr', name: 'Asr', time: '4:15 PM', completed: false },
  { id: 'maghrib', name: 'Maghrib', time: '6:30 PM', completed: false },
  { id: 'isha', name: 'Isha', time: '8:00 PM', completed: false },
];

const INITIAL_DUAS: Dua[] = [
  {
    id: '1',
    title: 'For Guidance',
    arabic: 'اللهم اهدني فيمن هديت',
    transliteration: 'Allahumma ihdini mim man hadayta',
    translation: 'O Allah, guide me among those whom You have guided'
  },
  {
    id: '2',
    title: 'For Protection',
    arabic: 'أعوذ بكلمات الله التامات',
    transliteration: 'A\'udhu bikalimatillahit tammati',
    translation: 'I seek refuge in the perfect words of Allah'
  },
  {
    id: '3',
    title: 'For Patience',
    arabic: 'ربنا افرغ علينا صبراً',
    transliteration: 'Rabbana afrigh \'alayna sabran',
    translation: 'Our Lord, pour upon us patience'
  },
];

const INITIAL_ACHIEVEMENTS: Achievement[] = [
  { id: 'first_steps', title: 'First Steps', description: 'Complete your first prayer', earned: false },
  { id: 'consistent', title: 'Consistent', description: 'Pray for 7 days straight', earned: false },
  { id: 'devotee', title: 'Devotee', description: 'Complete all prayers for 30 days', earned: false },
  { id: 'scholar', title: 'Scholar', description: 'Read 10 daily reflections', earned: false },
  { id: 'master', title: 'Master', description: 'Complete all prayers for 100 days', earned: false },
  { id: 'early_bird', title: 'Early Bird', description: 'Complete Fajr prayer for 30 days', earned: false },
  { id: 'night_owl', title: 'Night Owl', description: 'Complete Isha prayer for 30 days', earned: false },
  { id: 'balanced', title: 'Balanced', description: 'Complete all prayers perfectly for 7 days', earned: false },
  { id: 'dedicated', title: 'Dedicated', description: 'Complete all prayers for 200 days', earned: false },
  { id: 'wise', title: 'Wise', description: 'Read 50 daily reflections', earned: false },
  { id: 'devout', title: 'Devout', description: 'Complete all prayers for 365 days', earned: false },
];

interface DataContextType {
  // Prayer tracking
  todayPrayers: Prayer[];
  markPrayerComplete: (prayerId: PrayerType) => void;
  markPrayerIncomplete: (prayerId: PrayerType) => void;
  getWeeklyProgress: () => Promise<{ day: string; date: string; completed: number; total: number }[]>;
  getStartDate: () => Promise<string>;
  getTotalPrayerDays: () => number;

  // Duas
  savedDuas: Dua[];
  addDua: (dua: Omit<Dua, 'id'>) => void;
  removeDua: (duaId: string) => void;

  // Achievements
  achievements: Achievement[];
  checkAchievements: () => void;

  // Settings
  resetAllData: () => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // State
  const [todayPrayers, setTodayPrayers] = useState<Prayer[]>(INITIAL_PRAYERS);
  const [savedDuas, setSavedDuas] = useState<Dua[]>(INITIAL_DUAS);
  const [achievements, setAchievements] = useState<Achievement[]>(INITIAL_ACHIEVEMENTS);
  const [startDate, setStartDate] = useState<string>('');

  // Load data from storage on app start
  useEffect(() => {
    const loadData = async () => {
      try {
        // Load start date
        let storedStartDate = await AsyncStorage.getItem('startDate');
        if (!storedStartDate) {
          // Set today as the start date if not already set
          storedStartDate = new Date().toISOString().split('T')[0];
          await AsyncStorage.setItem('startDate', storedStartDate);
        }
        setStartDate(storedStartDate);

        // Load today's prayers
        const todayPrayersData = await AsyncStorage.getItem('todayPrayers');
        if (todayPrayersData) {
          const parsed = JSON.parse(todayPrayersData);
          // Check if it's still the same day
          const today = new Date().toISOString().split('T')[0];
          if (parsed.date === today) {
            setTodayPrayers(parsed.prayers);
          } else {
            // Reset for new day
            const resetPrayers = INITIAL_PRAYERS.map(prayer => ({
              ...prayer,
              completed: false
            }));
            setTodayPrayers(resetPrayers);
            await AsyncStorage.setItem('todayPrayers', JSON.stringify({
              date: today,
              prayers: resetPrayers
            }));
          }
        } else {
          // Initialize today's data
          const today = new Date().toISOString().split('T')[0];
          await AsyncStorage.setItem('todayPrayers', JSON.stringify({
            date: today,
            prayers: INITIAL_PRAYERS
          }));
        }

        // Load saved duas
        const savedDuasData = await AsyncStorage.getItem('savedDuas');
        if (savedDuasData) {
          setSavedDuas(JSON.parse(savedDuasData));
        }

        // Load achievements
        const achievementsData = await AsyncStorage.getItem('achievements');
        if (achievementsData) {
          setAchievements(JSON.parse(achievementsData));
        }

        // Removed loading notification settings
      } catch (error) {
        console.error('Failed to load data:', error);
      }
    };

    loadData();
  }, []);

  // Save prayers when they change
  useEffect(() => {
    const savePrayers = async () => {
      try {
        const today = new Date().toISOString().split('T')[0];
        await AsyncStorage.setItem('todayPrayers', JSON.stringify({
          date: today,
          prayers: todayPrayers
        }));

        // Also save to historical data
        await saveHistoricalPrayerData(today, todayPrayers);
      } catch (error) {
        console.error('Failed to save prayers:', error);
      }
    };

    savePrayers();
  }, [todayPrayers]);

  // Save duas when they change
  useEffect(() => {
    const saveDuas = async () => {
      try {
        await AsyncStorage.setItem('savedDuas', JSON.stringify(savedDuas));
      } catch (error) {
        console.error('Failed to save duas:', error);
      }
    };

    saveDuas();
  }, [savedDuas]);

  // Save achievements when they change
  useEffect(() => {
    const saveAchievements = async () => {
      try {
        await AsyncStorage.setItem('achievements', JSON.stringify(achievements));
      } catch (error) {
        console.error('Failed to save achievements:', error);
      }
    };

    saveAchievements();
  }, [achievements]);

  // Removed saving notification settings

  // Save historical prayer data
  const saveHistoricalPrayerData = async (date: string, prayers: Prayer[]) => {
    try {
      // Save individual day's data
      await AsyncStorage.setItem(`prayerHistory_${date}`, JSON.stringify({
        date,
        prayers
      }));
    } catch (error) {
      console.error('Failed to save historical prayer data:', error);
    }
  };

  // Get historical prayer data for a specific date
  const getHistoricalPrayerData = async (date: string): Promise<DailyPrayerData | null> => {
    try {
      const data = await AsyncStorage.getItem(`prayerHistory_${date}`);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Failed to get historical prayer data:', error);
      return null;
    }
  };

  // Prayer tracking functions
  const markPrayerComplete = (prayerId: PrayerType) => {
    setTodayPrayers(prev => prev.map(prayer =>
      prayer.id === prayerId
        ? { ...prayer, completed: true, timestamp: Date.now() }
        : prayer
    ));
  };

  const markPrayerIncomplete = (prayerId: PrayerType) => {
    setTodayPrayers(prev => prev.map(prayer =>
      prayer.id === prayerId
        ? { ...prayer, completed: false, timestamp: undefined }
        : prayer
    ));
  };

  // Function to get the start date
  const getStartDate = async (): Promise<string> => {
    if (startDate) return startDate;

    const storedStartDate = await AsyncStorage.getItem('startDate');
    return storedStartDate || new Date().toISOString().split('T')[0];
  };

  // Function to calculate total days of prayer tracking
  const getTotalPrayerDays = (): number => {
    if (!startDate) return 1;

    const start = new Date(startDate);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return diffDays + 1; // Include the start day
  };

  // Enhanced weekly progress function that shows data from the starting day
  const getWeeklyProgress = async (): Promise<{ day: string; date: string; completed: number; total: number }[]> => {
    const today = new Date();
    const days = [];

    // Generate the last 7 days including today
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);

      // Format date as YYYY-MM-DD
      const dateString = date.toISOString().split('T')[0];

      // Get day name (e.g., Mon, Tue)
      const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const dayName = dayNames[date.getDay()];

      // Try to get historical data for this date
      const historicalData = await getHistoricalPrayerData(dateString);

      // Calculate completed prayers
      let completed = 0;
      if (dateString === today.toISOString().split('T')[0]) {
        // Today's data - use current state
        completed = todayPrayers.filter(p => p.completed).length;
      } else if (historicalData) {
        // Historical data available
        completed = historicalData.prayers.filter(p => p.completed).length;
      } else {
        // No data available - default to 0
        completed = 0;
      }

      days.push({
        day: dayName,
        date: dateString,
        completed: completed,
        total: 5
      });
    }

    return days;
  };

  // Dua functions
  const addDua = (dua: Omit<Dua, 'id'>) => {
    const newDua: Dua = {
      ...dua,
      id: Date.now().toString()
    };
    setSavedDuas(prev => [...prev, newDua]);
  };

  const removeDua = (duaId: string) => {
    setSavedDuas(prev => prev.filter(dua => dua.id !== duaId));
  };

  // Achievement functions
  const checkAchievements = () => {
    // In a real app, this would check actual conditions
    // For now, we'll just return the current achievements
    return achievements;
  };

  // Reset all data function
  const resetAllData = async (): Promise<void> => {
    try {
      // Get all keys before clearing to log what's being deleted
      const allKeys = await AsyncStorage.getAllKeys();
      console.log('Clearing all data. Keys to be deleted:', allKeys);

      // Clear ALL AsyncStorage data (this includes all prayerHistory_* entries, streaks, etc.)
      await AsyncStorage.clear();

      // Reset all state to initial values
      setTodayPrayers(INITIAL_PRAYERS);
      setSavedDuas(INITIAL_DUAS);
      setAchievements(INITIAL_ACHIEVEMENTS);

      // Set new start date (today)
      const newStartDate = new Date().toISOString().split('T')[0];
      setStartDate(newStartDate);
      await AsyncStorage.setItem('startDate', newStartDate);

      // Initialize today's prayers with fresh data
      await AsyncStorage.setItem('todayPrayers', JSON.stringify({
        date: newStartDate,
        prayers: INITIAL_PRAYERS
      }));

      // Initialize fresh achievements
      await AsyncStorage.setItem('achievements', JSON.stringify(INITIAL_ACHIEVEMENTS));

      // Initialize fresh duas
      await AsyncStorage.setItem('savedDuas', JSON.stringify(INITIAL_DUAS));

      console.log('App reset complete. All historical data, streaks, and achievements cleared.');
    } catch (error) {
      console.error('Failed to reset data:', error);
      throw error;
    }
  };

  return (
    <DataContext.Provider value={{
      // Prayer tracking
      todayPrayers,
      markPrayerComplete,
      markPrayerIncomplete,
      getWeeklyProgress,
      getStartDate,
      getTotalPrayerDays,

      // Duas
      savedDuas,
      addDua,
      removeDua,

      // Achievements
      achievements,
      checkAchievements,

      // Settings
      resetAllData,
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = (): DataContextType => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};