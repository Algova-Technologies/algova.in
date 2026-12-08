import type { QA } from "../components/Faq";

const en = {
  hero: {
    title: "Connect. Invest.",
    accent: "Relax.",
    text: "Elevate your earnings effortlessly with Algova. Research-backed, automated algo trading for a steady part-time income, designed for everyone.",
    cta: "Get Started",
    how: "How it works",
    safe: "Your funds always stay in your own broker account.",
  },
  preview: {
    title: "Your Algova",
    live: "Strategy live",
    connected: "Broker account connected",
    week: "Automated trades this week",
    steps: ["Connect", "Invest", "Relax"],
    report: "Daily report ready",
    funds: "Funds stay with your broker",
  },
  about: {
    title: "What is Algova?",
    subtitle: "Algova is a modern path to your financial freedom",
    paras: [
      "We at Algova are dedicated to helping you earn consistently and generate a substantial income using the stock exchange.",
      "Consider Algova an earning solution for your side income or even a daily livelihood. We work tirelessly to ensure that you get the opportunity to grow your wealth and enjoy a steady and reliable income.",
      "Achieve financial success with minimal investment and no stock trading knowledge.",
    ],
    magic: "All the magical trading takes place using Algo Trading technology.",
    readMore: "Read more",
    glance: ["No trading knowledge needed", "Start with a small investment", "Fully automated trading", "Reports on every trade"],
    cards: [
      ["Reliable Income Source", "Build a part-time income stream alongside your main work."],
      ["Made for Everyone", "The same care for every customer, from first-time investors to businesses."],
      ["Transparent Operations", "Every trade and decision is visible to you."],
    ] as [string, string][],
  },
  how: {
    title: "How it Works",
    subtitle: "Start in three simple steps",
    steps: [
      ["Connect", "Download the Algova app, sign up, and securely link your existing stock broker account."],
      ["Invest", "Add the amount you want to invest to your broker account. Your funds always stay with your broker."],
      ["Relax", "Algova's algorithms trade for you while you track every trade, report and result in the app."],
    ] as [string, string][],
    more: "See the full process →",
  },
  trust: {
    title: "Why Trust Algova?",
    subtitle: "People trust Algova, find out why you should too!",
    why: ["Trust and Transparency Environment", "Fully Automated Platform", "Award Winning Research Team", "Dedicated RM Support", "Paperless Account Opening", "Prompt Support"],
    cards: [
      ["Empowering Your Financial Journey with Algova", "Algova trades for you using research-backed strategies, whether you are new to investing or experienced."],
      ["A Reliable Partner for Steady Income", "Our team keeps strategies tuned to changing market conditions, with risk controls built in."],
      ["Innovative Technology, Minimal Effort", "Algova analyses the market and places trades for you. No trading knowledge or screen time needed."],
    ] as [string, string][],
  },
  algo: {
    title: "Algo Trading",
    subtitle: "What is Algo Trading and its Benefits",
    paras: [
      "Algo Trading, or Algorithmic Trading, revolutionizes investment strategies by using sophisticated algorithms to execute trades at unparalleled speed and efficiency.",
      "This technology-driven approach minimizes human error and maximizes profit potential, making it an ideal solution for investors seeking to leverage market trends without the need for constant monitoring. Embrace the future of trading with Algo Trading, where precision, speed, and strategic automation unlock new realms of financial opportunity.",
    ],
    cards: [
      ["Efficient and Fast", "Trades are placed in fractions of a second, without emotional delays."],
      ["Increased Accuracy", "Orders follow predefined rules, removing manual entry mistakes."],
      ["Diversification and Risk Management", "Spreading across strategies and instruments helps manage risk."],
    ] as [string, string][],
  },
  adv: {
    title: "Taking Advantage of Algo Trading",
    subtitle: "Algova is built around algo trading technology",
    text: "Algo Trading offers the definitive edge in financial markets, combining high-speed trade execution with advanced analytics to reduce risks and enhance profitability. Experience the advantages of precision, efficiency, and automated strategy optimization that transform investment outcomes.",
    items: ["Consistency", "Backtesting and Optimization", "Time-saving", "Improved Order Placement", "Enhanced Market Monitoring", "Risk Control"],
  },
  pillars: { title: "Why Trust Algova", subtitle: "Algova is here for you and for everyone around you" },
  services: {
    title: "Services",
    subtitle: "The effortless magical world of Algova",
    items: [
      ["Best Trading Engine", "A distributed engine fed by multiple market data providers."],
      ["Algo Trading Magic", "Trades run on predefined rules for price and trend, with no manual steps."],
      ["Rigorous Backtesting", "Every strategy is tested against historical data before it trades."],
    ] as [string, string][],
  },
  pricing: {
    title: "Pricing",
    subtitle: "Algova is here for you and everyone around you",
    user: {
      title: "User Account",
      free: "Profit-based fee",
      upTo: "(1 coin per ₹100)",
      items: ["Daily, Weekly, Monthly Reports", "Details about current strategy", "Chat Support"],
      rates: ["1 Coin = every ₹100 of net profit"],
    },
    business: {
      title: "Business Account",
      min: "Flat fee by trade investment",
      items: ["Only pay for profitable trades", "Daily, Weekly, Monthly Reports", "Details about current strategy", "Live Chat Support"],
      rates: ["10 Coins = 1 Profitable Trade (up to ₹25,000)", "20 Coins = 1 Profitable Trade (up to ₹50,000)", "50 Coins = 1 Profitable Trade (above ₹50,000)"],
    },
    all: "See full pricing and how coins work →",
    strip: { text: "Pick your plan when your spot opens.", sub: "User and Business accounts are both available to waitlist members." },
  },
  faq: {
    title: "FAQ",
    subtitle: "Quick answers before you start",
    all: "Read all FAQs →",
    items: [
      ["What is Algova?", "Algova is an automated algo trading platform. Once you connect your stock broker account, Algova's research-backed algorithms place and manage trades for you, with full reports on every trade."],
      ["Do I need stock market knowledge to use Algova?", "No. Strategy research, selection and execution are handled by Algova. You choose how much to invest in your own broker account, and you can follow every trade in the app."],
      ["Where is my money kept?", "Your funds stay in your own broker account. Algova connects to your broker to place trades on your behalf; it does not hold your money."],
      ["Are returns guaranteed?", "No. All stock market investments carry risk and no trading system can guarantee profits. Algova uses disciplined risk management to manage, not eliminate, that risk."],
      ["How do I get early access?", "Join the waitlist with your name, mobile number, stock broker and approximate investment budget. We'll contact you as soon as your spot opens."],
    ] as QA[],
  },
};

