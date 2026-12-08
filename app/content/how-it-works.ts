import type { QA } from "../components/Faq";

const en = {
  hero: { title: "How Algova Works", subtitle: "Algova trades for you while your money stays in your own broker account." },
  steps: {
    title: "How It Works",
    subtitle: "Three steps from sign-up to stress-free trading",
    tablist: "Steps",
    of: (i: number, n: number) => `Step ${i} of ${n}`,
    items: [
      { title: "Connect", tagline: "Set up in a few minutes", items: ["Download the Algova Android app.", "Sign up and create your account.", "Connect your stock broker account to Algova securely."] },
      { title: "Invest", tagline: "Your money stays with your broker", items: ["Fill in your broker details after signing up.", "Add the amount you want to invest to your broker account.", "Your investment starts reflecting in the Algova app."] },
      { title: "Relax", tagline: "Algorithms do the work", items: ["Algova takes care of your trades with research-backed algorithms.", "Get welcome coins to cover your first trade fees.", "Follow every trade, report and result in the app."] },
    ],
  },
  visual: {
    connect: "Connect broker",
    connectRows: ["Account created", "Broker selected", "Securely linked"],
    account: "Your broker account",
    funds: "Funds stay with your broker",
    reflected: "Invested amount reflected",
    synced: "Synced with Algova",
    today: "Today",
    live: "Live",
    report: "Daily report ready",
  },
  strip: { text: "Three steps. Start with step zero: the waitlist.", sub: "We'll guide you through connecting your broker." },
  pipeline: {
    title: "Behind the Scenes",
    subtitle: "What happens every trading day",
    items: [
      ["Market data", "Live prices are streamed from multiple data providers into Algova's trading engine."],
      ["Signal generation", "Research-backed algorithms scan the data for opportunities that match backtested rules."],
      ["Risk checks", "Every potential trade passes position-size and risk-limit checks before an order is allowed."],
      ["Execution & reporting", "Orders are placed through your broker's API in fractions of a second and recorded in your reports."],
    ] as [string, string][],
  },
  glow: { title: "Let the engine work for you", text: "Join the waitlist and get early access to Algova's automated trading." },
  needs: {
    title: "What You Need",
    subtitle: "Everything required to get started",
    items: [
      ["An Android smartphone", "To install the Algova app and follow your trades."],
      ["A demat & trading account", "With a supported stock broker, with KYC completed."],
      ["Investment capital", "Added to your own broker account; you decide how much."],
      ["A few minutes", "Sign up, connect your broker, and Algova takes it from there."],
    ] as [string, string][],
  },
  tiles: "Have everything? Join now",
  ethics: {
    title: "Our Work Ethics",
    subtitle: "At Algova, work ethics are our utmost priority.",
    research: {
      title: "Our Research Philosophy",
      items: [
        ["Fundamentals", "Deep study of the company profile."],
        ["Technical Charts", "Analysis to find the right time to buy and sell a particular stock."],
        ["Team", "A team that values your profitability over everything else."],
      ] as [string, string][],
    },
    performance: {
      title: "High Performance Research",
      paras: [
        "Every strategy must meet strict standards before it trades: testing on historical data, shadow trading in live markets, and regular reviews.",
        "Strategies that stop performing as expected are refined or retired.",
      ],
    },
    transparency: {
      title: "Utmost Transparency",
      paras: [
        "We believe that maintaining transparent numbers will foster trust and confidence in our organization.",
        "Given the volatile nature of the stock market, we are committed to keeping our customers informed about all market fluctuations.",
      ],
    },
  },
  faq: {
    title: "FAQ",
    subtitle: "Questions about getting started",
    items: [
      ["Which device do I need?", "The Algova app is available for Android smartphones. You'll also need an active demat and trading account with a supported stock broker."],
      ["Does Algova hold my money?", "No. You invest by adding funds to your own broker account. Algova only places trades through your broker; your money never moves to Algova."],
      ["Can I stop trading at any time?", "Yes. You stay in control of your broker account and can pause Algova or withdraw funds through your broker whenever you choose, subject to your broker's settlement rules."],
      ["How will I know what Algova is doing?", "Every trade appears in the app, along with the active strategy and your performance. You also get daily, weekly and monthly reports."],
    ] as QA[],
  },
};

