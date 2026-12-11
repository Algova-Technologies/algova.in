// Individual and Business plan cards, shared by the home and pricing pages. Numbers match the app
// (algova_webapp_api coins.py: fee(), BUSINESS_FEES, NONPROFIT_FEE, welcome / broker coupons, check-in, referrals); change them there first.
// Features: same order as the icons in components/PlanCards.tsx.

const en = {
  coin: "1 coin = ₹1",
  individual: {
    title: "Individual",
    tag: "For personal trading",
    price: "1 coin",
    per: "per ₹100 net profit",
    calc: "Try it: net profit on a trade",
    result: (coins: number) => (coins ? `You pay ${coins} coin${coins > 1 ? "s" : ""}` : "You pay nothing"),
    note: "Net profit = profit after brokerage and charges. Under ₹100 is free.",
    features: [
      "Losing trades are free",
      "200 welcome coins + 50 for connecting your broker",
      "5 free coins every day with check-in",
      "Earn up to 365 coins per referral",
      "Send coins to friends",
      "Daily, weekly & monthly reports",
      "Chat support",
    ],
  },
  business: {
    title: "Business",
    tag: "For companies, firms & non-profits",
    price: "10–50 coins",
    per: "per profitable trade",
    calc: "Try it: investment in a trade",
    tiers: ["Up to ₹25,000", "₹25,001 – ₹50,000", "Above ₹50,000"],
    coins: (n: number) => `${n} coins`,
    ngo: "Non-profits (NGO, trust, temple, school, college), any investment",
    note: "Investment = entry price × quantity.",
    features: [
      "Losing trades are free",
      "Flat, predictable fee per trade",
      "Non-profits pay just 4 coins per trade",
      "50 welcome coins + 50 for connecting your broker",
      "Earn up to 365 coins per employee you refer",
      "Daily, weekly & monthly reports",
      "Live chat support",
    ],
  },
};

const hi: typeof en = {
  coin: "1 कॉइन = ₹1",
  individual: {
    title: "व्यक्तिगत",
    tag: "निजी ट्रेडिंग के लिए",
    price: "1 कॉइन",
    per: "हर ₹100 शुद्ध मुनाफ़े पर",
    calc: "आज़माएँ: एक ट्रेड पर शुद्ध मुनाफ़ा",
    result: (coins: number) => (coins ? `आप ${coins} कॉइन देंगे` : "आपको कुछ नहीं देना"),
    note: "शुद्ध मुनाफ़ा = ब्रोकरेज और चार्ज के बाद का मुनाफ़ा। ₹100 से कम पर शुल्क नहीं।",
    features: [
      "घाटे वाले ट्रेड मुफ़्त",
      "200 वेलकम कॉइन + ब्रोकर जोड़ने पर 50",
      "चेक-इन से हर दिन 5 मुफ़्त कॉइन",
      "हर रेफ़रल पर 365 कॉइन तक कमाएँ",
      "दोस्तों को कॉइन भेजें",
      "दैनिक, साप्ताहिक और मासिक रिपोर्ट",
      "चैट सपोर्ट",
    ],
  },
  business: {
    title: "व्यवसाय",
    tag: "कंपनियों, फ़र्म और गैर-लाभकारी संस्थाओं के लिए",
    price: "10–50 कॉइन",
    per: "हर मुनाफ़े वाले ट्रेड पर",
    calc: "आज़माएँ: एक ट्रेड में निवेश",
    tiers: ["₹25,000 तक", "₹25,001 – ₹50,000", "₹50,000 से ज़्यादा"],
    coins: (n: number) => `${n} कॉइन`,
    ngo: "गैर-लाभकारी (NGO, ट्रस्ट, मंदिर, स्कूल, कॉलेज), कोई भी निवेश",
    note: "निवेश = एंट्री कीमत × मात्रा।",
    features: [
      "घाटे वाले ट्रेड मुफ़्त",
      "हर ट्रेड पर तय, पहले से पता शुल्क",
      "गैर-लाभकारी संस्थाएं हर ट्रेड पर सिर्फ़ 4 कॉइन देती हैं",
      "50 वेलकम कॉइन + ब्रोकर जोड़ने पर 50",
      "हर रेफ़र किए कर्मचारी पर 365 कॉइन तक कमाएँ",
      "दैनिक, साप्ताहिक और मासिक रिपोर्ट",
      "लाइव चैट सपोर्ट",
    ],
  },
};

const mr: typeof en = {
  coin: "1 कॉइन = ₹1",
  individual: {
    title: "वैयक्तिक",
    tag: "स्वतःच्या ट्रेडिंगसाठी",
    price: "1 कॉइन",
    per: "प्रत्येक ₹100 निव्वळ नफ्यावर",
    calc: "करून पाहा: एका ट्रेडवरील निव्वळ नफा",
    result: (coins: number) => (coins ? `तुम्ही ${coins} कॉइन द्याल` : "तुम्हाला काहीही द्यायचे नाही"),
    note: "निव्वळ नफा = ब्रोकरेज आणि चार्जेसनंतरचा नफा. ₹100 पेक्षा कमी असल्यास शुल्क नाही.",
    features: [
      "तोट्याचे ट्रेड मोफत",
      "200 वेलकम कॉइन + ब्रोकर जोडल्यावर 50",
      "चेक-इनने दररोज 5 मोफत कॉइन",
      "प्रत्येक रेफरलवर 365 कॉइनपर्यंत कमवा",
      "मित्रांना कॉइन पाठवा",
      "दैनिक, साप्ताहिक आणि मासिक रिपोर्ट",
      "चॅट सपोर्ट",
    ],
  },
  business: {
    title: "व्यवसाय",
    tag: "कंपन्या, फर्म आणि ना-नफा संस्थांसाठी",
    price: "10–50 कॉइन",
    per: "प्रत्येक नफ्याच्या ट्रेडवर",
    calc: "करून पाहा: एका ट्रेडमधील गुंतवणूक",
    tiers: ["₹25,000 पर्यंत", "₹25,001 – ₹50,000", "₹50,000 पेक्षा जास्त"],
    coins: (n: number) => `${n} कॉइन`,
    ngo: "ना-नफा संस्था (NGO, ट्रस्ट, मंदिर, शाळा, महाविद्यालय), कोणतीही गुंतवणूक",
    note: "गुंतवणूक = एंट्री किंमत × प्रमाण.",
    features: [
      "तोट्याचे ट्रेड मोफत",
      "प्रत्येक ट्रेडवर ठराविक, आधीच माहीत शुल्क",
      "ना-नफा संस्था प्रत्येक ट्रेडवर फक्त 4 कॉइन देतात",
      "50 वेलकम कॉइन + ब्रोकर जोडल्यावर 50",
      "प्रत्येक रेफर केलेल्या कर्मचाऱ्यामागे 365 कॉइनपर्यंत कमवा",
      "दैनिक, साप्ताहिक आणि मासिक रिपोर्ट",
      "लाइव्ह चॅट सपोर्ट",
    ],
  },
};

export default { en, hi, mr };
