// Local Quran Database — No internet required
// Each ayat has: arabic, urdu, english, reference, tags (for matching), reflection

const QURAN_DB = [

  // ══════════════════════════════════════
  //  ANXIETY / FEAR / WORRY
  // ══════════════════════════════════════
  {
    id: 1,
    arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
    urdu: "آگاہ رہو! اللہ کے ذکر سے دلوں کو اطمینان ملتا ہے",
    english: "Verily, in the remembrance of Allah do hearts find rest.",
    reference: "Ar-Ra'd 13:28",
    tags: ["anxiety", "fear", "worry", "stress", "heart", "peace", "restless", "uneasy", "nervous", "panic", "پریشان", "خوف", "ڈر", "پریشانی"],
    reflection: "When your heart is restless, turn to Allah — His remembrance is the cure."
  },
  {
    id: 2,
    arabic: "لَا تَخَافُوا وَلَا تَحْزَنُوا وَأَبْشِرُوا بِالْجَنَّةِ الَّتِي كُنتُمْ تُوعَدُونَ",
    urdu: "نہ ڈرو اور نہ غم کرو، اور خوش ہو جاؤ اس جنت کی بشارت سے جس کا تم سے وعدہ کیا جاتا تھا",
    english: "Do not fear and do not grieve, but receive good tidings of Paradise which you were promised.",
    reference: "Fussilat 41:30",
    tags: ["anxiety", "fear", "grief", "scared", "afraid", "worried", "hopeless", "sad", "خوف", "ڈر", "غم"],
    reflection: "Allah tells the believers: do not fear — Paradise awaits those who hold firm."
  },
  {
    id: 3,
    arabic: "لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا",
    urdu: "غم نہ کر، بے شک اللہ ہمارے ساتھ ہے",
    english: "Do not grieve; indeed Allah is with us.",
    reference: "At-Tawbah 9:40",
    tags: ["anxiety", "fear", "lonely", "sad", "grief", "alone", "scared", "worried", "stressed", "غم", "تنہا", "اکیلا"],
    reflection: "In your darkest moment, remember — Allah is right there with you."
  },
  {
    id: 4,
    arabic: "وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ",
    urdu: "اور نہ کمزور پڑو اور نہ غمگین ہو، تم ہی غالب رہو گے اگر تم مومن ہو",
    english: "Do not weaken and do not grieve, and you will be superior if you are true believers.",
    reference: "Aal-Imran 3:139",
    tags: ["anxiety", "weak", "fear", "stress", "hopeless", "defeated", "broken", "worry", "کمزور", "پریشان"],
    reflection: "You are not defeated — your faith makes you stronger than you know."
  },
  {
    id: 5,
    arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
    urdu: "اللہ ہمارے لیے کافی ہے اور وہ بہترین کارساز ہے",
    english: "Allah is sufficient for us, and He is the best Disposer of affairs.",
    reference: "Aal-Imran 3:173",
    tags: ["anxiety", "fear", "stress", "overwhelmed", "worry", "trust", "alone", "helpless", "کافی", "توکل"],
    reflection: "When everything feels too much, say this — and place your trust fully in Allah."
  },

  // ══════════════════════════════════════
  //  GRIEF / LOSS / SADNESS
  // ══════════════════════════════════════
  {
    id: 6,
    arabic: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ",
    urdu: "بے شک ہم اللہ کے لیے ہیں اور بے شک ہم اسی کی طرف لوٹنے والے ہیں",
    english: "Indeed, we belong to Allah, and indeed to Him we will return.",
    reference: "Al-Baqarah 2:156",
    tags: ["grief", "loss", "death", "died", "passed away", "lost", "sad", "mourning", "bereaved", "غم", "موت", "فوت", "جدائی"],
    reflection: "Every soul returns to Allah — this truth brings the heart peace amidst loss."
  },
  {
    id: 7,
    arabic: "وَبَشِّرِ الصَّابِرِينَ الَّذِينَ إِذَا أَصَابَتْهُم مُّصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ",
    urdu: "اور صبر کرنے والوں کو خوشخبری دے دو جو مصیبت آنے پر کہتے ہیں: ہم اللہ ہی کے لیے ہیں اور اسی کی طرف لوٹیں گے",
    english: "And give good tidings to the patient — those who, when struck by adversity, say: Indeed we belong to Allah and to Him we shall return.",
    reference: "Al-Baqarah 2:155-156",
    tags: ["grief", "loss", "sadness", "patience", "death", "died", "calamity", "hardship", "مصیبت", "صبر", "غم"],
    reflection: "Patience in loss earns you glad tidings from Allah Himself."
  },
  {
    id: 8,
    arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا إِنَّ مَعَ الْعُسْرِ يُسْرًا",
    urdu: "بے شک تکلیف کے ساتھ آسانی ہے، یقیناً تکلیف کے ساتھ آسانی ہے",
    english: "For indeed, with hardship will be ease. Indeed, with hardship will be ease.",
    reference: "Ash-Sharh 94:5-6",
    tags: ["grief", "hardship", "difficulty", "sad", "pain", "suffering", "loss", "stress", "hopeless", "struggle", "دکھ", "مشکل", "تکلیف"],
    reflection: "Allah repeated this twice — your ease is already on its way."
  },
  {
    id: 9,
    arabic: "وَلَنَبْلُوَنَّكُم بِشَيْءٍ مِّنَ الْخَوْفِ وَالْجُوعِ وَنَقْصٍ مِّنَ الْأَمْوَالِ وَالْأَنفُسِ وَالثَّمَرَاتِ",
    urdu: "اور ہم ضرور تمہیں آزمائیں گے کچھ خوف اور بھوک سے اور مال و جان و پھل کے نقصان سے",
    english: "We will surely test you with something of fear and hunger and loss of wealth and lives and fruits.",
    reference: "Al-Baqarah 2:155",
    tags: ["loss", "grief", "test", "hardship", "difficulty", "calamity", "آزمائش", "نقصان", "مصیبت"],
    reflection: "Loss is a test from Allah — and He only tests those He loves."
  },

  // ══════════════════════════════════════
  //  HOPELESSNESS / DESPAIR
  // ══════════════════════════════════════
  {
    id: 10,
    arabic: "لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا",
    urdu: "اللہ کی رحمت سے مایوس نہ ہو، بے شک اللہ سارے گناہ معاف کر دیتا ہے",
    english: "Do not despair of the mercy of Allah. Indeed, Allah forgives all sins.",
    reference: "Az-Zumar 39:53",
    tags: ["hopeless", "despair", "hopelessness", "lost", "no hope", "giving up", "sin", "guilt", "مایوس", "ناامید", "گناہ", "امید"],
    reflection: "No matter how far you feel — Allah's mercy is always wider than your sins."
  },
  {
    id: 11,
    arabic: "وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ إِنَّهُ لَا يَيْأَسُ مِن رَّوْحِ اللَّهِ إِلَّا الْقَوْمُ الْكَافِرُونَ",
    urdu: "اور اللہ کی رحمت سے مایوس نہ ہو، کیونکہ اللہ کی رحمت سے صرف کافر لوگ مایوس ہوتے ہیں",
    english: "Do not despair of the mercy of Allah. Indeed, no one despairs of Allah's mercy except the disbelieving people.",
    reference: "Yusuf 12:87",
    tags: ["hopeless", "despair", "no hope", "giving up", "lost", "مایوس", "ناامید"],
    reflection: "Despair is not for the believer — your hope in Allah is itself a form of worship."
  },
  {
    id: 12,
    arabic: "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
    urdu: "بے شک اللہ صبر کرنے والوں کے ساتھ ہے",
    english: "Indeed, Allah is with the patient.",
    reference: "Al-Baqarah 2:153",
    tags: ["hopeless", "despair", "patience", "hardship", "difficult", "struggle", "grief", "sad", "صبر", "مشکل"],
    reflection: "When you choose patience, Allah chooses to be with you."
  },
  {
    id: 13,
    arabic: "وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ",
    urdu: "اور جو اللہ سے ڈرتا ہے اللہ اس کے لیے راستہ نکال دیتا ہے اور اسے وہاں سے رزق دیتا ہے جہاں سے اسے گمان بھی نہ ہو",
    english: "Whoever fears Allah, He will make a way out for him, and provide for him from where he does not expect.",
    reference: "At-Talaq 65:2-3",
    tags: ["hopeless", "stuck", "no way out", "financial", "money", "provision", "desperate", "مایوس", "مالی", "رزق"],
    reflection: "There is always a way out — Allah will open a door you cannot yet see."
  },

  // ══════════════════════════════════════
  //  FINANCIAL STRESS / POVERTY
  // ══════════════════════════════════════
  {
    id: 14,
    arabic: "وَإِن تَعُدُّوا نِعْمَةَ اللَّهِ لَا تُحْصُوهَا",
    urdu: "اور اگر تم اللہ کی نعمتوں کو گنو تو انہیں شمار نہ کر سکو گے",
    english: "And if you tried to count the favors of Allah, you could not enumerate them.",
    reference: "Ibrahim 14:34",
    tags: ["financial", "money", "poor", "poverty", "lack", "gratitude", "مالی", "غریب", "تنگی", "شکر"],
    reflection: "Even in hardship, you are surrounded by blessings that go uncounted."
  },
  {
    id: 15,
    arabic: "وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ",
    urdu: "اور یقیناً تمہارا رب تمہیں عطا کرے گا پس تم راضی ہو جاؤ گے",
    english: "And your Lord is going to give you, and you will be satisfied.",
    reference: "Ad-Duha 93:5",
    tags: ["financial", "poor", "money", "provision", "hope", "future", "مالی", "رزق", "امید"],
    reflection: "Allah's promise to you: He will give — and your heart will be content."
  },
  {
    id: 16,
    arabic: "وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ",
    urdu: "اور تمہارے رب نے کہا مجھ سے دعا کرو میں قبول کروں گا",
    english: "And your Lord said: Call upon Me; I will respond to you.",
    reference: "Ghafir 40:60",
    tags: ["financial", "dua", "prayer", "ask", "hope", "help", "دعا", "مدد", "مالی"],
    reflection: "Allah is waiting for you to ask — so pour your heart out to Him."
  },
  {
    id: 17,
    arabic: "وَمَا مِن دَابَّةٍ فِي الْأَرْضِ إِلَّا عَلَى اللَّهِ رِزْقُهَا",
    urdu: "اور زمین میں کوئی چلنے والا نہیں مگر اس کا رزق اللہ کے ذمے ہے",
    english: "There is no creature on earth but that upon Allah is its provision.",
    reference: "Hud 11:6",
    tags: ["financial", "provision", "money", "poor", "food", "rizq", "رزق", "مالی", "غریب"],
    reflection: "Your provision is Allah's responsibility — He has never forgotten a single creature."
  },

  // ══════════════════════════════════════
  //  LONELINESS
  // ══════════════════════════════════════
  {
    id: 18,
    arabic: "وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ",
    urdu: "اور ہم اس کی شہ رگ سے بھی زیادہ قریب ہیں",
    english: "And We are closer to him than his jugular vein.",
    reference: "Qaf 50:16",
    tags: ["lonely", "alone", "loneliness", "isolated", "abandoned", "disconnected", "تنہا", "اکیلا"],
    reflection: "You are never truly alone — Allah is closer to you than your own heartbeat."
  },
  {
    id: 19,
    arabic: "فَإِنِّي قَرِيبٌ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ",
    urdu: "میں قریب ہوں، پکارنے والے کی پکار کا جواب دیتا ہوں جب وہ مجھے پکارے",
    english: "I am near. I respond to the invocation of the supplicant when he calls upon Me.",
    reference: "Al-Baqarah 2:186",
    tags: ["lonely", "alone", "dua", "prayer", "isolated", "abandoned", "تنہا", "دعا", "قریب"],
    reflection: "Even at 3am when the world sleeps — Allah is awake and listening."
  },
  {
    id: 20,
    arabic: "وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ",
    urdu: "اور وہ تمہارے ساتھ ہے جہاں بھی تم ہو",
    english: "And He is with you wherever you are.",
    reference: "Al-Hadid 57:4",
    tags: ["lonely", "alone", "abandoned", "lost", "isolated", "تنہا", "اکیلا", "ساتھ"],
    reflection: "Wherever life has taken you, Allah has been with you the entire journey."
  },

  // ══════════════════════════════════════
  //  ANGER
  // ══════════════════════════════════════
  {
    id: 21,
    arabic: "وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ وَاللَّهُ يُحِبُّ الْمُحْسِنِينَ",
    urdu: "اور غصے کو پینے والے اور لوگوں سے معاف کرنے والے اور اللہ نیکی کرنے والوں سے محبت کرتا ہے",
    english: "Those who restrain anger and pardon people — Allah loves the doers of good.",
    reference: "Aal-Imran 3:134",
    tags: ["angry", "anger", "rage", "furious", "mad", "غصہ", "ناراض", "غضب"],
    reflection: "Swallowing your anger is not weakness — it is one of the qualities Allah loves most."
  },
  {
    id: 22,
    arabic: "وَإِن تَعْفُوا وَتَصْفَحُوا وَتَغْفِرُوا فَإِنَّ اللَّهَ غَفُورٌ رَّحِيمٌ",
    urdu: "اور اگر تم معاف کرو اور درگزر کرو اور بخش دو تو بے شک اللہ بخشنے والا مہربان ہے",
    english: "If you pardon and overlook and forgive — then indeed, Allah is Forgiving and Merciful.",
    reference: "At-Taghabun 64:14",
    tags: ["angry", "anger", "forgive", "hurt", "betrayed", "غصہ", "معاف", "دل"],
    reflection: "Forgiving others is not for them — it frees your own heart."
  },
  {
    id: 23,
    arabic: "خُذِ الْعَفْوَ وَأْمُرْ بِالْعُرْفِ وَأَعْرِضْ عَنِ الْجَاهِلِينَ",
    urdu: "معافی اختیار کر، بھلائی کا حکم دے اور جاہلوں سے منہ پھیر لے",
    english: "Take the easy way, enjoin what is right, and turn away from the ignorant.",
    reference: "Al-A'raf 7:199",
    tags: ["angry", "anger", "argument", "conflict", "people", "hurt", "غصہ", "لوگ", "جھگڑا"],
    reflection: "The wisest response to ignorance is to simply turn away with peace."
  },

  // ══════════════════════════════════════
  //  ILLNESS / PAIN / SUFFERING
  // ══════════════════════════════════════
  {
    id: 24,
    arabic: "وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ",
    urdu: "اور جب میں بیمار ہو جاؤں تو وہی مجھے شفا دیتا ہے",
    english: "And when I am ill, it is He who cures me.",
    reference: "Ash-Shu'ara 26:80",
    tags: ["ill", "sick", "illness", "pain", "disease", "suffering", "health", "shifa", "بیمار", "شفاء", "درد", "تکلیف"],
    reflection: "Ibrahim (AS) taught us: the cure always comes from Allah alone."
  },
  {
    id: 25,
    arabic: "مَا أَصَابَ مِن مُّصِيبَةٍ إِلَّا بِإِذْنِ اللَّهِ وَمَن يُؤْمِن بِاللَّهِ يَهْدِ قَلْبَهُ",
    urdu: "کوئی مصیبت نہیں آتی مگر اللہ کے اذن سے اور جو اللہ پر ایمان لائے اللہ اس کے دل کو ہدایت دیتا ہے",
    english: "No disaster strikes except by permission of Allah. And whoever believes in Allah, He will guide his heart.",
    reference: "At-Taghabun 64:11",
    tags: ["ill", "sick", "pain", "suffering", "disease", "calamity", "test", "بیمار", "درد", "مصیبت"],
    reflection: "Your illness is not random — and through it, Allah is guiding your heart closer to Him."
  },
  {
    id: 26,
    arabic: "وَلَنَبْلُوَنَّكُم بِشَيْءٍ مِّنَ الْخَوْفِ وَالْجُوعِ وَنَقْصٍ مِّنَ الْأَمْوَالِ وَالْأَنفُسِ",
    urdu: "ہم تمہیں ضرور آزمائیں گے خوف اور بھوک سے اور مال و جان کے نقصان سے",
    english: "We will surely test you with fear and hunger and loss of wealth and lives.",
    reference: "Al-Baqarah 2:155",
    tags: ["ill", "sick", "test", "suffering", "hardship", "loss", "بیمار", "آزمائش", "تکلیف"],
    reflection: "Physical suffering is among Allah's greatest tests — and it comes with His greatest rewards."
  },

  // ══════════════════════════════════════
  //  SEEKING GUIDANCE / LOST / DECISION
  // ══════════════════════════════════════
  {
    id: 27,
    arabic: "إِنَّ اللَّهَ يَهْدِي مَن يَشَاءُ إِلَىٰ صِرَاطٍ مُّسْتَقِيمٍ",
    urdu: "بے شک اللہ جسے چاہتا ہے سیدھے راستے کی طرف ہدایت دیتا ہے",
    english: "Indeed, Allah guides whom He wills to a straight path.",
    reference: "Al-Baqarah 2:213",
    tags: ["guidance", "lost", "confused", "decision", "direction", "path", "ہدایت", "گمراہ", "راستہ"],
    reflection: "Ask Allah sincerely, and He will illuminate the path ahead of you."
  },
  {
    id: 28,
    arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
    urdu: "ہمیں سیدھا راستہ دکھا",
    english: "Guide us to the straight path.",
    reference: "Al-Fatihah 1:6",
    tags: ["guidance", "lost", "confused", "decision", "direction", "ہدایت", "راستہ", "گمراہ"],
    reflection: "This is the most powerful dua for guidance — Allah placed it in every prayer."
  },
  {
    id: 29,
    arabic: "وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ إِنَّ اللَّهَ بَالِغُ أَمْرِهِ",
    urdu: "اور جو اللہ پر بھروسہ کرے تو وہ اس کے لیے کافی ہے، بے شک اللہ اپنا کام پورا کرنے والا ہے",
    english: "And whoever relies upon Allah, then He is sufficient for him. Indeed, Allah will accomplish His purpose.",
    reference: "At-Talaq 65:3",
    tags: ["guidance", "decision", "trust", "confused", "lost", "tawakkul", "توکل", "فیصلہ", "ہدایت"],
    reflection: "Make your decision with istikharah, then trust Allah — His plan always prevails."
  },
  {
    id: 30,
    arabic: "وَاللَّهُ يَعْلَمُ وَأَنتُمْ لَا تَعْلَمُونَ",
    urdu: "اللہ جانتا ہے اور تم نہیں جانتے",
    english: "Allah knows and you do not know.",
    reference: "Al-Baqarah 2:232",
    tags: ["guidance", "confused", "decision", "lost", "unsure", "فیصلہ", "ہدایت", "علم"],
    reflection: "When you cannot see the way forward, trust the One who sees everything."
  },

  // ══════════════════════════════════════
  //  PATIENCE / GENERAL HARDSHIP
  // ══════════════════════════════════════
  {
    id: 31,
    arabic: "وَاصْبِرُوا إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
    urdu: "اور صبر کرو، بے شک اللہ صبر کرنے والوں کے ساتھ ہے",
    english: "And be patient; indeed, Allah is with the patient.",
    reference: "Al-Anfal 8:46",
    tags: ["patience", "hardship", "difficult", "struggle", "test", "صبر", "مشکل", "آزمائش"],
    reflection: "Patience is not just enduring — it is knowing Allah walks with you through it."
  },
  {
    id: 32,
    arabic: "إِنَّمَا يُوَفَّى الصَّابِرُونَ أَجْرَهُم بِغَيْرِ حِسَابٍ",
    urdu: "بے شک صبر کرنے والوں کو ان کا اجر بے حساب دیا جائے گا",
    english: "Indeed, the patient will be given their reward without account.",
    reference: "Az-Zumar 39:10",
    tags: ["patience", "hardship", "reward", "struggle", "test", "صبر", "اجر", "ثواب"],
    reflection: "Allah does not put a limit on the reward for those who endure with patience."
  },
  {
    id: 33,
    arabic: "أَمْ حَسِبْتُمْ أَن تَدْخُلُوا الْجَنَّةَ وَلَمَّا يَأْتِكُم مَّثَلُ الَّذِينَ خَلَوْا مِن قَبْلِكُم",
    urdu: "کیا تم نے گمان کیا کہ تم جنت میں داخل ہو جاؤ گے اور ابھی تم پر ان لوگوں جیسی حالت نہیں آئی جو تم سے پہلے گزرے",
    english: "Or do you think you will enter Paradise while such hardship has not yet come to you as came to those who passed before you?",
    reference: "Al-Baqarah 2:214",
    tags: ["hardship", "difficulty", "patience", "test", "struggle", "مشکل", "آزمائش", "صبر"],
    reflection: "Every believer before you was tested — you are in noble company."
  },

  // ══════════════════════════════════════
  //  SINS / GUILT / REPENTANCE
  // ══════════════════════════════════════
  {
    id: 34,
    arabic: "إِنَّ اللَّهَ يُحِبُّ التَّوَّابِينَ وَيُحِبُّ الْمُتَطَهِّرِينَ",
    urdu: "بے شک اللہ توبہ کرنے والوں سے محبت کرتا ہے اور پاک رہنے والوں سے محبت کرتا ہے",
    english: "Indeed, Allah loves those who are constantly repentant and loves those who purify themselves.",
    reference: "Al-Baqarah 2:222",
    tags: ["sin", "guilt", "repent", "forgiveness", "shame", "regret", "گناہ", "توبہ", "شرم", "معافی"],
    reflection: "The act of turning back to Allah is itself something He loves about you."
  },
  {
    id: 35,
    arabic: "وَهُوَ الَّذِي يَقْبَلُ التَّوْبَةَ عَنْ عِبَادِهِ وَيَعْفُو عَنِ السَّيِّئَاتِ",
    urdu: "وہی ہے جو اپنے بندوں کی توبہ قبول کرتا ہے اور برائیوں کو معاف کرتا ہے",
    english: "He is the one who accepts repentance from His servants and pardons misdeeds.",
    reference: "Ash-Shura 42:25",
    tags: ["sin", "guilt", "repentance", "forgiveness", "shame", "گناہ", "توبہ", "معافی"],
    reflection: "No matter what you have done — Allah's door of repentance is always open."
  },

  // ══════════════════════════════════════
  //  TRUST IN ALLAH / TAWAKKUL
  // ══════════════════════════════════════
  {
    id: 36,
    arabic: "وَعَلَى اللَّهِ فَتَوَكَّلُوا إِن كُنتُم مُّؤْمِنِينَ",
    urdu: "اور اللہ پر بھروسہ رکھو اگر تم مومن ہو",
    english: "And upon Allah rely, if you should be believers.",
    reference: "Al-Ma'idah 5:23",
    tags: ["trust", "tawakkul", "faith", "reliance", "توکل", "بھروسہ", "ایمان"],
    reflection: "True faith means releasing your grip and placing your hand in Allah's."
  },
  {
    id: 37,
    arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ",
    urdu: "اللہ، اس کے سوا کوئی معبود نہیں، زندہ ہے، قائم رکھنے والا ہے، اسے نہ اونگھ آتی ہے نہ نیند",
    english: "Allah — there is no deity except Him, the Ever-Living, the Self-Sustaining. Neither drowsiness overtakes Him nor sleep.",
    reference: "Al-Baqarah 2:255",
    tags: ["trust", "tawakkul", "peace", "faith", "protection", "powerful", "اللہ", "توکل", "حفاظت"],
    reflection: "While you sleep, Allah never sleeps — He is always watching over you."
  },

  // ══════════════════════════════════════
  //  MARTYRDOM (ONLY for explicit requests)
  // ══════════════════════════════════════
  {
    id: 38,
    arabic: "وَلَا تَقُولُوا لِمَن يُقْتَلُ فِي سَبِيلِ اللَّهِ أَمْوَاتٌ بَلْ أَحْيَاءٌ وَلَٰكِن لَّا تَشْعُرُونَ",
    urdu: "اور جو اللہ کی راہ میں قتل ہوں انہیں مردہ نہ کہو، بلکہ وہ زندہ ہیں لیکن تمہیں احساس نہیں",
    english: "Do not say about those killed in the way of Allah that they are dead. Rather they are alive, but you perceive it not.",
    reference: "Al-Baqarah 2:154",
    tags: ["martyr", "martyrdom", "shaheed", "killed", "jihad", "شہید", "شہادت", "اللہ کی راہ"],
    reflection: "The shaheed is not gone — they live in a form we cannot yet perceive."
  },

];