const hi: typeof en = {
  hero: {
    title: "जुड़ें। निवेश करें।",
    accent: "आराम करें।",
    text: "Algova के साथ बिना मेहनत अपनी कमाई बढ़ाएँ। रिसर्च-आधारित, ऑटोमेटेड एल्गो ट्रेडिंग, जो नियमित पार्ट-टाइम आय के लिए सभी के लिए बनाई गई है।",
    cta: "शुरू करें",
    how: "यह कैसे काम करता है",
    safe: "आपके फंड हमेशा आपके अपने ब्रोकर अकाउंट में ही रहते हैं।",
  },
  preview: {
    title: "आपका Algova",
    live: "स्ट्रैटेजी लाइव",
    connected: "ब्रोकर अकाउंट जुड़ा है",
    week: "इस हफ़्ते के ऑटोमेटेड ट्रेड",
    steps: ["जुड़ें", "निवेश", "आराम"],
    report: "दैनिक रिपोर्ट तैयार",
    funds: "फंड आपके ब्रोकर के पास रहते हैं",
  },
  about: {
    title: "Algova क्या है?",
    subtitle: "Algova आपकी आर्थिक आज़ादी का आधुनिक रास्ता है",
    paras: [
      "Algova में हम शेयर बाज़ार के ज़रिए आपको लगातार कमाने और अच्छी आय बनाने में मदद करने के लिए समर्पित हैं।",
      "Algova को अपनी साइड इनकम या रोज़ की आजीविका का ज़रिया मानें। हम लगातार मेहनत करते हैं ताकि आपको अपनी संपत्ति बढ़ाने और नियमित, भरोसेमंद आय पाने का मौका मिले।",
      "कम निवेश और बिना स्टॉक ट्रेडिंग ज्ञान के आर्थिक सफलता पाएँ।",
    ],
    magic: "यह सारी जादुई ट्रेडिंग एल्गो ट्रेडिंग तकनीक से होती है।",
    readMore: "और पढ़ें",
    glance: ["ट्रेडिंग ज्ञान की ज़रूरत नहीं", "छोटे निवेश से शुरुआत करें", "पूरी तरह ऑटोमेटेड ट्रेडिंग", "हर ट्रेड की रिपोर्ट"],
    cards: [
      ["भरोसेमंद आय का स्रोत", "अपने मुख्य काम के साथ-साथ पार्ट-टाइम आय बनाएँ।"],
      ["सभी के लिए बना", "पहली बार निवेश करने वालों से लेकर व्यवसायों तक, हर ग्राहक की एक जैसी देखभाल।"],
      ["पारदर्शी कामकाज", "हर ट्रेड और हर फ़ैसला आपको दिखाई देता है।"],
    ],
  },
  how: {
    title: "यह कैसे काम करता है",
    subtitle: "तीन आसान कदमों में शुरुआत करें",
    steps: [
      ["जुड़ें", "Algova ऐप डाउनलोड करें, साइन अप करें और अपना मौजूदा स्टॉक ब्रोकर अकाउंट सुरक्षित रूप से जोड़ें।"],
      ["निवेश करें", "जितनी राशि निवेश करनी है, उसे अपने ब्रोकर अकाउंट में जोड़ें। आपके फंड हमेशा आपके ब्रोकर के पास रहते हैं।"],
      ["आराम करें", "Algova के एल्गोरिदम आपके लिए ट्रेड करते हैं, और आप ऐप में हर ट्रेड, रिपोर्ट और नतीजा देख सकते हैं।"],
    ],
    more: "पूरी प्रक्रिया देखें →",
  },
  trust: {
    title: "Algova पर भरोसा क्यों करें?",
    subtitle: "लोग Algova पर भरोसा करते हैं, जानिए आपको भी क्यों करना चाहिए!",
    why: ["भरोसे और पारदर्शिता का माहौल", "पूरी तरह ऑटोमेटेड प्लेटफ़ॉर्म", "पुरस्कार विजेता रिसर्च टीम", "समर्पित RM सपोर्ट", "पेपरलेस अकाउंट ओपनिंग", "तुरंत सहायता"],
    cards: [
      ["Algova के साथ आपकी आर्थिक यात्रा को मज़बूती", "चाहे आप निवेश में नए हों या अनुभवी, Algova रिसर्च-आधारित स्ट्रैटेजी से आपके लिए ट्रेड करता है।"],
      ["नियमित आय के लिए भरोसेमंद साथी", "हमारी टीम बदलते बाज़ार के अनुसार स्ट्रैटेजी को ट्यून रखती है, जिनमें जोखिम नियंत्रण पहले से शामिल है।"],
      ["नई तकनीक, न्यूनतम मेहनत", "Algova बाज़ार का विश्लेषण करके आपके लिए ट्रेड करता है। न ट्रेडिंग ज्ञान चाहिए, न स्क्रीन पर नज़र रखना।"],
    ],
  },
  algo: {
    title: "एल्गो ट्रेडिंग",
    subtitle: "एल्गो ट्रेडिंग क्या है और इसके फ़ायदे",
    paras: [
      "एल्गो ट्रेडिंग, यानी एल्गोरिदमिक ट्रेडिंग, उन्नत एल्गोरिदम से बेजोड़ गति और कुशलता के साथ ट्रेड करके निवेश के तरीके को बदल देती है।",
      "यह तकनीक-आधारित तरीका मानवीय गलतियों को कम करता है और मुनाफ़े की संभावना बढ़ाता है, इसलिए यह उन निवेशकों के लिए आदर्श है जो लगातार नज़र रखे बिना बाज़ार के रुझानों का फ़ायदा उठाना चाहते हैं। एल्गो ट्रेडिंग के साथ ट्रेडिंग का भविष्य अपनाएँ, जहाँ सटीकता, गति और ऑटोमेशन आर्थिक अवसरों के नए रास्ते खोलते हैं।",
    ],
    cards: [
      ["कुशल और तेज़", "भावनाओं की देरी के बिना, सेकंड के छोटे हिस्से में ट्रेड होते हैं।"],
      ["बढ़ी हुई सटीकता", "ऑर्डर तय नियमों का पालन करते हैं, जिससे मैन्युअल एंट्री की गलतियाँ नहीं होतीं।"],
      ["विविधीकरण और जोखिम प्रबंधन", "अलग-अलग स्ट्रैटेजी और इंस्ट्रूमेंट में बाँटने से जोखिम संभालने में मदद मिलती है।"],
    ],
  },
  adv: {
    title: "एल्गो ट्रेडिंग का फ़ायदा उठाना",
    subtitle: "Algova एल्गो ट्रेडिंग तकनीक पर बना है",
    text: "एल्गो ट्रेडिंग वित्तीय बाज़ारों में निर्णायक बढ़त देती है। यह तेज़ ट्रेड एक्ज़ीक्यूशन को उन्नत एनालिटिक्स के साथ जोड़कर जोखिम घटाती है और मुनाफ़ा बढ़ाती है। सटीकता, कुशलता और ऑटोमेटेड स्ट्रैटेजी ऑप्टिमाइज़ेशन के फ़ायदों का अनुभव करें, जो निवेश के नतीजे बदल देते हैं।",
    items: ["निरंतरता", "बैकटेस्टिंग और ऑप्टिमाइज़ेशन", "समय की बचत", "बेहतर ऑर्डर प्लेसमेंट", "बेहतर मार्केट मॉनिटरिंग", "जोखिम नियंत्रण"],
  },
  pillars: { title: "Algova पर भरोसा क्यों करें", subtitle: "Algova आपके और आपके आसपास सभी के लिए है" },
  services: {
    title: "सेवाएँ",
    subtitle: "Algova की आसान और जादुई दुनिया",
    items: [
      ["बेहतरीन ट्रेडिंग इंजन", "कई मार्केट डेटा प्रोवाइडर्स से जुड़ा एक डिस्ट्रिब्यूटेड इंजन।"],
      ["एल्गो ट्रेडिंग का जादू", "कीमत और ट्रेंड के तय नियमों पर ट्रेड होते हैं, बिना किसी मैन्युअल कदम के।"],
      ["कड़ी बैकटेस्टिंग", "हर स्ट्रैटेजी ट्रेड करने से पहले पुराने डेटा पर टेस्ट की जाती है।"],
    ],
  },
  pricing: {
    title: "प्राइसिंग",
    subtitle: "Algova आपके और आपके आसपास सभी के लिए है",
    user: {
      title: "यूज़र अकाउंट",
      free: "मुनाफ़े पर आधारित शुल्क",
      upTo: "(हर ₹100 पर 1 कॉइन)",
      items: ["दैनिक, साप्ताहिक, मासिक रिपोर्ट", "मौजूदा स्ट्रैटेजी की जानकारी", "चैट सपोर्ट"],
      rates: ["1 कॉइन = हर ₹100 शुद्ध मुनाफ़ा"],
    },
    business: {
      title: "बिज़नेस अकाउंट",
      min: "ट्रेड के निवेश के अनुसार तय शुल्क",
      items: ["सिर्फ़ मुनाफ़े वाले ट्रेड के लिए भुगतान", "दैनिक, साप्ताहिक, मासिक रिपोर्ट", "मौजूदा स्ट्रैटेजी की जानकारी", "लाइव चैट सपोर्ट"],
      rates: ["10 कॉइन्स = 1 मुनाफ़े वाला ट्रेड (₹25,000 तक)", "20 कॉइन्स = 1 मुनाफ़े वाला ट्रेड (₹50,000 तक)", "50 कॉइन्स = 1 मुनाफ़े वाला ट्रेड (₹50,000 से ज़्यादा)"],
    },
    all: "पूरी कीमतें और कॉइन कैसे काम करते हैं, देखें →",
    strip: { text: "जगह खुलने पर अपना प्लान चुनें।", sub: "वेटलिस्ट सदस्यों के लिए यूज़र और बिज़नेस दोनों अकाउंट उपलब्ध हैं।" },
  },
  faq: {
    title: "सामान्य प्रश्न",
    subtitle: "शुरू करने से पहले त्वरित उत्तर",
    all: "सभी सामान्य प्रश्न पढ़ें →",
    items: [
      ["Algova क्या है?", "Algova एक ऑटोमेटेड एल्गो ट्रेडिंग प्लेटफ़ॉर्म है। अपना स्टॉक ब्रोकर अकाउंट जोड़ने के बाद, Algova के रिसर्च-आधारित एल्गोरिदम आपके लिए ट्रेड करते और संभालते हैं, और हर ट्रेड की पूरी रिपोर्ट देते हैं।"],
      ["क्या Algova इस्तेमाल करने के लिए शेयर बाज़ार का ज्ञान ज़रूरी है?", "नहीं। स्ट्रैटेजी की रिसर्च, चुनाव और एक्ज़ीक्यूशन Algova करता है। आप तय करते हैं कि अपने ब्रोकर अकाउंट में कितना निवेश करना है, और ऐप में हर ट्रेड देख सकते हैं।"],
      ["मेरा पैसा कहाँ रहता है?", "आपके फंड आपके अपने ब्रोकर अकाउंट में रहते हैं। Algova आपकी ओर से ट्रेड करने के लिए आपके ब्रोकर से जुड़ता है; वह आपका पैसा अपने पास नहीं रखता।"],
      ["क्या रिटर्न की गारंटी है?", "नहीं। शेयर बाज़ार के हर निवेश में जोखिम होता है और कोई भी ट्रेडिंग सिस्टम मुनाफ़े की गारंटी नहीं दे सकता। Algova अनुशासित जोखिम प्रबंधन से इस जोखिम को संभालता है, खत्म नहीं करता।"],
      ["अर्ली एक्सेस कैसे पाएँ?", "अपने नाम, मोबाइल नंबर, स्टॉक ब्रोकर और अनुमानित निवेश बजट के साथ वेटलिस्ट जॉइन करें। आपकी जगह खुलते ही हम आपसे संपर्क करेंगे।"],
    ],
  },
};

