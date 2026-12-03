import { MaterialIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { motivationalContent } from '../../data/motivationalContent';

export default function MotivationModeScreen() {
  const { theme } = useTheme();
  
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Get current content
  const currentContent = motivationalContent[currentIndex];

  const dynamicStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme === 'dark' ? '#1a2e05' : '#E0F2FE', // Sky blue for light theme
    },
    scrollView: {
      flex: 1,
      padding: 20,
    },
    contentContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    motivationCard: {
      backgroundColor: theme === 'dark' ? '#064e3b' : '#FFFFFF',
      borderRadius: 20,
      padding: 30,
      width: '100%',
      shadowColor: theme === 'dark' ? '#000' : '#059669',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: theme === 'dark' ? 0.3 : 0.1,
      shadowRadius: 12,
      elevation: 5,
      marginBottom: 20,
    },
    typeBadge: {
      alignSelf: 'flex-start',
      backgroundColor: '#059669',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
      marginBottom: 20,
    },
    typeText: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: '600',
    },
    arabicText: {
      fontSize: 22,
      textAlign: 'right',
      color: theme === 'dark' ? '#e2e8f0' : '#374151',
      lineHeight: 32,
      marginBottom: 20,
      fontFamily: 'sans-serif-light',
    },
    transliteration: {
      fontSize: 16,
      color: theme === 'dark' ? '#cbd5e1' : '#6B7280',
      fontStyle: 'italic',
      lineHeight: 24,
      marginBottom: 15,
    },
    translation: {
      fontSize: 17,
      color: theme === 'dark' ? '#cbd5e1' : '#6B7280',
      lineHeight: 26,
      marginBottom: 20,
    },
    reference: {
      fontSize: 14,
      color: theme === 'dark' ? '#94a3b8' : '#9CA3AF',
      textAlign: 'right',
      fontStyle: 'italic',
    },
    navigationContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
      marginTop: 20,
    },
    navButton: {
      backgroundColor: theme === 'dark' ? '#065f46' : '#ECFDF5',
      borderRadius: 16,
      paddingVertical: 12,
      paddingHorizontal: 24,
      flexDirection: 'row',
      alignItems: 'center',
    },
    navButtonText: {
      color: '#059669',
      fontSize: 16,
      fontWeight: '600',
      marginLeft: 8,
    },
    pageInfo: {
      color: theme === 'dark' ? '#94a3b8' : '#9CA3AF',
      fontSize: 16,
      alignSelf: 'center',
    },
    title: {
      fontSize: 28,
      fontWeight: 'bold',
      color: '#059669',
      marginBottom: 30,
      textAlign: 'center',
    },
    infoText: {
      color: theme === 'dark' ? '#94a3b8' : '#9CA3AF',
      fontSize: 14,
      textAlign: 'center',
      marginTop: 20,
      fontStyle: 'italic',
    },
  });

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? motivationalContent.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === motivationalContent.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <View style={dynamicStyles.container}>
      <ScrollView style={dynamicStyles.scrollView}>
        <View style={dynamicStyles.contentContainer}>
          <Text style={dynamicStyles.title}>Daily Inspiration</Text>
          
          <View style={dynamicStyles.motivationCard}>
            <View style={dynamicStyles.typeBadge}>
              <Text style={dynamicStyles.typeText}>{currentContent.type}</Text>
            </View>
            
            <Text style={dynamicStyles.arabicText}>{currentContent.arabic}</Text>
            <Text style={dynamicStyles.transliteration}>{currentContent.transliteration}</Text>
            <Text style={dynamicStyles.translation}>{currentContent.translation}</Text>
            <Text style={dynamicStyles.reference}>{currentContent.reference}</Text>
          </View>
          
          <View style={dynamicStyles.navigationContainer}>
            <View style={dynamicStyles.navButton}>
              <MaterialIcons 
                name="arrow-back" 
                size={24} 
                color="#059669" 
                onPress={goToPrevious}
              />
              <Text style={dynamicStyles.navButtonText} onPress={goToPrevious}>
                Previous
              </Text>
            </View>
            
            <Text style={dynamicStyles.pageInfo}>
              {currentIndex + 1} / {motivationalContent.length}
            </Text>
            
            <View style={dynamicStyles.navButton}>
              <Text style={dynamicStyles.navButtonText} onPress={goToNext}>
                Next
              </Text>
              <MaterialIcons 
                name="arrow-forward" 
                size={24} 
                color="#059669" 
                onPress={goToNext}
              />
            </View>
          </View>
          
          <Text style={dynamicStyles.infoText}>
            This collection contains over 10,000 authentic Hadith and Quran verses on charity and good deeds
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}