const hi: typeof en = {
  hero: { title: "Algova कैसे काम करता है?", subtitle: "आपका पैसा आपके अपने ब्रोकर अकाउंट में रहता है, और Algova आपके लिए ट्रेड करता है।" },
  steps: {
    title: "यह कैसे काम करता है?",
    subtitle: "साइन-अप से तनाव-मुक्त ट्रेडिंग तक तीन कदम",
    tablist: "कदम",
    of: (i: number, n: number) => `कदम ${i} / ${n}`,
    items: [
      { title: "जुड़ें", tagline: "कुछ ही मिनटों में सेटअप", items: ["Algova का Android ऐप डाउनलोड करें।", "साइन अप करके अपना अकाउंट बनाएँ।", "अपना स्टॉक ब्रोकर अकाउंट Algova से सुरक्षित रूप से जोड़ें।"] },
      { title: "निवेश करें", tagline: "आपका पैसा आपके ब्रोकर के पास रहता है", items: ["साइन अप के बाद अपने ब्रोकर की जानकारी भरें।", "जितनी राशि निवेश करनी है, उसे अपने ब्रोकर अकाउंट में जोड़ें।", "आपका निवेश Algova ऐप में दिखने लगता है।"] },
      { title: "आराम करें", tagline: "काम एल्गोरिदम करते हैं", items: ["Algova रिसर्च-आधारित एल्गोरिदम से आपके ट्रेड संभालता है।", "शुरुआती ट्रेड शुल्क के लिए वेलकम कॉइन पाएँ।", "ऐप में हर ट्रेड, रिपोर्ट और नतीजा देखें।"] },
    ],
  },
  visual: {
    connect: "ब्रोकर जोड़ें",
    connectRows: ["अकाउंट बन गया", "ब्रोकर चुना गया", "सुरक्षित रूप से जुड़ा"],
    account: "आपका ब्रोकर अकाउंट",
    funds: "फंड आपके ब्रोकर के पास रहते हैं",
    reflected: "निवेश की राशि दिख रही है",
    synced: "Algova से सिंक हुआ",
    today: "आज",
    live: "लाइव",
    report: "दैनिक रिपोर्ट तैयार",
  },
  strip: { text: "तीन कदम। शुरुआत कदम शून्य से: वेटलिस्ट।", sub: "ब्रोकर जोड़ने में हम आपकी मदद करेंगे।" },
  pipeline: {
    title: "पर्दे के पीछे",
    subtitle: "हर ट्रेडिंग दिन क्या होता है",
    items: [
      ["मार्केट डेटा", "कई डेटा प्रोवाइडर्स से लाइव कीमतें Algova के ट्रेडिंग इंजन में आती हैं।"],
      ["सिग्नल बनाना", "रिसर्च-आधारित एल्गोरिदम डेटा में ऐसे अवसर खोजते हैं जो बैकटेस्ट किए गए नियमों से मेल खाते हों।"],
      ["जोखिम जाँच", "ऑर्डर की अनुमति से पहले हर संभावित ट्रेड पोज़िशन-साइज़ और जोखिम-सीमा की जाँच से गुज़रता है।"],
      ["एक्ज़ीक्यूशन और रिपोर्टिंग", "ऑर्डर आपके ब्रोकर के API से सेकंड के छोटे हिस्से में होते हैं और आपकी रिपोर्ट में दर्ज होते हैं।"],
    ],
  },
  glow: { title: "इंजन को आपके लिए काम करने दें", text: "वेटलिस्ट जॉइन करें और Algova की ऑटोमेटेड ट्रेडिंग का अर्ली एक्सेस पाएँ।" },
  needs: {
    title: "आपको क्या चाहिए",
    subtitle: "शुरू करने के लिए ज़रूरी सब कुछ",
    items: [
      ["एक Android स्मार्टफ़ोन", "Algova ऐप इंस्टॉल करने और अपने ट्रेड देखने के लिए।"],
      ["एक डीमैट और ट्रेडिंग अकाउंट", "किसी सपोर्टेड स्टॉक ब्रोकर के साथ, KYC पूरा हो।"],
      ["निवेश की पूँजी", "आपके अपने ब्रोकर अकाउंट में; कितनी, यह आप तय करते हैं।"],
      ["कुछ मिनट", "साइन अप करें, अपना ब्रोकर जोड़ें, आगे का काम Algova संभालता है।"],
    ],
  },
  tiles: "सब कुछ तैयार है? अभी जॉइन करें",
  ethics: {
    title: "हमारी कार्य-नीति",
    subtitle: "Algova में कार्य-नीति हमारी सबसे बड़ी प्राथमिकता है।",
    research: {
      title: "हमारी रिसर्च फ़िलॉसफ़ी",
      items: [
        ["फंडामेंटल्स", "कंपनी की प्रोफ़ाइल का गहन अध्ययन।"],
        ["टेक्निकल चार्ट", "किसी स्टॉक को खरीदने और बेचने का सही समय खोजने के लिए विश्लेषण।"],
        ["टीम", "एक ऐसी टीम जो आपके मुनाफ़े को सबसे ऊपर रखती है।"],
      ],
    },
    performance: {
      title: "हाई परफ़ॉर्मेंस रिसर्च",
      paras: [
        "हर स्ट्रैटेजी को ट्रेड करने से पहले कड़े मानकों पर खरा उतरना होता है: पुराने डेटा पर टेस्ट, लाइव बाज़ार में शैडो ट्रेडिंग और नियमित समीक्षा।",
        "जो स्ट्रैटेजी उम्मीद के मुताबिक प्रदर्शन नहीं करतीं, उन्हें सुधारा या बंद किया जाता है।",
      ],
    },
    transparency: {
      title: "पूरी पारदर्शिता",
      paras: [
        "हमारा मानना है कि पारदर्शी आँकड़े रखने से हमारे संगठन पर भरोसा और विश्वास बढ़ता है।",
        "शेयर बाज़ार के उतार-चढ़ाव भरे स्वभाव को देखते हुए, हम अपने ग्राहकों को बाज़ार के हर उतार-चढ़ाव की जानकारी देने के लिए प्रतिबद्ध हैं।",
      ],
    },
  },
  faq: {
    title: "सामान्य प्रश्न",
    subtitle: "शुरुआत से जुड़े सवाल",
    items: [
      ["मुझे कौन-सा डिवाइस चाहिए?", "Algova ऐप Android स्मार्टफ़ोन के लिए उपलब्ध है। आपके पास किसी सपोर्टेड स्टॉक ब्रोकर के साथ एक सक्रिय डीमैट और ट्रेडिंग अकाउंट भी होना चाहिए।"],
      ["क्या Algova मेरा पैसा अपने पास रखता है?", "नहीं। आप अपने ब्रोकर अकाउंट में फंड जोड़कर निवेश करते हैं। Algova सिर्फ़ आपके ब्रोकर के ज़रिए ट्रेड करता है; आपका पैसा कभी Algova के पास नहीं जाता।"],
      ["क्या मैं कभी भी ट्रेडिंग रोक सकता हूँ?", "हाँ। आपके ब्रोकर अकाउंट का नियंत्रण आपके पास रहता है। आप जब चाहें Algova को रोक सकते हैं या अपने ब्रोकर के ज़रिए फंड निकाल सकते हैं, ब्रोकर के सेटलमेंट नियमों के अनुसार।"],
      ["मुझे कैसे पता चलेगा कि Algova क्या कर रहा है?", "हर ट्रेड ऐप में दिखता है, साथ ही सक्रिय स्ट्रैटेजी और आपका प्रदर्शन भी। आपको दैनिक, साप्ताहिक और मासिक रिपोर्ट भी मिलती हैं।"],
    ],
  },
};

