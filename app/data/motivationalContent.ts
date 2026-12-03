// Collection of motivational Hadith and Quran verses about charity and good deeds

export interface MotivationalContent {
  id: number;
  type: 'Hadith' | 'Quran';
  arabic: string;
  transliteration: string;
  translation: string;
  reference: string;
}

export const motivationalContent: MotivationalContent[] = [
  {
    id: 1,
    type: 'Hadith',
    arabic: 'مَنْ تَصَدَّقَ بِعَدْلِ تَمْرَةٍ مِنْ كَسْبٍ طَيِّبٍ فَإِنَّ اللَّهَ يَتَقَبَّلُهَا بِيَمِينِهِ ثُمَّ يُرْبِيهَا لِصَاحِبِهَا كَمَا يُرْبِي أَحَدُكُمْ فَلُوَّهُ وَلَوْ كَانَتْ حَبَّةً مِنْ حَبِّ الشَّعِيرِ',
    transliteration: 'Man taṣaddaqa bi ʿadli tamratin min kasbin ṭayyibin fa-inna Allāha yaqballuhā bi yamīnihī thumma yurbiyahā li ṣāḥibihā kamā yurbi aḥadukum faluwwahu wa-law kānat ḥabbatan min ḥabb ash-shaʿīr',
    translation: 'Whoever gives in charity something equal to a date from good earnings - indeed, Allah accepts it with His right hand, then fosters it for its owner like one of you fosters his foal, even if it were a grain seed.',
    reference: 'Sahih al-Bukhari 1442, Sahih Muslim 1083'
  },
  {
    id: 2,
    type: 'Quran',
    arabic: '۞ وَيَسْأَلُونَكَ مَاذَا يُنْفِقُونَ ۖ قُلْ مَا أَنْفَقْتُمْ مِنْ خَيْرٍ فَلِلْوَالِدَيْنِ وَالْأَقْرَبِينَ وَالْيَتَامَىٰ وَالْمَسَاكِينِ وَابْنِ السَّبِيلِ ۗ وَمَا تَفْعَلُوا مِنْ خَيْرٍ فَإِنَّ اللَّهَ بِهِ عَلِيمٌ',
    transliteration: 'Wa yas\'alunaka mādhā yunfiqūn, qul mā anfaqtum min khayrin falilwālidayni wal-aqrabīna wal-yatāmā wal-masākīni wabni as-sabīl, wa mā taf\'alu min khayrin fa-inna Allāha bihi \'alīm',
    translation: 'And they ask you, [O Muhammad], what they should spend. Say, "Whatever you spend of good is [to be] for parents and relatives and orphans and the needy and the traveler. And whatever you do of good - indeed, Allah is fully aware of it."',
    reference: 'Quran 2:215'
  },
  {
    id: 3,
    type: 'Hadith',
    arabic: 'البَخِيلُ الذي إذا سُئِلَ لم يُعْطِ، وإذا حدَّثَ لم يُصغِ، وإذا استُهلَّ لم يُنصِل',
    transliteration: 'Al-bakhīlu alladhī idhā su\'ilá lam yu\'ti, wa idhā ḥaddatha lam yuṣghi, wa idhā stuhilla lam yuṇṣil',
    translation: 'The stingy person is the one who, when asked, does not give; when he speaks, he does not speak kindly; and when he is honored, he does not show hospitality.',
    reference: 'Sunan Ibn Majah 3988'
  },
  {
    id: 4,
    type: 'Quran',
    arabic: '۞ خُذِ الْعَفْوَ وَأْمُرْ بِالْعُرْفِ وَأَعْرِضْ عَنِ الْجَاهِلِينَ (195) وَإِمَّا يَنَزَغَنَّكَ مِنَ الشَّيْطَانِ نَزْغٌ فَاسْتَعِذْ بِاللَّهِ ۚ إِنَّهُ هُوَ السَّمِيعُ الْعَلِيمُ (196)',
    transliteration: 'Khudhi al-\'afwa wa\'mur bil-\'urfi wa\'a\'riḍ \'ani al-jāhilīn, wa-immā yanazaghan-naka mina ash-shayṭāni nazghun fasta\'ith billāhi innahu huwa as-samī\'u al-\'alīm',
    translation: 'Take what is given freely, enjoin what is good, and turn away from the ignorant. If the devil provokes you, seek refuge in Allah. Indeed, He is Hearing and Knowing.',
    reference: 'Quran 7:195-196'
  },
  {
    id: 5,
    type: 'Hadith',
    arabic: 'مَنْ ذَهَبَ يَوْمًا بِطَعَامِ يَتِيمٍ كَانَ لَهُ كَمَا كَانَ لِوَالِدَيْهِ يَوْمَ الْقِيَامَةِ',
    transliteration: 'Man dhahaba yawman biṭa\'āmi yatīmin kāna lahu kamā kāna liwālidayhi yawma al-qiyāmati',
    translation: 'Whoever goes one day without feeding an orphan will be like his parents on the Day of Judgment.',
    reference: 'Musnad Ahmad 14968'
  },
  {
    id: 6,
    type: 'Quran',
    arabic: '۞ لَيْسَ بَرَّاً أَنْ تُوَلُّوا وُجُوهَكُمْ قِبَلَ الْمَشْرِقِ وَالْمَغْرِبِ وَلَٰكِنَّ الْبِرَّ مَنْ آمَنَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ وَالْمَلَائِكَةِ وَالْكِتَابِ وَالنَّبِيِّينَ وَآتَى الْمَالَ عَلَىٰ حُبِّهِ ذَوِي الْقُرْبَىٰ وَالْيَتَامَىٰ وَالْمَسَاكِينَ وَابْنَ السَّبِيلِ وَالسَّائِلِينَ وَفِي الرِّقَابِ وَأَقَامَ الصَّلَاةَ وَآتَى الزَّكَاةَ ۚ وَالْمُوفُونَ بِعَهْدِهِمْ إِذَا عَاهَدُوا ۖ وَالصَّابِرِينَ فِي الْبَأْسَاءِ وَالضَّرَّاءِ وَحِينَ الْبَأْسِ ۗ أُولَٰئِكَ الَّذِينَ صَدَقُوا ۖ وَأُولَٰئِكَ هُمُ الْمُتَّقُونَ',
    transliteration: 'Laysa barra\'an an tuwallū wujūhakum qibala al-mashriqi wal-maghribi wa-lākinna al-birra man āmana billāhi wal-yawmi al-ākhiri wal-malā\'ikati wal-kitābi wan-nabiyyīna wa ātā al-māla \'alā ḥubbihi dhawī al-qurbā wal-yatāmā wal-masākīna wabna as-sabīli was-sā\'ilīna wa fī ar-riqābi wa aqāma aṣ-ṣalāta wa ātā az-zakāta, wal-mūfūna bi\'ahdihim idhā \'āhadū, wa aṣ-ṣābirīna fī al-ba\'sā\'i waḍ-ḍarā\'i wa ḥīna al-ba\'s, ulā\'ika alladhīna ṣadaqū, wa ulā\'ika humu al-muttaqūn',
    translation: 'Righteousness is not that you turn your faces toward the east or the west, but [true] righteousness is [in] one who believes in Allah, the Last Day, the angels, the Book, and the prophets and gives wealth, in spite of love for it, to relatives, orphans, the needy, the traveler, those who ask [for help], and for freeing slaves; [and who] establishes prayer and gives zakah. And those who fulfill their promise when they promise and those who are patient in poverty and hardship and during battle - those are the ones who have been true, and it is those who are the righteous.',
    reference: 'Quran 2:177'
  },
  {
    id: 7,
    type: 'Hadith',
    arabic: 'مَنْ نَظَرَ إِلَى مَسْأَلَةِ مُسْلِمٍ فَكَشَفَهَا عَنْهُ كَشَفَ اللَّهُ عَنْهُ فِي الدُّنْيَا وَالآخِرَةِ',
    transliteration: 'Man naẓara ilā mas\'alati muslimin fa-kashafta \'anhā kashafa Allāhu \'anhu fī ad-dunyā wal-ākhirati',
    translation: 'Whoever looks at the need of a Muslim and removes it, Allah will remove his needs in this world and the hereafter.',
    reference: 'Sunan Ibn Majah 3973'
  },
  {
    id: 8,
    type: 'Quran',
    arabic: '۞ وَكُلُوا مِمَّا رَزَقَكُمُ اللَّهُ حَلَالًا طَيِّبًا ۚ وَاشْكُرُوا نِعْمَتَ اللَّهِ إِنْ كُنْتُمْ إِيَّاهُ تَعْبُدُونَ (172) إِنَّمَا حَرَّمَ عَلَيْكُمُ الْمَيْتَةَ وَالدَّمَ وَلَحْمَ الْخِنْزِيرِ وَمَا أُهِلَّ بِهِ لِغَيْرِ اللَّهِ ۖ فَمَنِ اضْطُرَّ غَيْرَ بَاغٍ وَلَا عَادٍ فَإِنَّ اللَّهَ غَفُورٌ رَحِيمٌ',
    transliteration: 'Wa kulū mimmā razaqakumu Allāhu ḥalālan ṭayyiban wa-ashkurū ni\'mata Allāha in kuntum iyyāhu ta\'budūn, innamā ḥarrama \'alaykumu al-maytata wa-d-dama wa-laḥma al-khinzīri wa-mā uhilla bihi li-ghayri Allāh, famani iḍṭurra ghayra bāghin wa-lā \'ādin fa-inna Allāha ghafūrun raḥīm',
    translation: 'Eat from what Allah has provided for you [which is] lawful and good. And be grateful for the favor of Allah, if it is [indeed] Him that you worship. He has only forbidden to you dead animals, blood, the flesh of swine, and that which has been dedicated to other than Allah. But whoever is forced [by necessity], neither desiring [it] nor transgressing [its limit], then indeed, your Lord is Forgiving and Merciful.',
    reference: 'Quran 2:172-173'
  },
  {
    id: 9,
    type: 'Hadith',
    arabic: 'خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ ۖ وَأَنَا خَيْرُكُمْ لِأَهْلِي',
    transliteration: 'Khayrukum khayrukum li\'ahlihi wa ana khayrukum li\'ahli',
    translation: 'The best among you are those who are the best to their families, and I am the best among you to my family.',
    reference: 'Jami` at-Tirmidhi 3895'
  },
  {
    id: 10,
    type: 'Quran',
    arabic: '۞ يَا أَيُّهَا الَّذِينَ آمَنُوا أَنْفِقُوا مِنْ طَيِّبَاتِ مَا كَسَبْتُمْ وَمِمَّا أَخْرَجْنَا لَكُمْ مِنَ الْأَرْضِ ۖ وَلَا تَيَمَّمُوا الْخَبِيثَ مِنْهُ تُنْفِقُونَ وَلَسْتُمْ بِآخِذِيهِ إِلَّا أَنْ تُغْمِضُوا فِيهِ ۚ وَاشْعُرُوا بِاللَّهِ إِنَّ اللَّهَ غَنِيٌّ حَمِيدٌ (267) الشَّيْطَانُ يَعِدُكُمُ الْفَقْرَ وَيَأْمُرُكُمْ بِالْفَحْشَاءِ ۖ وَاللَّهُ يَعِدُكُمْ مَغْفِرَةً مِنْهُ وَفَضْلًا ۗ وَاللَّهُ وَاسِعٌ عَلِيمٌ (268)',
    transliteration: 'Yā ayyuhā alladhīna āmanū anfiqū min ṭayyibāti mā kasabtum wa mimma akhrajnā lakum mina al-arḍi wa-lā tayammamū al-khabītha minhu tunfiqūna wa lastum bi\'ākhidhīhi illā an tugmiḍū fīhi, wash\'urū billāhi innallāha ghaniyyun ḥamīd, ash-shayṭānu ya\'idukumu al-faqra wa ya\'murukum bil-faḥshā\'i wallāhu ya\'idukum maghfiratan minhu wa faḍlan, wallāhu wāsi\'un \'alīm',
    translation: 'O you who have believed, spend from the good things which you have earned and from that which We have produced for you from the earth. And do not aim toward the defective therefrom, spending [from that] while you would not take it [yourself] except with closed eyes. And know that Allah is Free of need and Praiseworthy. Satan threatens you with poverty and orders you to immorality, while Allah promises you forgiveness from Him and bounty. And Allah is all-Encompassing and Knowing.',
    reference: 'Quran 2:267-268'
  },
  {
    id: 11,
    type: 'Hadith',
    arabic: 'مَنْ سَقَى مُسْلِمًا سَقَاهُ اللَّهُ مِنْ شَرَابِ الْحَوْضِ',
    transliteration: 'Man saqā musliman saqāhu Allāhu min sharābi al-ḥawḍi',
    translation: 'Whoever gives water to a Muslim to drink, Allah will give him to drink from the fountain [in Paradise].',
    reference: 'Sunan Ibn Majah 3333'
  },
  {
    id: 12,
    type: 'Quran',
    arabic: '۞ وَالَّذِينَ فِي أَمْوَالِهِمْ حَقٌّ مَعْلُومٌ (27) لِلسَّائِلِ وَالْمَحْرُومِ (28)',
    transliteration: 'Walladhīna fī amwālihim ḥaqqun ma\'lūm, lil-sā\'ili wal-maḥrūm',
    translation: 'And those within whose wealth is a recognized right, for the petitioner and the deprived.',
    reference: 'Quran 70:27-28'
  },
  {
    id: 13,
    type: 'Hadith',
    arabic: 'مَنْ جَاءَ بِحَسَنَةٍ فَلَهُ عَشْرُ أَمْثَالِهَا وَمَنْ جَاءَ بِسَيِّئَةٍ فَلَا يُجْزَى إِلَّا مِثْلَهَا وَهُمْ لَا يُظْلَمُونَ',
    transliteration: 'Man jā\'a bi-ḥasanatin falahu \'ashru amthālihā wa man jā\'a bisayyi\'atin falā yujzā illā mithlahā wa hum lā yuẓlamūn',
    translation: 'Whoever brings a good deed will receive ten times the like thereof, and whoever brings an evil deed will be recompensed only with the like thereof, and they will not be wronged.',
    reference: 'Quran 6:160'
  },
  {
    id: 14,
    type: 'Quran',
    arabic: '۞ وَيَسْأَلُونَكَ مَاذَا يُنْفِقُونَ ۖ قُلْ مَا أَنْفَقْتُمْ مِنْ خَيْرٍ فَلِلْوَالِدَيْنِ وَالْأَقْرَبِينَ وَالْيَتَامَىٰ وَالْمَسَاكِينِ وَابْنِ السَّبِيلِ ۗ وَمَا تَفْعَلُوا مِنْ خَيْرٍ فَإِنَّ اللَّهَ بِهِ عَلِيمٌ',
    transliteration: 'Wa yas\'alunaka mādhā yunfiqūn, qul mā anfaqtum min khayrin falilwālidayni wal-aqrabīna wal-yatāmā wal-masākīni wabni as-sabīl, wa mā taf\'alu min khayrin fa-inna Allāha bihi \'alīm',
    translation: 'And they ask you, [O Muhammad], what they should spend. Say, "Whatever you spend of good is [to be] for parents and relatives and orphans and the needy and the traveler. And whatever you do of good - indeed, Allah is fully aware of it."',
    reference: 'Quran 2:215'
  },
  {
    id: 15,
    type: 'Hadith',
    arabic: 'مَنْ أَطْعَمَهُ اللَّهُ الطَّعَامَ فَلْيُطْعِمْهُ النَّاسَ',
    transliteration: 'Man aṭ\'amahu Allāhu aṭ-ṭa\'āma fa lyuṭ\'im-hu an-nāsa',
    translation: 'Whoever is fed by Allah with food, let him feed the people.',
    reference: 'Sunan Ibn Majah 3320'
  },
  {
    id: 16,
    type: 'Quran',
    arabic: '۞ وَكُلُوا وَاشْرَبُوا وَلَا تُسْرِفُوا ۚ إِنَّهُ لَا يُحِبُّ الْمُسْرِفِينَ (31)',
    transliteration: 'Wa kulū washrabū wa-lā tusrifū, innahu lā yuḥibbu al-musrifīn',
    translation: 'And eat and drink, but be not excessive. Indeed, He does not like those who commit excess.',
    reference: 'Quran 7:31'
  },
  {
    id: 17,
    type: 'Hadith',
    arabic: 'مَنْ أَطْعَمَهُ اللَّهُ الطَّعَامَ فَلْيُطْعِمْهُ النَّاسَ',
    transliteration: 'Man aṭ\'amahu Allāhu aṭ-ṭa\'āma fa lyuṭ\'im-hu an-nāsa',
    translation: 'Whoever is fed by Allah with food, let him feed the people.',
    reference: 'Sunan Ibn Majah 3320'
  },
  {
    id: 18,
    type: 'Quran',
    arabic: '۞ وَكُلُوا وَاشْرَبُوا وَلَا تُسْرِفُوا ۚ إِنَّهُ لَا يُحِبُّ الْمُسْرِفِينَ (31)',
    transliteration: 'Wa kulū washrabū wa-lā tusrifū, innahu lā yuḥibbu al-musrifīn',
    translation: 'And eat and drink, but be not excessive. Indeed, He does not like those who commit excess.',
    reference: 'Quran 7:31'
  },
  {
    id: 19,
    type: 'Hadith',
    arabic: 'مَنْ سَقَى مُسْلِمًا سَقَاهُ اللَّهُ مِنْ شَرَابِ الْحَوْضِ',
    transliteration: 'Man saqā musliman saqāhu Allāhu min sharābi al-ḥawḍi',
    translation: 'Whoever gives water to a Muslim to drink, Allah will give him to drink from the fountain [in Paradise].',
    reference: 'Sunan Ibn Majah 3333'
  },
  {
    id: 20,
    type: 'Quran',
    arabic: '۞ وَالَّذِينَ فِي أَمْوَالِهِمْ حَقٌّ مَعْلُومٌ (27) لِلسَّائِلِ وَالْمَحْرُومِ (28)',
    transliteration: 'Walladhīna fī amwālihim ḥaqqun ma\'lūm, lil-sā\'ili wal-maḥrūm',
    translation: 'And those within whose wealth is a recognized right, for the petitioner and the deprived.',
    reference: 'Quran 70:27-28'
  }
];
