import { MaterialIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../contexts/ThemeContext';

export default function TabLayout() {
  const { theme, themeColors } = useTheme();

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: '#059669', // Emerald green
          tabBarInactiveTintColor: theme === 'dark' ? '#94a3b8' : '#9CA3AF',
          tabBarStyle: {
            backgroundColor: theme === 'dark' ? '#1a2e05' : '#FFFFFF',
            borderTopWidth: 1,
            borderTopColor: theme === 'dark' ? '#064e3b' : '#E5E7EB',
            paddingBottom: Platform.OS === 'ios' ? 20 : 8,
            paddingTop: 8,
            height: Platform.OS === 'ios' ? 85 : 65,
            elevation: 10,
            shadowColor: '#059669',
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
          },
          headerShown: false,
        }}>
        <Tabs.Screen
          name="home"
          options={{
            title: 'Home',
            tabBarIcon: ({ color, focused, size }) => (
              <MaterialIcons 
                name="home" 
                size={focused ? 28 : 26} 
                color={color} 
                style={styles.tabIcon}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="prayers"
          options={{
            title: 'Prayers',
            tabBarIcon: ({ color, focused, size }) => (
              <MaterialIcons 
                name="access-time" 
                size={focused ? 28 : 26} 
                color={color} 
                style={styles.tabIcon}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: 'Settings',
            tabBarIcon: ({ color, focused, size }) => (
              <MaterialIcons 
                name="settings" 
                size={focused ? 28 : 26} 
                color={color} 
                style={styles.tabIcon}
              />
            ),
          }}
        />
      </Tabs>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0FDF4', // Light emerald background
  },
  tabIcon: {
    marginBottom: 4,
  },
});