const mr: typeof en = {
  hero: { title: "Algova कसे काम करते?", subtitle: "तुमचे पैसे तुमच्याच ब्रोकर अकाउंटमध्ये राहतात, आणि Algova तुमच्यासाठी ट्रेड करते." },
  steps: {
    title: "हे कसे काम करते?",
    subtitle: "साइन-अपपासून तणावमुक्त ट्रेडिंगपर्यंत तीन टप्पे",
    tablist: "टप्पे",
    of: (i: number, n: number) => `टप्पा ${i} / ${n}`,
    items: [
      { title: "जोडा", tagline: "काही मिनिटांत सेटअप", items: ["Algova चे Android ॲप डाउनलोड करा.", "साइन अप करून तुमचे अकाउंट तयार करा.", "तुमचे स्टॉक ब्रोकर अकाउंट Algova शी सुरक्षितपणे जोडा."] },
      { title: "गुंतवा", tagline: "तुमचे पैसे तुमच्या ब्रोकरकडेच राहतात", items: ["साइन अप केल्यानंतर तुमच्या ब्रोकरची माहिती भरा.", "जितकी रक्कम गुंतवायची आहे ती तुमच्या ब्रोकर अकाउंटमध्ये जमा करा.", "तुमची गुंतवणूक Algova ॲपमध्ये दिसू लागते."] },
      { title: "निश्चिंत राहा", tagline: "काम अल्गोरिदम करतात", items: ["Algova संशोधनावर आधारित अल्गोरिदमने तुमचे ट्रेड सांभाळते.", "सुरुवातीच्या ट्रेड शुल्कासाठी वेलकम कॉइन मिळवा.", "ॲपमध्ये प्रत्येक ट्रेड, रिपोर्ट आणि निकाल पाहा."] },
    ],
  },
  visual: {
    connect: "ब्रोकर जोडा",
    connectRows: ["अकाउंट तयार झाले", "ब्रोकर निवडला", "सुरक्षितपणे जोडले"],
    account: "तुमचे ब्रोकर अकाउंट",
    funds: "फंड तुमच्या ब्रोकरकडेच राहतात",
    reflected: "गुंतवलेली रक्कम दिसत आहे",
    synced: "Algova शी सिंक झाले",
    today: "आज",
    live: "लाइव्ह",
    report: "दैनिक रिपोर्ट तयार",
  },
  strip: { text: "तीन टप्पे. सुरुवात शून्याव्या टप्प्याने: वेटलिस्ट.", sub: "ब्रोकर जोडण्यासाठी आम्ही तुम्हाला मार्गदर्शन करू." },
  pipeline: {
    title: "पडद्यामागे",
    subtitle: "प्रत्येक ट्रेडिंग दिवशी काय घडते",
    items: [
      ["मार्केट डेटा", "अनेक डेटा प्रोव्हायडर्सकडून लाइव्ह किमती Algova च्या ट्रेडिंग इंजिनमध्ये येतात."],
      ["सिग्नल तयार करणे", "संशोधनावर आधारित अल्गोरिदम डेटामध्ये बॅकटेस्ट केलेल्या नियमांशी जुळणाऱ्या संधी शोधतात."],
      ["जोखीम तपासणी", "ऑर्डरला परवानगी देण्यापूर्वी प्रत्येक संभाव्य ट्रेड पोझिशन-साइझ आणि जोखीम-मर्यादेच्या तपासणीतून जातो."],
      ["एक्झिक्युशन आणि रिपोर्टिंग", "ऑर्डर तुमच्या ब्रोकरच्या API मार्फत सेकंदाच्या अंशात होतात आणि तुमच्या रिपोर्टमध्ये नोंदवल्या जातात."],
    ],
  },
  glow: { title: "इंजिनला तुमच्यासाठी काम करू द्या", text: "वेटलिस्टमध्ये सामील व्हा आणि Algova च्या ऑटोमेटेड ट्रेडिंगचा अर्ली ॲक्सेस मिळवा." },
  needs: {
    title: "तुम्हाला काय लागेल",
    subtitle: "सुरुवात करण्यासाठी आवश्यक सर्व काही",
    items: [
      ["एक Android स्मार्टफोन", "Algova ॲप इन्स्टॉल करण्यासाठी आणि तुमचे ट्रेड पाहण्यासाठी."],
      ["डीमॅट आणि ट्रेडिंग अकाउंट", "सपोर्टेड स्टॉक ब्रोकरकडे, KYC पूर्ण झालेले."],
      ["गुंतवणुकीचे भांडवल", "तुमच्याच ब्रोकर अकाउंटमध्ये; किती ते तुम्ही ठरवता."],
      ["काही मिनिटे", "साइन अप करा, तुमचा ब्रोकर जोडा, पुढचे काम Algova सांभाळते."],
    ],
  },
  tiles: "सर्व काही तयार आहे? आताच सामील व्हा",
  ethics: {
    title: "आमची कार्यनीती",
    subtitle: "Algova मध्ये कार्यनीती हे आमचे सर्वोच्च प्राधान्य आहे.",
    research: {
      title: "आमचे रिसर्च तत्त्वज्ञान",
      items: [
        ["फंडामेंटल्स", "कंपनीच्या प्रोफाइलचा सखोल अभ्यास."],
        ["टेक्निकल चार्ट", "एखादा स्टॉक खरेदी आणि विक्री करण्याची योग्य वेळ शोधण्यासाठी विश्लेषण."],
        ["टीम", "तुमच्या नफ्याला सर्वात जास्त महत्त्व देणारी टीम."],
      ],
    },
    performance: {
      title: "हाय परफॉर्मन्स रिसर्च",
      paras: [
        "प्रत्येक स्ट्रॅटेजीला ट्रेड करण्यापूर्वी काटेकोर मानकांवर खरे उतरावे लागते: जुन्या डेटावर चाचणी, लाइव्ह बाजारात शॅडो ट्रेडिंग आणि नियमित आढावा.",
        "अपेक्षेप्रमाणे कामगिरी न करणाऱ्या स्ट्रॅटेजी सुधारल्या जातात किंवा बंद केल्या जातात.",
      ],
    },
    transparency: {
      title: "संपूर्ण पारदर्शकता",
      paras: [
        "पारदर्शक आकडे ठेवल्याने आमच्या संस्थेवरील विश्वास आणि खात्री वाढते, असे आम्ही मानतो.",
        "शेअर बाजाराचे अस्थिर स्वरूप लक्षात घेता, आम्ही आमच्या ग्राहकांना बाजारातील सर्व चढ-उतारांची माहिती देण्यास कटिबद्ध आहोत.",
      ],
    },
  },
  faq: {
    title: "वारंवार विचारले जाणारे प्रश्न",
    subtitle: "सुरुवातीबद्दलचे प्रश्न",
    items: [
      ["मला कोणते डिव्हाइस लागेल?", "Algova ॲप Android स्मार्टफोनसाठी उपलब्ध आहे. तुमच्याकडे सपोर्टेड स्टॉक ब्रोकरकडे सक्रिय डीमॅट आणि ट्रेडिंग अकाउंटही असावे."],
      ["Algova माझे पैसे स्वतःकडे ठेवते का?", "नाही. तुम्ही तुमच्या ब्रोकर अकाउंटमध्ये फंड जमा करून गुंतवणूक करता. Algova फक्त तुमच्या ब्रोकरमार्फत ट्रेड करते; तुमचे पैसे कधीही Algova कडे जात नाहीत."],
      ["मी कधीही ट्रेडिंग थांबवू शकतो का?", "हो. तुमच्या ब्रोकर अकाउंटचे नियंत्रण तुमच्याकडेच राहते. तुम्हाला हवे तेव्हा Algova थांबवू शकता किंवा तुमच्या ब्रोकरमार्फत फंड काढू शकता, ब्रोकरच्या सेटलमेंट नियमांनुसार."],
      ["Algova काय करत आहे हे मला कसे कळेल?", "प्रत्येक ट्रेड ॲपमध्ये दिसतो, सोबत सक्रिय स्ट्रॅटेजी आणि तुमची कामगिरीही. तुम्हाला दैनिक, साप्ताहिक आणि मासिक रिपोर्टही मिळतात."],
    ],
  },
};

export default { en, hi, mr };