const mr: typeof en = {
  hero: {
    title: "जोडा. गुंतवा.",
    accent: "निश्चिंत राहा.",
    text: "Algova सोबत सहजपणे तुमची कमाई वाढवा. संशोधनावर आधारित, ऑटोमेटेड अल्गो ट्रेडिंग, नियमित पार्ट-टाइम उत्पन्नासाठी सर्वांसाठी तयार केलेले.",
    cta: "सुरुवात करा",
    how: "हे कसे काम करते",
    safe: "तुमचे फंड नेहमी तुमच्याच ब्रोकर अकाउंटमध्ये राहतात.",
  },
  preview: {
    title: "तुमचे Algova",
    live: "स्ट्रॅटेजी लाइव्ह",
    connected: "ब्रोकर अकाउंट जोडले आहे",
    week: "या आठवड्यातील ऑटोमेटेड ट्रेड",
    steps: ["जोडा", "गुंतवा", "निश्चिंत"],
    report: "दैनिक रिपोर्ट तयार",
    funds: "फंड तुमच्या ब्रोकरकडेच राहतात",
  },
  about: {
    title: "Algova म्हणजे काय?",
    subtitle: "Algova हा तुमच्या आर्थिक स्वातंत्र्याचा आधुनिक मार्ग आहे",
    paras: [
      "Algova मध्ये आम्ही शेअर बाजाराद्वारे तुम्हाला सातत्याने कमाई करण्यास आणि चांगले उत्पन्न मिळवण्यास मदत करण्यासाठी कटिबद्ध आहोत.",
      "Algova ला तुमच्या साइड इन्कमचे किंवा रोजच्या उपजीविकेचे साधन समजा. तुम्हाला तुमची संपत्ती वाढवण्याची आणि नियमित, विश्वासार्ह उत्पन्न मिळवण्याची संधी मिळावी यासाठी आम्ही अथक प्रयत्न करतो.",
      "कमी गुंतवणुकीत आणि स्टॉक ट्रेडिंगचे ज्ञान नसतानाही आर्थिक यश मिळवा.",
    ],
    magic: "ही सगळी जादुई ट्रेडिंग अल्गो ट्रेडिंग तंत्रज्ञानाने होते.",
    readMore: "अधिक वाचा",
    glance: ["ट्रेडिंगच्या ज्ञानाची गरज नाही", "छोट्या गुंतवणुकीने सुरुवात करा", "पूर्णपणे ऑटोमेटेड ट्रेडिंग", "प्रत्येक ट्रेडचा रिपोर्ट"],
    cards: [
      ["विश्वासार्ह उत्पन्नाचा स्रोत", "तुमच्या मुख्य कामासोबतच पार्ट-टाइम उत्पन्न मिळवा."],
      ["सर्वांसाठी", "पहिल्यांदा गुंतवणूक करणाऱ्यांपासून व्यवसायांपर्यंत, प्रत्येक ग्राहकाची सारखीच काळजी."],
      ["पारदर्शक कामकाज", "प्रत्येक ट्रेड आणि प्रत्येक निर्णय तुम्हाला दिसतो."],
    ],
  },
  how: {
    title: "हे कसे काम करते",
    subtitle: "तीन सोप्या टप्प्यांत सुरुवात करा",
    steps: [
      ["जोडा", "Algova ॲप डाउनलोड करा, साइन अप करा आणि तुमचे सध्याचे स्टॉक ब्रोकर अकाउंट सुरक्षितपणे जोडा."],
      ["गुंतवा", "जितकी रक्कम गुंतवायची आहे ती तुमच्या ब्रोकर अकाउंटमध्ये जमा करा. तुमचे फंड नेहमी तुमच्या ब्रोकरकडेच राहतात."],
      ["निश्चिंत राहा", "Algova चे अल्गोरिदम तुमच्यासाठी ट्रेड करतात आणि तुम्ही ॲपमध्ये प्रत्येक ट्रेड, रिपोर्ट आणि निकाल पाहू शकता."],
    ],
    more: "संपूर्ण प्रक्रिया पाहा →",
  },
  trust: {
    title: "Algova वर विश्वास का ठेवावा?",
    subtitle: "लोक Algova वर विश्वास ठेवतात, तुम्हीही का ठेवावा ते जाणून घ्या!",
    why: ["विश्वास आणि पारदर्शकतेचे वातावरण", "पूर्णपणे ऑटोमेटेड प्लॅटफॉर्म", "पुरस्कारप्राप्त रिसर्च टीम", "समर्पित RM सपोर्ट", "पेपरलेस अकाउंट ओपनिंग", "तत्पर सहाय्य"],
    cards: [
      ["Algova सोबत तुमच्या आर्थिक प्रवासाला बळ", "तुम्ही गुंतवणुकीत नवीन असा किंवा अनुभवी, Algova संशोधनावर आधारित स्ट्रॅटेजी वापरून तुमच्यासाठी ट्रेड करते."],
      ["नियमित उत्पन्नासाठी विश्वासार्ह साथीदार", "आमची टीम बदलत्या बाजारानुसार स्ट्रॅटेजी ट्यून ठेवते, ज्यात जोखीम नियंत्रण आधीच समाविष्ट आहे."],
      ["नवीन तंत्रज्ञान, कमीत कमी मेहनत", "Algova बाजाराचे विश्लेषण करून तुमच्यासाठी ट्रेड करते. ना ट्रेडिंगचे ज्ञान लागते, ना स्क्रीनसमोर बसावे लागते."],
    ],
  },
  algo: {
    title: "अल्गो ट्रेडिंग",
    subtitle: "अल्गो ट्रेडिंग म्हणजे काय आणि त्याचे फायदे",
    paras: [
      "अल्गो ट्रेडिंग, म्हणजेच अल्गोरिदमिक ट्रेडिंग, प्रगत अल्गोरिदम वापरून अतुलनीय वेगाने आणि कार्यक्षमतेने ट्रेड करून गुंतवणुकीच्या पद्धतीत क्रांती घडवते.",
      "हा तंत्रज्ञानावर आधारित दृष्टिकोन मानवी चुका कमी करतो आणि नफ्याची शक्यता वाढवतो, त्यामुळे सतत लक्ष न ठेवता बाजारातील ट्रेंडचा फायदा घेऊ इच्छिणाऱ्या गुंतवणूकदारांसाठी तो आदर्श आहे. अल्गो ट्रेडिंगसोबत ट्रेडिंगचे भविष्य स्वीकारा, जिथे अचूकता, वेग आणि ऑटोमेशन आर्थिक संधींची नवी दारे उघडतात.",
    ],
    cards: [
      ["कार्यक्षम आणि वेगवान", "भावनिक विलंबाशिवाय, सेकंदाच्या अंशात ट्रेड होतात."],
      ["अधिक अचूकता", "ऑर्डर ठरलेल्या नियमांनुसार होतात, त्यामुळे मॅन्युअल एंट्रीच्या चुका टळतात."],
      ["विविधीकरण आणि जोखीम व्यवस्थापन", "वेगवेगळ्या स्ट्रॅटेजी आणि इन्स्ट्रुमेंट्समध्ये विभागणी केल्याने जोखीम सांभाळण्यास मदत होते."],
    ],
  },
  adv: {
    title: "अल्गो ट्रेडिंगचा फायदा घेणे",
    subtitle: "Algova अल्गो ट्रेडिंग तंत्रज्ञानावर आधारित आहे",
    text: "अल्गो ट्रेडिंग आर्थिक बाजारात निर्णायक आघाडी देते. वेगवान ट्रेड एक्झिक्युशन आणि प्रगत ॲनालिटिक्स यांची सांगड घालून ते जोखीम कमी करते आणि नफा वाढवते. अचूकता, कार्यक्षमता आणि ऑटोमेटेड स्ट्रॅटेजी ऑप्टिमायझेशनचे फायदे अनुभवा, जे गुंतवणुकीचे निकाल बदलतात.",
    items: ["सातत्य", "बॅकटेस्टिंग आणि ऑप्टिमायझेशन", "वेळेची बचत", "सुधारित ऑर्डर प्लेसमेंट", "उत्तम मार्केट मॉनिटरिंग", "जोखीम नियंत्रण"],
  },
  pillars: { title: "Algova वर विश्वास का ठेवावा", subtitle: "Algova तुमच्यासाठी आणि तुमच्या आजूबाजूच्या सर्वांसाठी आहे" },
  services: {
    title: "सेवा",
    subtitle: "Algova चे सहज आणि जादुई जग",
    items: [
      ["सर्वोत्तम ट्रेडिंग इंजिन", "अनेक मार्केट डेटा प्रोव्हायडर्सकडून माहिती घेणारे डिस्ट्रिब्युटेड इंजिन."],
      ["अल्गो ट्रेडिंगची जादू", "किंमत आणि ट्रेंडच्या ठरलेल्या नियमांवर ट्रेड होतात, कोणत्याही मॅन्युअल टप्प्याशिवाय."],
      ["काटेकोर बॅकटेस्टिंग", "प्रत्येक स्ट्रॅटेजी ट्रेड करण्यापूर्वी जुन्या डेटावर तपासली जाते."],
    ],
  },
  pricing: {
    title: "प्राइसिंग",
    subtitle: "Algova तुमच्यासाठी आणि तुमच्या आजूबाजूच्या सर्वांसाठी आहे",
    user: {
      title: "युजर अकाउंट",
      free: "नफ्यावर आधारित शुल्क",
      upTo: "(प्रत्येक ₹100 वर 1 कॉइन)",
      items: ["दैनिक, साप्ताहिक, मासिक रिपोर्ट", "सध्याच्या स्ट्रॅटेजीची माहिती", "चॅट सपोर्ट"],
      rates: ["1 कॉइन = प्रत्येक ₹100 निव्वळ नफा"],
    },
    business: {
      title: "बिझनेस अकाउंट",
      min: "ट्रेडच्या गुंतवणुकीनुसार ठराविक शुल्क",
      items: ["फक्त नफ्याच्या ट्रेडसाठी पैसे द्या", "दैनिक, साप्ताहिक, मासिक रिपोर्ट", "सध्याच्या स्ट्रॅटेजीची माहिती", "लाइव्ह चॅट सपोर्ट"],
      rates: ["10 कॉइन्स = 1 नफ्याचा ट्रेड (₹25,000 पर्यंत)", "20 कॉइन्स = 1 नफ्याचा ट्रेड (₹50,000 पर्यंत)", "50 कॉइन्स = 1 नफ्याचा ट्रेड (₹50,000 पेक्षा जास्त)"],
    },
    all: "संपूर्ण किंमती आणि कॉइन कसे काम करतात ते पाहा →",
    strip: { text: "जागा उघडल्यावर तुमचा प्लॅन निवडा.", sub: "वेटलिस्ट सदस्यांसाठी युजर आणि बिझनेस दोन्ही अकाउंट उपलब्ध आहेत." },
  },
  faq: {
    title: "वारंवार विचारले जाणारे प्रश्न",
    subtitle: "सुरुवात करण्यापूर्वी झटपट उत्तरे",
    all: "सर्व प्रश्न वाचा →",
    items: [
      ["Algova म्हणजे काय?", "Algova हा एक ऑटोमेटेड अल्गो ट्रेडिंग प्लॅटफॉर्म आहे. तुमचे स्टॉक ब्रोकर अकाउंट जोडल्यानंतर, Algova चे संशोधनावर आधारित अल्गोरिदम तुमच्यासाठी ट्रेड करतात आणि सांभाळतात, तसेच प्रत्येक ट्रेडचा संपूर्ण रिपोर्ट देतात."],
      ["Algova वापरण्यासाठी शेअर बाजाराचे ज्ञान आवश्यक आहे का?", "नाही. स्ट्रॅटेजीचे संशोधन, निवड आणि अंमलबजावणी Algova करते. तुमच्या ब्रोकर अकाउंटमध्ये किती गुंतवायचे ते तुम्ही ठरवता आणि ॲपमध्ये प्रत्येक ट्रेड पाहू शकता."],
      ["माझे पैसे कुठे ठेवले जातात?", "तुमचे फंड तुमच्याच ब्रोकर अकाउंटमध्ये राहतात. तुमच्या वतीने ट्रेड करण्यासाठी Algova तुमच्या ब्रोकरशी जोडले जाते; ते तुमचे पैसे स्वतःकडे ठेवत नाही."],
      ["परताव्याची हमी आहे का?", "नाही. शेअर बाजारातील प्रत्येक गुंतवणुकीत जोखीम असते आणि कोणतीही ट्रेडिंग सिस्टीम नफ्याची हमी देऊ शकत नाही. Algova शिस्तबद्ध जोखीम व्यवस्थापनाने ही जोखीम सांभाळते, संपवत नाही."],
      ["अर्ली ॲक्सेस कसा मिळेल?", "तुमचे नाव, मोबाइल नंबर, स्टॉक ब्रोकर आणि अंदाजे गुंतवणूक बजेटसह वेटलिस्टमध्ये सामील व्हा. तुमची जागा उघडताच आम्ही तुमच्याशी संपर्क करू."],
    ],
  },
};

export default { en, hi, mr };
