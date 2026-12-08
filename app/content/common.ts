// Text shared across pages: header, footer, waitlist CTAs, contact cards, form messages, "Why Trust" pillars.
// Firestore-stored values (topics, brokers, budgets) stay English in the pages; only their labels are here.

const en = {
  nav: { join: "Join Waitlist", language: "Language", openMenu: "Open menu", closeMenu: "Close menu", home: "Algova home", how: "How it Works?" },
  theme: { light: "Switch to light theme", dark: "Switch to dark theme" },
  backToTop: "Back to top",
  skip: "Skip to content",
  footer: {
    tagline: "Automated algo trading for everyone. Connect. Invest. Relax.",
    groups: { company: "Company", assistance: "Assistance", policy: "Policy" },
    risk: "Investments in the securities market are subject to market risks. Read all related documents carefully before investing. Past performance does not guarantee future returns.",
    riskLink: "Read our Risk Disclosure",
    riskEnd: ".",
    rights: "Algova Investments Ltd. All rights reserved.",
    madeIn: "Made in India",
    flag: "Indian flag",
  },
  cta: {
    join: "Join Waitlist",
    joinThe: "Join the Waitlist",
    strip: { text: "Free joining coins for early members.", sub: "Spots open in batches. Reserve yours now." },
    glow: { title: "Early access is open", text: "Join the waitlist and be among the first to let Algova trade for you.", button: "Reserve my spot" },
    split: {
      title: "Grab your free coins now",
      text: "Join the waitlist today. It takes less than a minute.",
      perks: ["Early access when new spots open", "Free joining coins", "Joining coupon for a free introductory period", "Guided onboarding with our team"],
    },
    tiles: {
      title: "Why join the waitlist?",
      items: [
        ["Get early access", "Be first in line when spots open."],
        ["Collect free coins", "Free joining coins for early members."],
        ["Unlock your coupon", "A free introductory service period."],
      ] as [string, string][],
    },
    marquee: {
      title: "Everything you get by joining early",
      chips: ["Early access", "Free joining coins", "Joining coupon", "Guided onboarding", "Funds stay with your broker", "Daily, weekly & monthly reports", "No trading knowledge needed"],
    },
    spotlight: {
      badge: "Your funds stay with your broker",
      title: "Your spot is waiting",
      text: "Let research-backed algorithms work for you while your funds stay in your own broker account.",
    },
  },
  contactCards: {
    title: "Contact",
    subtitle: "Have a question? Here to help.",
    cards: [
      ["Send a message", "Use our contact form"],
      ["FAQ's", "Find quick answers"],
      ["Join waitlist", "Get early access"],
    ] as [string, string][],
  },
  form: {
    fullName: "Full Name",
    mobile: "Mobile Number",
    namePlaceholder: "e.g. Rahul Sharma",
    error: "Sorry, we couldn't send your details right now. Please try again in a few minutes.",
    captcha: { label: (q: string) => `Security check: what is ${q}?`, answer: "Answer", refresh: "Show a different question", empty: "Please answer the question.", wrong: "That answer isn't right." },
    name: {
      empty: "Please enter your full name.",
      length: "Name must be 2 to 60 characters.",
      chars: "Use letters only, with spaces, dots, apostrophes or hyphens between words.",
      full: "Please enter your first and last name.",
      fake: "Please enter your real name.",
    },
    mobileErr: {
      empty: "Please enter your mobile number.",
      digits: (n: number) => `Mobile number must be 10 digits (${n}/10).`,
      start: "Indian mobile numbers start with 6, 7, 8 or 9.",
      fake: "Please enter a real mobile number.",
    },
  },
  pillars: [
    ["Intense Research", "Every strategy is backed by thorough research."],
    ["Optimal Strategies", "Carefully designed strategies, tuned and reviewed regularly."],
    ["Risk Management", "Position sizing and risk limits are built into every strategy."],
    ["Backtesting", "Strategies are tested on historical data and shadow-traded before going live."],
    ["No Strategy Selection", "We choose, test and update the strategies, so you don't have to."],
    ["Complete Transparency", "Trade history, performance and daily, weekly and monthly reports in the app."],
  ] as [string, string][],
  error: {
    notFoundTitle: "Page not found | Algova",
    errorTitle: "Error | Algova",
    notFound: "The page you're looking for doesn't exist.",
    wrong: "Something went wrong",
    retry: "Please try again in a moment.",
    home: "Back to Home",
  },
};

