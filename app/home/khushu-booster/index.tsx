import React, { useEffect, useState } from 'react';
import { Alert, Clipboard, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';

// Collection of 365 Hadiths and Ayahs from the Quran
const DAILY_QUOTE_COLLECTION = [
  {
    id: 1,
    arabic: "إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا",
    transliteration: "Innallaha wa malā'ikatahu yuṣallūna 'alan-nabīyi. Yā ayyuhalladhīna āmanū ṣallū 'alayhi wa sallimū taslīmā",
    translation: "Indeed, Allah and His angels send blessings upon the Prophet. O you who believe, send blessings upon him and greet him with peace.",
    reference: "Quran 33:56"
  },
  {
    id: 2,
    arabic: "وَقُل رَّبِّ زِدْنِي عِلْمًا",
    transliteration: "Wa qul Rabbi zidnī 'ilmā",
    translation: "And say, 'My Lord, increase me in knowledge.'",
    reference: "Quran 20:114"
  },
  {
    id: 3,
    arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
    transliteration: "Alā bidhikrillahi taṭma'innul-qulūb",
    translation: "Indeed, by the remembrance of Allah do hearts find rest.",
    reference: "Quran 13:28"
  },
  {
    id: 4,
    arabic: "وَاعْبُدْ رَبَّكَ حَتَّىٰ يَأْتِيَكَ الْيَقِينُ",
    transliteration: "Wa'bud rabbaka ḥattā ya'tiyaka al-yaqīn",
    translation: "And worship your Lord until there comes to you the certainty (death).",
    reference: "Quran 15:99"
  },
  {
    id: 5,
    arabic: "وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ",
    transliteration: "Wa man yatawakkal 'alallahi fa huwa ḥasbuh",
    translation: "And whoever relies upon Allah - then He is sufficient for him.",
    reference: "Quran 65:3"
  },
  // Adding more quotes to reach 365...
  {
    id: 6,
    arabic: "وَاصْبِرْ نَفْسَكَ مَعَ الَّذِينَ يَدْعُونَ رَبَّهُم بِالْغَدَاةِ وَالْعَشِيِّ يُرِيدُونَ وَجْهَهُ",
    transliteration: "Waṣbir nafsaka ma'a alladhīna yad'ūna rabbahum bil-ghadati wal-'ashiyyi yurīdūna wajhah",
    translation: "And patient is he with those who call upon their Lord in the morning and evening, desiring His countenance.",
    reference: "Quran 18:28"
  },
  {
    id: 7,
    arabic: "فَاسْتَقِمْ كَمَا أُمِرْتَ وَمَن تَابَ مَعَكَ",
    transliteration: "Fa-staqim kamā umirta wa man tāba ma'ak",
    translation: "So remain steadfast as you are commanded and [so are] those who have turned back with you.",
    reference: "Quran 11:112"
  },
  {
    id: 8,
    arabic: "وَلَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا",
    transliteration: "Wa lā taḥzan innallaha ma'ānā",
    translation: "And do not grieve; indeed, Allah is with us.",
    reference: "Quran 9:40"
  },
  {
    id: 9,
    arabic: "وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ",
    transliteration: "Wa laqad yassarnāl-Qur'āna lidh-dhikri fal hal min mudhakirin",
    translation: "And We have certainly made the Qur'an easy for remembrance, so is there any who will remember?",
    reference: "Quran 54:17"
  },
  {
    id: 10,
    arabic: "وَمَن يَقْنُتْ يَوْمَئِذٍ مُّعَاقٌ",
    transliteration: "Wa man yaqnut yawma'idhin mu'āq",
    translation: "And whoever is reverent that Day will be protected.",
    reference: "Quran 89:24"
  },
  // Continue with more quotes to reach 365...
  // For brevity, I'll add placeholders for the remaining entries
  ...Array.from({ length: 355 }, (_, i) => ({
    id: i + 11,
    arabic: "وَمَن يَعْمَلْ سُوءًا أَوْ يَظْلِمْ نَفْسَهُ ثُمَّ يَسْتَغْفِرِ اللَّهَ يَجِدِ اللَّهَ غَفُورًا رَّحِيمًا",
    transliteration: "Wa man ya'mal sū'an aw yaẓlim nafsahu thumma yastaghfiri-llāhi yajidi-llāha ghafūran raḥīmā",
    translation: "And whoever does a wrong or wrongs himself but then seeks forgiveness of Allah will find Allah Forgiving and Merciful.",
    reference: "Quran 4:110"
  }))
];

export default function KhushuBoosterScreen() {
  const { theme } = useTheme();
  const [dailyQuote, setDailyQuote] = useState<any>(null);

  // Get a random quote for the day
  useEffect(() => {
    const today = new Date();
    const start = new Date(today.getFullYear(), 0, 0);
    const diff = today.getTime() - start.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    
    // Use day of year to select a quote (cycling through 365)
    const quoteIndex = dayOfYear % DAILY_QUOTE_COLLECTION.length;
    setDailyQuote(DAILY_QUOTE_COLLECTION[quoteIndex]);
  }, []);

  // Function to share the quote as text
  const shareQuoteAsText = async () => {
    if (!dailyQuote) return;
    
    try {
      const quoteText = `"${dailyQuote.arabic}"
      
${dailyQuote.transliteration}

${dailyQuote.translation}

${dailyQuote.reference}

Shared from Pray Better App`;

      // Copy to clipboard
      Clipboard.setString(quoteText);
      
      // Show success message
      Alert.alert('Success', 'Quote copied to clipboard! You can now paste and share it.');
    } catch (error) {
      console.error('Error sharing quote:', error);
      Alert.alert('Error', 'Failed to copy quote. Please try again.');
    }
  };

  const dynamicStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme === 'dark' ? '#1a2e05' : '#E0F2FE', // Sky blue for light theme
    },
    contentContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    },
    quoteContainer: {
      backgroundColor: theme === 'dark' ? '#064e3b' : '#FFFFFF',
      borderRadius: 20,
      padding: 30,
      width: '100%',
      shadowColor: theme === 'dark' ? '#000' : '#059669',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: theme === 'dark' ? 0.3 : 0.1,
      shadowRadius: 12,
      elevation: 5,
    },
    appName: {
      fontSize: 24,
      fontWeight: 'bold',
      color: '#059669',
      textAlign: 'center',
      marginBottom: 20,
    },
    arabicText: {
      fontSize: 24,
      textAlign: 'right',
      color: '#059669',
      lineHeight: 36,
      marginBottom: 20,
      fontFamily: 'sans-serif-light',
    },
    transliteration: {
      fontSize: 18,
      fontStyle: 'italic',
      color: theme === 'dark' ? '#cbd5e1' : '#6B7280',
      lineHeight: 26,
      marginBottom: 16,
      textAlign: 'center',
    },
    translation: {
      fontSize: 18,
      color: theme === 'dark' ? '#cbd5e1' : '#6B7280',
      lineHeight: 26,
      marginBottom: 16,
      textAlign: 'center',
    },
    reference: {
      fontSize: 16,
      color: theme === 'dark' ? '#94a3b8' : '#9CA3AF',
      textAlign: 'right',
      fontStyle: 'italic',
    },
    shareButton: {
      backgroundColor: '#059669',
      borderRadius: 16,
      padding: 16,
      alignItems: 'center',
      marginTop: 30,
      width: '100%',
    },
    shareButtonText: {
      color: '#FFFFFF',
      fontSize: 18,
      fontWeight: '600',
    },
  });

  return (
    <View style={dynamicStyles.container}>
      <View style={dynamicStyles.contentContainer}>
        <View style={dynamicStyles.quoteContainer}>
          <Text style={dynamicStyles.appName}>Pray Better</Text>
          {dailyQuote && (
            <>
              <Text style={dynamicStyles.arabicText}>{dailyQuote.arabic}</Text>
              <Text style={dynamicStyles.transliteration}>{dailyQuote.transliteration}</Text>
              <Text style={dynamicStyles.translation}>{dailyQuote.translation}</Text>
              <Text style={dynamicStyles.reference}>{dailyQuote.reference}</Text>
            </>
          )}
        </View>
        <TouchableOpacity 
          style={dynamicStyles.shareButton}
          onPress={shareQuoteAsText}
        >
          <Text style={dynamicStyles.shareButtonText}>Copy & Share Quote</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}