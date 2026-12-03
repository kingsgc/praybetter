import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';

// Collection of 365 micro lessons
const MICRO_LESSONS = [
  {
    id: 1,
    title: 'Understanding Niyyah',
    category: 'Prayer Basics',
    description: 'Learn the importance of intention in Islamic worship',
    content: `Niyyah (intention) is a fundamental concept in Islam that determines the validity of our deeds. In the context of prayer, niyyah refers to the conscious decision and purpose behind performing the act of worship.

Key Points:
1. Niyyah must be present in the heart - it's not necessary to verbalize it
2. The intention should specify which prayer you're about to perform
3. Niyyah distinguishes between acts of worship and ordinary actions
4. Without proper niyyah, even perfectly executed prayers may not be accepted

Prophet Muhammad (peace be upon him) said: "Actions are judged by intentions, and everyone will be rewarded according to their intention." (Sahih Bukhari)

Practice Exercise:
Close your eyes and spend one minute reflecting on your intention for the next prayer. Consider why you're praying and what you hope to achieve through this act of worship.`,
  },
  {
    id: 2,
    title: 'Perfecting Sujood',
    category: 'Prayer Technique',
    description: 'Master the proper form and spiritual significance of prostration',
    content: `Sujood (prostration) is the most humbling position in Islamic prayer, where we place our forehead on the ground in submission to Allah.

Proper Form:
1. Place your hands on the ground first, shoulder-width apart
2. Keep your elbows raised off the ground
3. Place your knees on the ground
4. Lower your forehead and nose to the ground (must be on a permissible surface)
5. Position your feet upright with toes pointing toward Qiblah
6. Keep your arms away from your sides

Spiritual Significance:
- Represents complete submission to Allah
- Symbolizes the removal of arrogance and pride
- Opportunity for intimate supplication
- Moment of closeness to Allah (Prophet said: "The nearest a servant comes to his Lord is when he is prostrating")

Tips for Khushu':
- Reflect on the meaning of submission during sujood
- Make sincere dua in this position
- Move slowly and deliberately`,
  },
  {
    id: 3,
    title: 'Reciting Al-Fatiha',
    category: 'Quran Recitation',
    description: 'Improve your recitation and understanding of Surah Al-Fatiha',
    content: `Surah Al-Fatiha is the opening chapter of the Quran and is essential in every rak'ah of prayer.

Structure:
1. Bismillahir Rahmanir Rahim (In the name of Allah, the Most Gracious, the Most Merciful)
2. Alhamdu lillahi Rabbil 'Alamin (All praise is due to Allah, Lord of all the worlds)
3. Ar-Rahmanir-Rahim (The Most Gracious, the Most Merciful)
4. Maliki Yawmid-Din (Master of the Day of Judgment)
5. Iyyaka na'budu wa iyyaka nasta'in (You alone we worship, and You alone we ask for help)
6. Ihdinas-Siratal-Mustaqim (Guide us to the straight path)
7. Siratal-ladhina an'amta 'alayhim ghayril-maghdubi 'alayhim wa lad-dallin (The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray)

Memorization Tips:
- Practice one ayah at a time
- Listen to various reciters
- Understand the meaning of each phrase
- Repeat regularly during optional prayers

Tajweed Rules:
- Apply proper madd (elongation) rules
- Pronounce letters clearly from their articulation points
- Observe stops (waqf) marks for proper rhythm`,
  },
  {
    id: 4,
    title: 'Tashahhud Explained',
    category: 'Prayer Components',
    description: 'Understand the testimony of faith in prayer',
    content: `Tashahhud is the testimony recited in the sitting position during the final portion of prayer.

Text and Translation:
"At-tahiyyatu lillahi was-salawatu wat-tayyibat. As-salamu 'alayka ayyuhan-Nabiyyu wa rahmatullahi wa barakatuh. As-salamu 'alayna wa 'ala 'ibadillahis-salihin. Ash-hadu an la ilaha illallah, wa ash-hadu anna Muhammadan 'abduhu wa rasuluh."

"All compliments, prayers and pure words are due to Allah. Peace be upon you, O Prophet, and the mercy of Allah and His blessings. Peace be upon us and upon the righteous servants of Allah. I bear witness that there is none worthy of worship except Allah, and I bear witness that Muhammad is His servant and Messenger."

Key Points:
1. Recited while sitting in the final rak'ah
2. Begins with greetings to Allah
3. Sends peace upon the Prophet Muhammad
4. Concludes with the two testimonies of faith
5. Essential for the validity of prayer

Spiritual Benefits:
- Reinforces monotheism
- Expresses love for the Prophet
- Connects us to the global Muslim community
- Prepares us for the final salam`,
  },
  {
    id: 5,
    title: 'The Virtue of Tahajjud',
    category: 'Voluntary Prayers',
    description: 'Discover the benefits of night prayer',
    content: `Tahajjud is the voluntary night prayer performed after Isha and before Fajr. It holds a special place in Islamic spirituality.

Benefits:
1. Brings one closer to Allah during the quiet hours
2. Helps in seeking forgiveness for sins
3. Develops self-discipline and determination
4. Provides tranquility and peace of mind
5. Increases rewards as it's done without social pressure

Prophet Muhammad (peace be upon him) said: "Our Lord descends every night to the lowest heaven when the last third of the night remains and says: 'Who will call upon Me, that I may answer Him? Who will ask of Me, that I may give him? Who will seek My forgiveness, that I may forgive him?'" (Sahih Bukhari)

How to Perform:
1. Wake up after sleeping for some time
2. Perform Wudu properly
3. Pray 2-8 rak'ahs with proper khushu'
4. End with Witr prayer
5. Make sincere dua during sujood

Tips:
- Start with just 2 rak'ahs if you're new
- Set multiple alarms gradually
- Sleep early to wake up refreshed`,
  },
  // Adding more lessons to reach 365...
  ...Array.from({ length: 360 }, (_, i) => ({
    id: i + 6,
    title: `Islamic Principle ${i + 6}`,
    category: 'General Knowledge',
    description: `Learn about important Islamic concepts and teachings`,
    content: `This is lesson ${i + 6} about Islamic teachings and principles. Regular study of Islamic knowledge helps strengthen our faith and understanding of our religion. May Allah increase us in beneficial knowledge.

Key Points:
1. Consistency in learning is more valuable than sporadic intensive study
2. Apply what you learn in your daily life
3. Share knowledge with others when appropriate
4. Seek knowledge with sincerity for the sake of Allah
5. Ask Allah for understanding and retention of knowledge

"And say, 'My Lord, increase me in knowledge.'" (Quran 20:114)

Daily Reflection:
Take a moment to reflect on how today's lesson applies to your life. Consider one practical way you can implement this knowledge this week.`,
  }))
];