const hi: typeof en = {
  nav: { join: "वेटलिस्ट जॉइन करें", language: "भाषा", openMenu: "मेन्यू खोलें", closeMenu: "मेन्यू बंद करें", home: "Algova होम", how: "यह कैसे काम करता है?" },
  theme: { light: "लाइट थीम पर जाएँ", dark: "डार्क थीम पर जाएँ" },
  backToTop: "ऊपर जाएँ",
  skip: "मुख्य सामग्री पर जाएँ",
  footer: {
    tagline: "सभी के लिए ऑटोमेटेड एल्गो ट्रेडिंग। जुड़ें। निवेश करें। आराम करें।",
    groups: { company: "कंपनी", assistance: "सहायता", policy: "नीतियाँ" },
    risk: "प्रतिभूति बाज़ार में निवेश बाज़ार जोखिमों के अधीन है। निवेश से पहले सभी संबंधित दस्तावेज़ ध्यान से पढ़ें। पिछला प्रदर्शन भविष्य के रिटर्न की गारंटी नहीं देता।",
    riskLink: "हमारा जोखिम प्रकटीकरण पढ़ें",
    riskEnd: "।",
    rights: "Algova Investments Ltd. सर्वाधिकार सुरक्षित।",
    madeIn: "भारत में निर्मित",
    flag: "भारतीय ध्वज",
  },
  cta: {
    join: "वेटलिस्ट जॉइन करें",
    joinThe: "वेटलिस्ट जॉइन करें",
    strip: { text: "शुरुआती सदस्यों के लिए फ्री जॉइनिंग कॉइन्स।", sub: "जगहें बैच में खुलती हैं। अभी अपनी जगह रिज़र्व करें।" },
    glow: { title: "अर्ली एक्सेस शुरू है", text: "वेटलिस्ट जॉइन करें और उन पहले लोगों में शामिल हों जिनके लिए Algova ट्रेड करेगा।", button: "मेरी जगह रिज़र्व करें" },
    split: {
      title: "अभी अपने फ्री कॉइन्स पाएँ",
      text: "आज ही वेटलिस्ट जॉइन करें। इसमें एक मिनट से भी कम समय लगता है।",
      perks: ["नई जगहें खुलते ही अर्ली एक्सेस", "फ्री जॉइनिंग कॉइन्स", "फ्री शुरुआती अवधि के लिए जॉइनिंग कूपन", "हमारी टीम के साथ गाइडेड ऑनबोर्डिंग"],
    },
    tiles: {
      title: "वेटलिस्ट क्यों जॉइन करें?",
      items: [
        ["अर्ली एक्सेस पाएँ", "जगहें खुलते ही सबसे आगे रहें।"],
        ["फ्री कॉइन्स पाएँ", "शुरुआती सदस्यों के लिए फ्री जॉइनिंग कॉइन्स।"],
        ["अपना कूपन पाएँ", "फ्री शुरुआती सर्विस अवधि।"],
      ],
    },
    marquee: {
      title: "जल्दी जॉइन करने पर आपको मिलता है",
      chips: ["अर्ली एक्सेस", "फ्री जॉइनिंग कॉइन्स", "जॉइनिंग कूपन", "गाइडेड ऑनबोर्डिंग", "फंड आपके ब्रोकर के पास ही रहते हैं", "दैनिक, साप्ताहिक और मासिक रिपोर्ट", "ट्रेडिंग ज्ञान की ज़रूरत नहीं"],
    },
    spotlight: {
      badge: "आपके फंड आपके ब्रोकर के पास ही रहते हैं",
      title: "आपकी जगह आपका इंतज़ार कर रही है",
      text: "रिसर्च-आधारित एल्गोरिदम को आपके लिए काम करने दें, जबकि आपके फंड आपके अपने ब्रोकर अकाउंट में रहते हैं।",
    },
  },
  contactCards: {
    title: "संपर्क",
    subtitle: "कोई सवाल है? हम मदद के लिए हैं।",
    cards: [
      ["संदेश भेजें", "हमारा संपर्क फ़ॉर्म इस्तेमाल करें"],
      ["सामान्य प्रश्न", "त्वरित उत्तर पाएँ"],
      ["वेटलिस्ट जॉइन करें", "अर्ली एक्सेस पाएँ"],
    ],
  },
  form: {
    fullName: "पूरा नाम",
    mobile: "मोबाइल नंबर",
    namePlaceholder: "जैसे राहुल शर्मा",
    error: "क्षमा करें, अभी आपकी जानकारी नहीं भेजी जा सकी। कृपया कुछ मिनट बाद फिर कोशिश करें।",
    captcha: { label: (q: string) => `सुरक्षा जाँच: ${q} कितना होता है?`, answer: "उत्तर", refresh: "दूसरा सवाल दिखाएँ", empty: "कृपया सवाल का उत्तर दें।", wrong: "यह उत्तर सही नहीं है।" },
    name: {
      empty: "कृपया अपना पूरा नाम लिखें।",
      length: "नाम 2 से 60 अक्षरों का होना चाहिए।",
      chars: "केवल अक्षरों का उपयोग करें, शब्दों के बीच स्पेस, बिंदु, एपॉस्ट्रॉफ़ी या हाइफ़न रख सकते हैं।",
      full: "कृपया अपना पहला और अंतिम नाम लिखें।",
      fake: "कृपया अपना असली नाम लिखें।",
    },
    mobileErr: {
      empty: "कृपया अपना मोबाइल नंबर लिखें।",
      digits: (n: number) => `मोबाइल नंबर 10 अंकों का होना चाहिए (${n}/10)।`,
      start: "भारतीय मोबाइल नंबर 6, 7, 8 या 9 से शुरू होते हैं।",
      fake: "कृपया सही मोबाइल नंबर लिखें।",
    },
  },
  pillars: [
    ["गहन रिसर्च", "हर स्ट्रैटेजी के पीछे गहन रिसर्च होती है।"],
    ["बेहतरीन स्ट्रैटेजी", "सोच-समझकर बनाई गई स्ट्रैटेजी, जिन्हें नियमित रूप से ट्यून और रिव्यू किया जाता है।"],
    ["जोखिम प्रबंधन", "हर स्ट्रैटेजी में पोज़िशन साइज़िंग और जोखिम सीमाएँ पहले से शामिल हैं।"],
    ["बैकटेस्टिंग", "लाइव होने से पहले स्ट्रैटेजी को पुराने डेटा पर टेस्ट और शैडो-ट्रेड किया जाता है।"],
    ["स्ट्रैटेजी चुनने की ज़रूरत नहीं", "स्ट्रैटेजी हम चुनते, टेस्ट और अपडेट करते हैं, ताकि आपको न करना पड़े।"],
    ["पूरी पारदर्शिता", "ऐप में ट्रेड हिस्ट्री, प्रदर्शन और दैनिक, साप्ताहिक व मासिक रिपोर्ट।"],
  ],
  error: {
    notFoundTitle: "पेज नहीं मिला | Algova",
    errorTitle: "त्रुटि | Algova",
    notFound: "आप जो पेज ढूँढ रहे हैं, वह मौजूद नहीं है।",
    wrong: "कुछ गलत हो गया",
    retry: "कृपया थोड़ी देर बाद फिर कोशिश करें।",
    home: "होम पर वापस जाएँ",
  },
};