// ══════════════════════════════════════════════════════════════
// SMART MATCHING ENGINE
// ══════════════════════════════════════════════════════════════

export function findAyat(userInput, count = 3) {
  const input = userInput.toLowerCase();
  const words = input.split(/\s+/);

  // Score each ayat by how many of its tags appear in the input
  const scored = QURAN_DB.map(ayat => {
    let score = 0;
    for (const tag of ayat.tags) {
      if (input.includes(tag.toLowerCase())) {
        score += tag.length > 3 ? 2 : 1; // longer tag match = more specific
      }
    }
    // Boost: if ayat tag is a whole word in input
    for (const word of words) {
      for (const tag of ayat.tags) {
        if (word === tag.toLowerCase() && word.length > 2) score += 2;
      }
    }
    return { ayat, score };
  });

  // Sort by score descending, filter out zero-score unless fallback needed
  scored.sort((a, b) => b.score - a.score);

  const relevant = scored.filter(s => s.score > 0);

  if (relevant.length === 0) {
    // Fallback: return general comfort ayat
    return [QURAN_DB[0], QURAN_DB[2], QURAN_DB[11]];
  }

  // Return top N, avoid duplicates
  const seen = new Set();
  const result = [];
  for (const { ayat } of relevant) {
    if (!seen.has(ayat.id) && result.length < count) {
      seen.add(ayat.id);
      result.push(ayat);
    }
  }

  // If we got fewer than requested, pad with general ayat
  const fallbacks = [QURAN_DB[0], QURAN_DB[2], QURAN_DB[8], QURAN_DB[11]];
  for (const f of fallbacks) {
    if (result.length >= count) break;
    if (!seen.has(f.id)) {
      seen.add(f.id);
      result.push(f);
    }
  }

  return result.slice(0, count);
}

