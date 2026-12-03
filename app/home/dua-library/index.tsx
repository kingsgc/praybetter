import { MaterialIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';

export default function DuaLibraryScreen() {
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'morning', name: 'Morning' },
    { id: 'evening', name: 'Evening' },
    { id: 'prayer', name: 'Before/After Prayer' },
    { id: 'travel', name: 'Travel' },
    { id: 'food', name: 'Food' },
    { id: 'sleep', name: 'Sleep' },
    { id: 'distress', name: 'Distress' },
    { id: 'guidance', name: 'Guidance' },
  ];

  const popularDuas = [
    {
      id: '1',
      title: 'For Waking Up',
      category: 'morning',
      arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
      transliteration: 'Alhamdu lillahi alladhi ahyanā ba‘da mā amatānā wa ilayhi annushūr',
      translation: 'Praise is to Allah who has brought us back to life after He caused us to die, and to Him is the resurrection.',
      reference: 'Sunan Ibn Majah 3:11'
    },
    {
      id: '2',
      title: 'For Entering Mosque',
      category: 'prayer',
      arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
      transliteration: 'Allahumma iftah li abwāba rahmatik',
      translation: 'O Allah, open for me the doors of Your mercy.',
      reference: 'Sunan at-Tirmidhi 1:133'
    },
    {
      id: '3',
      title: 'For Leaving Mosque',
      category: 'prayer',
      arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
      transliteration: 'Allahumma innī as-aluka min faḍlik',
      translation: 'O Allah, I ask You for Your bounty.',
      reference: 'Sunan at-Tirmidhi 1:134'
    },
    {
      id: '4',
      title: 'For Distress',
      category: 'distress',
      arabic: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
      transliteration: 'Lā ilāha illā anta, subhānaka innī kuntu minaẓ-ẓālimīn',
      translation: 'There is none worthy of worship except You; Glory is to You. Indeed, I have been wrong.',
      reference: 'Quran 21:87'
    },
    {
      id: '5',
      title: 'For Guidance',
      category: 'guidance',
      arabic: 'اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ',
      transliteration: 'Allahumma ihdini fiman hadayt',
      translation: 'O Allah, guide me among those whom You have guided.',
      reference: 'Sunan Ibn Majah 2:331'
    },
    {
      id: '6',
      title: 'For Protection',
      category: 'travel',
      arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
      transliteration: 'A‘ūdhu bikalimātillāh it-tāmmāti min sharri mā khalaq',
      translation: 'I seek refuge in the perfect words of Allah from the evil of what He has created.',
      reference: 'Sahih Muslim 4:2079'
    },
    {
      id: '7',
      title: 'Upon Hearing the Rooster',
      category: 'morning',
      arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ بِهَذَا الدُّعَاءِ وَبِكُلِّ دُعَاءٍ أَنْتَ مُعْطِي بِهِ مَنْ سَأَلَكَ',
      transliteration: 'Allahumma inni as-aluka bihadha ad-du\'a-i wa bi-kulli du\'a-in anta mu\'ti bihi man sa-alak',
      translation: 'O Allah, I ask You by this supplication and by every supplication by which You give to whoever asks You.',
      reference: 'Sunan Abu Dawud 4:323'
    },
    {
      id: '8',
      title: 'When Putting on Clothes',
      category: 'daily',
      arabic: 'اللَّهُمَّ لَكَ الْحَمْدُ أَنْتَ كَسَوْتَنِيهَا وَأَسْأَلُكَ خَيْرَهَا وَخَيْرَ مَا صُنِعَتْ لَهَا',
      transliteration: 'Allahumma laka al-hamd, anta kasawtaniiha wa as-aluka khayraha wa khayra ma suni\'at laha',
      translation: 'O Allah, praise is Yours. You have clothed me. I ask You for its goodness and the goodness of what it was made for.',
      reference: 'Sunan Abu Dawud 4:41'
    },
    {
      id: '9',
      title: 'When Entering the Bathroom',
      category: 'daily',
      arabic: 'بِسْمِ اللَّهِ اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ',
      transliteration: 'Bismillah. Allahumma inni a\'udhu bika minal khubuthi wal khabaith',
      translation: 'In the name of Allah. O Allah, I seek refuge in You from male and female devils.',
      reference: 'Sahih al-Bukhari 1:165'
    },
    {
      id: '10',
      title: 'When Leaving the Bathroom',
      category: 'daily',
      arabic: 'غُفْرَانَكَ الْحَمْدُ لِلَّهِ الَّذِي أَذْهَبَ عَنِّي الْأَذَى وَعَافَانِي',
      transliteration: 'Ghufraanak. Alhamdu lillah alladhi adhhaba \'anniyal adha wa \'aafani',
      translation: 'I seek Your forgiveness. Praise be to Allah who has removed harm from me and granted me well-being.',
      reference: 'Sunan Abu Dawud 1:31'
    },
    {
      id: '11',
      title: 'Before Eating',
      category: 'food',
      arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      transliteration: 'Bismillahir-Rahmanir-Rahim',
      translation: 'In the name of Allah, the Most Gracious, the Most Merciful.',
      reference: 'Quran 27:30'
    },
    {
      id: '12',
      title: 'After Eating',
      category: 'food',
      arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ',
      transliteration: 'Alhamdu lillahilladhi at’amana wa saqana wa ja’alana muslimin',
      translation: 'Praise be to Allah who fed us and gave us drink, and made us Muslims.',
      reference: 'Sunan Abu Dawud 3:13'
    },
    {
      id: '13',
      title: 'When Dressing',
      category: 'daily',
      arabic: 'اللَّهُمَّ كَمَا كَسَوْتَنِي ثَوْبَ الْعِزَّةِ وَالْبَهَاءِ فَاكْسُنِي ثَوْبَ الْعِفَّةِ وَالتَّقْوَىٰ',
      transliteration: 'Allahumma kama kasawtani thawbal ‘izzati wal bahai faksuni thawbal ‘iffati wat-taqwa',
      translation: 'O Allah, just as You have clothed me with the garment of honor and dignity, clothe me with the garment of chastity and piety.',
      reference: 'Musnad Ahmad 4:390'
    },
    {
      id: '14',
      title: 'For Rain',
      category: 'weather',
      arabic: 'اللَّهُمَّ صَيِّبًا نَافِعًا',
      transliteration: 'Allahumma sayyiban nafi’an',
      translation: 'O Allah, (send) beneficial rain.',
      reference: 'Sahih al-Bukhari 1:219'
    },
    {
      id: '15',
      title: 'After Rain',
      category: 'weather',
      arabic: 'مُطِرْنَا بِفَضْلِ اللَّهِ وَرَحْمَتِهِ',
      transliteration: 'Mutirna bi-fadlillahi wa rahmatih',
      translation: 'We have been given rain by the grace and mercy of Allah.',
      reference: 'Sahih al-Bukhari 1:220'
    },
    {
      id: '16',
      title: 'During Hardship',
      category: 'distress',
      arabic: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
      transliteration: 'La ilaha illa anta, subhanaka inni kuntu minaz-zalimin',
      translation: 'There is none worthy of worship except You; Glory is to You. Indeed, I have been wrong.',
      reference: 'Quran 21:87'
    },
    {
      id: '17',
      title: 'For Forgiveness',
      category: 'repentance',
      arabic: 'رَبِّ اغْفِرْ لِي رَبِّ اغْفِرْ لِي',
      transliteration: 'Rabbi ighfir li, Rabbi ighfir li',
      translation: 'My Lord, forgive me, my Lord, forgive me.',
      reference: 'Sunan at-Tirmidhi 5:524'
    },
    {
      id: '18',
      title: 'For Patience',
      category: 'patience',
      arabic: 'رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا',
      transliteration: 'Rabbana afrigh \'alayna sabran',
      translation: 'Our Lord, pour upon us patience.',
      reference: 'Quran 2:250'
    },
    {
      id: '19',
      title: 'For Knowledge',
      category: 'knowledge',
      arabic: 'رَبِّ زِدْنِي عِلْمًا',
      transliteration: 'Rabbi zidni \'ilman',
      translation: 'My Lord, increase me in knowledge.',
      reference: 'Quran 20:114'
    },
    {
      id: '20',
      title: 'For Righteous Company',
      category: 'social',
      arabic: 'رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي',
      transliteration: 'Rabbi ij\'alni muqima as-salati wa min dhurriyyati',
      translation: 'My Lord, make me one who establishes prayer, and [some] from my descendants.',
      reference: 'Quran 14:40'
    },
    {
      id: '21',
      title: 'For Family',
      category: 'family',
      arabic: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ',
      transliteration: 'Rabbana hab lana min azwajina wa dhurriyyatina qurrata a\'yun',
      translation: 'Our Lord, grant us from our spouses and offspring the joy of our eyes.',
      reference: 'Quran 25:74'
    },
    {
      id: '22',
      title: 'For Parents',
      category: 'family',
      arabic: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
      transliteration: 'Rabbi irhamhuma kama rabbayani saghira',
      translation: 'My Lord, have mercy on them both as they cared for me in childhood.',
      reference: 'Quran 17:24'
    },
    {
      id: '23',
      title: 'For Health',
      category: 'health',
      arabic: 'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي',
      transliteration: 'Allahumma \'afini fi badani, Allahumma \'afini fi sam\'i, Allahumma \'afini fi basari',
      translation: 'O Allah, grant health to my body, O Allah, grant health to my hearing, O Allah, grant health to my sight.',
      reference: 'Sunan Ibn Majah 2:327'
    },
    {
      id: '24',
      title: 'For Prosperity',
      category: 'wealth',
      arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا طَيِّبًا',
      transliteration: 'Allahumma inni as-aluka \'ilman nafi\'an wa rizqan tayyiban',
      translation: 'O Allah, I ask You for beneficial knowledge and good provision.',
      reference: 'Sunan Ibn Majah 1:137'
    },
    {
      id: '25',
      title: 'For Strength',
      category: 'strength',
      arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ',
      transliteration: 'Allahumma inni a\'udhu bika minal hammi wal hazan',
      translation: 'O Allah, I seek refuge in You from anxiety and sorrow.',
      reference: 'Sahih al-Bukhari 7:149'
    },
    {
      id: '26',
      title: 'For Protection from Enemies',
      category: 'protection',
      arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ شَرِّ مَا عَمِلْتُ',
      transliteration: 'Allahumma inni a\'udhu bika min sharri ma \'amiltu',
      translation: 'O Allah, I seek refuge in You from the evil of what I have done.',
      reference: 'Sahih Muslim 4:2076'
    },
    {
      id: '27',
      title: 'For Relief from Difficulties',
      category: 'distress',
      arabic: 'اللَّهُمَّ اكْشِفْ عَنِّي السُّوءَ',
      transliteration: 'Allahumma kshif \'anni as-su\'a',
      translation: 'O Allah, remove misfortune from me.',
      reference: 'Sunan Abu Dawud 4:320'
    },
    {
      id: '28',
      title: 'For Sustenance',
      category: 'wealth',
      arabic: 'اللَّهُمَّ ارْزُقْنَا حَلَالًا طَيِّبًا',
      transliteration: 'Allahumma arzuqna halalan tayyiban',
      translation: 'O Allah, provide us with lawful, good sustenance.',
      reference: 'Sunan Ibn Majah 2:329'
    },
    {
      id: '29',
      title: 'For Gratitude',
      category: 'thankfulness',
      arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
      transliteration: 'Alhamdu lillahi rabbi al-\'alamin',
      translation: 'Praise be to Allah, Lord of the worlds.',
      reference: 'Quran 1:2'
    },
    {
      id: '30',
      title: 'For Peace',
      category: 'peace',
      arabic: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ',
      transliteration: 'Ya Hayyu Ya Qayyum, bi-rahmatika astaghith',
      translation: 'O Ever-Living, O Self-Subsisting, by Your mercy I seek help.',
      reference: 'Sahih al-Bukhari 7:150'
    }
  ];

  // Filter duas based on search query and category
  const filteredDuas = popularDuas.filter(dua => {
    const matchesSearch = 
      dua.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dua.arabic.includes(searchQuery) ||
      (dua.transliteration && dua.transliteration.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (dua.translation && dua.translation.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || dua.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const dynamicStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme === 'dark' ? '#1a2e05' : '#E0F2FE', // Sky blue for light theme
    },
    contentContainer: {
      flex: 1,
    },
    header: {
      padding: 15,
      alignItems: 'center',
      borderBottomWidth: 1,
      borderBottomColor: theme === 'dark' ? '#064e3b' : '#E5E7EB',
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      color: '#059669',
      marginBottom: 4,
    },
    subtitle: {
      fontSize: 14,
      color: theme === 'dark' ? '#cbd5e1' : '#6B7280',
      textAlign: 'center',
    },
    searchContainer: {
      backgroundColor: theme === 'dark' ? '#064e3b' : '#FFFFFF',
      margin: 10,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 12,
      paddingVertical: 8,
      shadowColor: theme === 'dark' ? '#000' : '#059669',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: theme === 'dark' ? 0.3 : 0.1,
      shadowRadius: 6,
      elevation: 3,
    },
    searchInput: {
      flex: 1,
      paddingVertical: 12,
      fontSize: 14,
      color: theme === 'dark' ? '#e2e8f0' : '#374151',
    },
    searchIcon: {
      marginRight: 6,
    },
    dropdownContainer: {
      backgroundColor: theme === 'dark' ? '#064e3b' : '#FFFFFF',
      margin: 10,
      paddingHorizontal: 12,
      paddingVertical: 12,
      shadowColor: theme === 'dark' ? '#000' : '#059669',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: theme === 'dark' ? 0.3 : 0.1,
      shadowRadius: 6,
      elevation: 3,
    },
    dropdownHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    dropdownText: {
      fontSize: 14,
      color: theme === 'dark' ? '#e2e8f0' : '#374151',
    },
    dropdownIcon: {
      color: '#059669',
    },
    dropdownList: {
      backgroundColor: theme === 'dark' ? '#065f46' : '#ECFDF5',
      marginTop: 4,
      maxHeight: 150,
    },
    dropdownItem: {
      padding: 10,
      borderBottomWidth: 1,
      borderBottomColor: theme === 'dark' ? '#064e3b' : '#E5E7EB',
    },
    dropdownItemText: {
      fontSize: 14,
      color: theme === 'dark' ? '#e2e8f0' : '#374151',
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: '#059669',
      marginHorizontal: 15,
      marginVertical: 12,
    },
    duaCard: {
      backgroundColor: theme === 'dark' ? '#064e3b' : '#FFFFFF',
      margin: 10,
      padding: 15,
      shadowColor: theme === 'dark' ? '#000' : '#059669',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: theme === 'dark' ? 0.3 : 0.1,
      shadowRadius: 6,
      elevation: 3,
    },
    duaHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    duaTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: '#059669',
    },
    duaCategory: {
      backgroundColor: theme === 'dark' ? '#065f46' : '#ECFDF5',
      paddingHorizontal: 10,
      paddingVertical: 3,
      borderRadius: 15,
    },
    categoryText: {
      fontSize: 11,
      color: '#059669',
      fontWeight: '500',
    },
    duaArabic: {
      fontSize: 20,
      textAlign: 'right',
      color: theme === 'dark' ? '#e2e8f0' : '#374151',
      lineHeight: 28,
      marginBottom: 12,
      fontFamily: 'sans-serif-light',
    },
    duaTransliteration: {
      fontSize: 14,
      fontStyle: 'italic',
      color: theme === 'dark' ? '#cbd5e1' : '#6B7280',
      lineHeight: 20,
      marginBottom: 10,
    },
    duaTranslation: {
      fontSize: 14,
      color: theme === 'dark' ? '#cbd5e1' : '#6B7280',
      lineHeight: 20,
      marginBottom: 10,
    },
    duaReference: {
      fontSize: 12,
      color: theme === 'dark' ? '#94a3b8' : '#9CA3AF',
      textAlign: 'right',
      fontStyle: 'italic',
    },
    emptyState: {
      alignItems: 'center',
      padding: 30,
    },
    emptyText: {
      fontSize: 14,
      color: theme === 'dark' ? '#94a3b8' : '#9CA3AF',
      textAlign: 'center',
      marginTop: 12,
    },
  });

  return (
    <View style={dynamicStyles.container}>
      <View style={dynamicStyles.header}>
        <Text style={dynamicStyles.title}>Dua Library</Text>
        <Text style={dynamicStyles.subtitle}>A collection of authentic supplications</Text>
      </View>

      <View style={dynamicStyles.contentContainer}>
        <View style={dynamicStyles.searchContainer}>
          <MaterialIcons name="search" size={20} color="#059669" style={dynamicStyles.searchIcon} />
          <TextInput
            style={dynamicStyles.searchInput}
            placeholder="Search duas..."
            placeholderTextColor={theme === 'dark' ? '#94a3b8' : '#9CA3AF'}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Category Dropdown */}
        <TouchableOpacity 
          style={dynamicStyles.dropdownContainer}
          onPress={() => setShowCategoryDropdown(!showCategoryDropdown)}
        >
          <View style={dynamicStyles.dropdownHeader}>
            <Text style={dynamicStyles.dropdownText}>
              {categories.find(cat => cat.id === selectedCategory)?.name || 'Select Category'}
            </Text>
            <MaterialIcons 
              name={showCategoryDropdown ? "arrow-drop-up" : "arrow-drop-down"} 
              size={20} 
              style={dynamicStyles.dropdownIcon} 
            />
          </View>
          
          {showCategoryDropdown && (
            <View style={dynamicStyles.dropdownList}>
              {categories.map((category) => (
                <TouchableOpacity
                  key={category.id}
                  style={dynamicStyles.dropdownItem}
                  onPress={() => {
                    setSelectedCategory(category.id);
                    setShowCategoryDropdown(false);
                  }}
                >
                  <Text style={dynamicStyles.dropdownItemText}>{category.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </TouchableOpacity>

        <ScrollView>
          {/* Popular Duas */}
          <Text style={dynamicStyles.sectionTitle}>Popular Duas</Text>
          {filteredDuas.length > 0 ? (
            filteredDuas.map((dua) => (
              <View key={dua.id} style={dynamicStyles.duaCard}>
                <View style={dynamicStyles.duaHeader}>
                  <Text style={dynamicStyles.duaTitle}>{dua.title}</Text>
                  <View style={dynamicStyles.duaCategory}>
                    <Text style={dynamicStyles.categoryText}>
                      {categories.find(cat => cat.id === dua.category)?.name || dua.category}
                    </Text>
                  </View>
                </View>
                <Text style={dynamicStyles.duaArabic}>{dua.arabic}</Text>
                {dua.transliteration ? (
                  <Text style={dynamicStyles.duaTransliteration}>{dua.transliteration}</Text>
                ) : null}
                {dua.translation ? (
                  <Text style={dynamicStyles.duaTranslation}>{dua.translation}</Text>
                ) : null}
                <Text style={dynamicStyles.duaReference}>{dua.reference}</Text>
              </View>
            ))
          ) : (
            <View style={dynamicStyles.emptyState}>
              <MaterialIcons 
                name="menu-book" 
                size={40} 
                color={theme === 'dark' ? '#334155' : '#E5E7EB'} 
              />
              <Text style={dynamicStyles.emptyText}>
                {searchQuery ? 'No duas match your search' : 'No duas available in this category'}
              </Text>
            </View>
          )}
        </ScrollView>
      </View>
    </View>
  );
}