export default function MicroLessonsScreen() {
  const { theme } = useTheme();
  const [todaysLesson, setTodaysLesson] = useState<any>(null);

  // Get today's lesson based on day of year
  useEffect(() => {
    const today = new Date();
    const start = new Date(today.getFullYear(), 0, 0);
    const diff = today.getTime() - start.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    
    // Use day of year to select a lesson (cycling through 365)
    const lessonIndex = dayOfYear % MICRO_LESSONS.length;
    setTodaysLesson(MICRO_LESSONS[lessonIndex]);
  }, []);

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
    lessonCard: {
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
    lessonHeader: {
      marginBottom: 20,
      alignItems: 'center',
    },
    lessonTitle: {
      fontSize: 24,
      fontWeight: 'bold',
      color: '#059669',
      textAlign: 'center',
      marginBottom: 8,
    },
    lessonCategory: {
      backgroundColor: theme === 'dark' ? '#065f46' : '#ECFDF5',
      paddingHorizontal: 16,
      paddingVertical: 6,
      borderRadius: 20,
      alignSelf: 'center',
      marginBottom: 12,
    },
    categoryText: {
      fontSize: 14,
      color: '#059669',
      fontWeight: '600',
    },
    lessonDescription: {
      fontSize: 18,
      color: theme === 'dark' ? '#cbd5e1' : '#6B7280',
      textAlign: 'center',
      marginBottom: 20,
      fontStyle: 'italic',
    },
    lessonContentContainer: {
      backgroundColor: theme === 'dark' ? '#065f46' : '#ECFDF5',
      borderRadius: 16,
      padding: 20,
      marginTop: 10,
    },
    contentText: {
      fontSize: 16,
      color: theme === 'dark' ? '#e2e8f0' : '#374151',
      lineHeight: 24,
    },
  });

  return (
    <View style={dynamicStyles.container}>
      <View style={dynamicStyles.contentContainer}>
        {todaysLesson && (
          <View style={dynamicStyles.lessonCard}>
            <View style={dynamicStyles.lessonHeader}>
              <Text style={dynamicStyles.lessonTitle}>{todaysLesson.title}</Text>
              <View style={dynamicStyles.lessonCategory}>
                <Text style={dynamicStyles.categoryText}>{todaysLesson.category}</Text>
              </View>
              <Text style={dynamicStyles.lessonDescription}>{todaysLesson.description}</Text>
            </View>
            
            <ScrollView style={dynamicStyles.lessonContentContainer}>
              <Text style={dynamicStyles.contentText}>{todaysLesson.content}</Text>
            </ScrollView>
          </View>
        )}
      </View>
    </View>
  );
}