export function generateResponse(userInput, lang) {
  const ayat = findAyat(userInput, 3);

  // Simple keyword-based acknowledgment
  const input = userInput.toLowerCase();
  let ack_en = "May Allah bring peace and ease to your heart.";
  let ack_ur = "اللہ آپ کے دل کو سکون اور آسانی عطا فرمائے۔";

  if (input.match(/anxi|fear|afraid|scared|panic|worried|worry|stress/)) {
    ack_en = "Your fear is real, and Allah sees every bit of it.";
    ack_ur = "آپ کا خوف حقیقی ہے، اللہ اسے دیکھ رہا ہے۔";
  } else if (input.match(/grief|loss|lost|died|death|mourn|passed|کھویا|غم|موت/)) {
    ack_en = "Loss is one of the heaviest burdens — may Allah grant you sabr and peace.";
    ack_ur = "جدائی کا بوجھ بہت بھاری ہوتا ہے — اللہ آپ کو صبر اور سکون عطا فرمائے۔";
  } else if (input.match(/hopeless|despair|no hope|giving up|مایوس|ناامید/)) {
    ack_en = "Even in your darkest moment, know that Allah's mercy has no limits.";
    ack_ur = "اندھیرے کے اس لمحے میں بھی جان لیں — اللہ کی رحمت کی کوئی حد نہیں۔";
  } else if (input.match(/money|financ|poor|debt|afford|مالی|پیسہ|غریب|تنگی|رزق/)) {
    ack_en = "Financial hardship is one of Allah's tests — and He never abandons those who trust Him.";
    ack_ur = "مالی تنگی اللہ کی آزمائش ہے — اور وہ کبھی اپنے بھروسے مند بندوں کو نہیں چھوڑتا۔";
  } else if (input.match(/lone|alone|isolat|disconnect|تنہا|اکیلا/)) {
    ack_en = "In your loneliness, know that Allah is closer to you than anyone.";
    ack_ur = "تنہائی میں یاد رکھیں — اللہ آپ کے سب سے قریب ہے۔";
  } else if (input.match(/angry|anger|furious|rage|غصہ|ناراض/)) {
    ack_en = "Your anger is understood — let these words of Allah cool your heart.";
    ack_ur = "آپ کا غصہ سمجھ آتا ہے — اللہ کی یہ آیات آپ کے دل کو ٹھنڈک دیں۔";
  } else if (input.match(/ill|sick|pain|disease|suffer|بیمار|درد|شفاء/)) {
    ack_en = "May Allah grant you complete shifa — illness is a purification for the believer.";
    ack_ur = "اللہ آپ کو مکمل شفاء دے — بیماری مومن کے لیے پاکیزگی ہے۔";
  } else if (input.match(/guid|lost|confus|decision|direct|ہدایت|راستہ|فیصلہ/)) {
    ack_en = "When the path is unclear, turn to the One who created every path.";
    ack_ur = "جب راستہ نظر نہ آئے تو اس کی طرف مڑیں جس نے ہر راستہ بنایا ہے۔";
  }

  return {
    acknowledgment: lang === 'ur' ? ack_ur : ack_en,
    ayat
  };
}

export default QURAN_DB;