const mr: typeof en = {
  nav: { join: "वेटलिस्टमध्ये सामील व्हा", language: "भाषा", openMenu: "मेनू उघडा", closeMenu: "मेनू बंद करा", home: "Algova होम", how: "हे कसे काम करते?" },
  theme: { light: "लाइट थीम वापरा", dark: "डार्क थीम वापरा" },
  backToTop: "वर जा",
  skip: "मुख्य मजकुराकडे जा",
  footer: {
    tagline: "सर्वांसाठी ऑटोमेटेड अल्गो ट्रेडिंग. जोडा. गुंतवा. निश्चिंत राहा.",
    groups: { company: "कंपनी", assistance: "सहाय्य", policy: "धोरणे" },
    risk: "सिक्युरिटीज मार्केटमधील गुंतवणूक बाजारातील जोखमींच्या अधीन आहे. गुंतवणुकीपूर्वी सर्व संबंधित कागदपत्रे काळजीपूर्वक वाचा. मागील कामगिरी भविष्यातील परताव्याची हमी देत नाही.",
    riskLink: "आमचे जोखीम प्रकटीकरण वाचा",
    riskEnd: ".",
    rights: "Algova Investments Ltd. सर्व हक्क राखीव.",
    madeIn: "भारतात बनवलेले",
    flag: "भारतीय ध्वज",
  },
  cta: {
    join: "वेटलिस्टमध्ये सामील व्हा",
    joinThe: "वेटलिस्टमध्ये सामील व्हा",
    strip: { text: "सुरुवातीच्या सदस्यांसाठी मोफत जॉइनिंग कॉइन्स.", sub: "जागा टप्प्याटप्प्याने उघडतात. आताच तुमची जागा राखून ठेवा." },
    glow: { title: "अर्ली ॲक्सेस सुरू आहे", text: "वेटलिस्टमध्ये सामील व्हा आणि Algova ज्यांच्यासाठी ट्रेड करेल अशा पहिल्या लोकांपैकी एक व्हा.", button: "माझी जागा राखून ठेवा" },
    split: {
      title: "आताच तुमचे मोफत कॉइन्स मिळवा",
      text: "आजच वेटलिस्टमध्ये सामील व्हा. यासाठी एक मिनिटही लागत नाही.",
      perks: ["नवीन जागा उघडताच अर्ली ॲक्सेस", "मोफत जॉइनिंग कॉइन्स", "मोफत सुरुवातीच्या कालावधीसाठी जॉइनिंग कूपन", "आमच्या टीमसोबत मार्गदर्शित ऑनबोर्डिंग"],
    },
    tiles: {
      title: "वेटलिस्टमध्ये का सामील व्हावे?",
      items: [
        ["अर्ली ॲक्सेस मिळवा", "जागा उघडताच सर्वात पुढे राहा."],
        ["मोफत कॉइन्स मिळवा", "सुरुवातीच्या सदस्यांसाठी मोफत जॉइनिंग कॉइन्स."],
        ["तुमचे कूपन मिळवा", "मोफत सुरुवातीचा सर्व्हिस कालावधी."],
      ],
    },
    marquee: {
      title: "लवकर सामील झाल्यावर तुम्हाला मिळते",
      chips: ["अर्ली ॲक्सेस", "मोफत जॉइनिंग कॉइन्स", "जॉइनिंग कूपन", "मार्गदर्शित ऑनबोर्डिंग", "फंड तुमच्या ब्रोकरकडेच राहतात", "दैनिक, साप्ताहिक आणि मासिक रिपोर्ट", "ट्रेडिंगच्या ज्ञानाची गरज नाही"],
    },
    spotlight: {
      badge: "तुमचे फंड तुमच्या ब्रोकरकडेच राहतात",
      title: "तुमची जागा तुमची वाट पाहत आहे",
      text: "संशोधनावर आधारित अल्गोरिदमना तुमच्यासाठी काम करू द्या, तुमचे फंड मात्र तुमच्याच ब्रोकर अकाउंटमध्ये राहतात.",
    },
  },
  contactCards: {
    title: "संपर्क",
    subtitle: "काही प्रश्न आहे? आम्ही मदतीसाठी आहोत.",
    cards: [
      ["संदेश पाठवा", "आमचा संपर्क फॉर्म वापरा"],
      ["वारंवार विचारले जाणारे प्रश्न", "झटपट उत्तरे मिळवा"],
      ["वेटलिस्टमध्ये सामील व्हा", "अर्ली ॲक्सेस मिळवा"],
    ],
  },
  form: {
    fullName: "पूर्ण नाव",
    mobile: "मोबाइल नंबर",
    namePlaceholder: "उदा. राहुल शर्मा",
    error: "माफ करा, सध्या तुमची माहिती पाठवता आली नाही. कृपया काही मिनिटांनी पुन्हा प्रयत्न करा.",
    captcha: { label: (q: string) => `सुरक्षा तपासणी: ${q} किती?`, answer: "उत्तर", refresh: "दुसरा प्रश्न दाखवा", empty: "कृपया प्रश्नाचे उत्तर द्या.", wrong: "हे उत्तर बरोबर नाही." },
    name: {
      empty: "कृपया तुमचे पूर्ण नाव लिहा.",
      length: "नाव 2 ते 60 अक्षरांचे असावे.",
      chars: "फक्त अक्षरे वापरा, शब्दांमध्ये स्पेस, पूर्णविराम, अपॉस्ट्रॉफी किंवा हायफन चालेल.",
      full: "कृपया तुमचे पहिले आणि आडनाव लिहा.",
      fake: "कृपया तुमचे खरे नाव लिहा.",
    },
    mobileErr: {
      empty: "कृपया तुमचा मोबाइल नंबर लिहा.",
      digits: (n: number) => `मोबाइल नंबर 10 अंकी असावा (${n}/10).`,
      start: "भारतीय मोबाइल नंबर 6, 7, 8 किंवा 9 ने सुरू होतात.",
      fake: "कृपया खरा मोबाइल नंबर लिहा.",
    },
  },
  pillars: [
    ["सखोल संशोधन", "प्रत्येक स्ट्रॅटेजीमागे सखोल संशोधन असते."],
    ["उत्तम स्ट्रॅटेजी", "काळजीपूर्वक तयार केलेल्या स्ट्रॅटेजी, ज्या नियमितपणे ट्यून आणि रिव्ह्यू केल्या जातात."],
    ["जोखीम व्यवस्थापन", "प्रत्येक स्ट्रॅटेजीमध्ये पोझिशन साइझिंग आणि जोखीम मर्यादा आधीच समाविष्ट आहेत."],
    ["बॅकटेस्टिंग", "लाइव्ह होण्यापूर्वी स्ट्रॅटेजी जुन्या डेटावर तपासल्या जातात आणि शॅडो-ट्रेड केल्या जातात."],
    ["स्ट्रॅटेजी निवडण्याची गरज नाही", "स्ट्रॅटेजी आम्ही निवडतो, तपासतो आणि अपडेट करतो, त्यामुळे तुम्हाला करावे लागत नाही."],
    ["पूर्ण पारदर्शकता", "ॲपमध्ये ट्रेड हिस्ट्री, कामगिरी आणि दैनिक, साप्ताहिक व मासिक रिपोर्ट."],
  ],
  error: {
    notFoundTitle: "पेज सापडले नाही | Algova",
    errorTitle: "त्रुटी | Algova",
    notFound: "तुम्ही शोधत असलेले पेज अस्तित्वात नाही.",
    wrong: "काहीतरी चुकले",
    retry: "कृपया थोड्या वेळाने पुन्हा प्रयत्न करा.",
    home: "होमवर परत जा",
  },
};

export default { en, hi, mr };
