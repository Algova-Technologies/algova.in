// Pricing page. Numbers match the app (algova_webapp_api coins.py: fees, welcome / broker coupons, check-in, referral
// milestones); change them there first.

const en = {
  hero: { title: "Pricing", subtitle: "Clear, coin-based pricing for individuals and businesses." },
  plans: { title: "Trade Fees", subtitle: "Paid in coins: 1 coin = ₹1" },
  individual: {
    title: "Individual Account",
    rate: "1 coin for every ₹100 of net profit on a trade",
    example: "Example: ₹750 net profit = 7 coins.",
    note: "Net profit is the trade's profit after brokerage and charges.",
  },
  business: {
    title: "Business Account",
    intro: "A flat fee per profitable trade, by the trade's investment:",
    tiers: [["Up to ₹25,000", "10 coins"], ["₹25,001 to ₹50,000", "20 coins"], ["Above ₹50,000", "50 coins"]] as [string, string][],
    ngo: ["NGO accounts, any investment", "4 coins"] as [string, string],
    note: "Investment = the trade's entry price × quantity.",
    advantagesTitle: "Business advantages",
    advantages: [
      ["Losing trades are never charged", "A business pays only for its profitable trades."],
      ["Business referrals", "Bring your employees and other individuals on board with your business's referral code. Your business earns up to 365 coins for each person who joins and trades."],
    ] as [string, string][],
  },
  coins: {
    title: "How Coins Work",
    subtitle: "What coins are for, and every way to get them",
    items: [
      ["What coins are", "Coins are Algova's in-app credit: 1 coin = ₹1. Trade fees are paid in coins."],
      ["How fees are paid", "Fees are taken from your coin balance automatically. If it's short, the fee waits and is taken once coins arrive. Trading pauses if more than 100 coins of fees are pending, and resumes once they're paid."],
      ["Earn coins", "Welcome bonus: 200 coins for individuals and 50 for businesses, plus 50 coins for connecting your broker. Claim 5 coins every day with the daily check-in."],
      ["Referrals", "Earn coins at every step a person who joins with your referral code takes, up to 365 coins per person:"],
      ["Coupons", "Enter a coupon code on the app's Coupons screen to add coins instantly. Each coupon shows its terms, such as validity and who can use it."],
      ["Transfer coins", "Individuals can send coins to another individual by user code: up to half their balance, once their trade fees are paid. Business accounts can't send or receive transfers."],
      ["Buy coins", "Coming soon in the app: 1 coin = ₹1, prices include 18% GST."],
    ] as [string, string][],
    referral: [["Signs up", 5], ["Connects broker", 10], ["1st trade", 20], ["50 trades", 30], ["100 trades", 40], ["250 trades", 50],
      ["500 trades", 60], ["₹50,000 traded", 70], ["₹1,00,000 traded", 80]] as [string, number][],
    unlock: "Connect your broker in the app to unlock coins, coupons, referrals and transfers.",
  },
  strip: { text: "Know the price before you start.", sub: "Join the waitlist and get your welcome coins when your spot opens." },
};

const hi: typeof en = {
  hero: { title: "कीमतें", subtitle: "व्यक्तियों और व्यवसायों के लिए साफ़, कॉइन-आधारित कीमतें।" },
  plans: { title: "ट्रेड शुल्क", subtitle: "कॉइन में भुगतान: 1 कॉइन = ₹1" },
  individual: {
    title: "व्यक्तिगत खाता",
    rate: "ट्रेड के हर ₹100 शुद्ध मुनाफ़े पर 1 कॉइन",
    example: "उदाहरण: ₹750 शुद्ध मुनाफ़ा = 7 कॉइन।",
    note: "शुद्ध मुनाफ़ा यानी ब्रोकरेज और चार्ज के बाद ट्रेड का मुनाफ़ा।",
  },
  business: {
    title: "व्यवसाय खाता",
    intro: "हर मुनाफ़े वाले ट्रेड पर, ट्रेड के निवेश के अनुसार तय शुल्क:",
    tiers: [["₹25,000 तक", "10 कॉइन"], ["₹25,001 से ₹50,000", "20 कॉइन"], ["₹50,000 से ज़्यादा", "50 कॉइन"]],
    ngo: ["NGO खाते, कोई भी निवेश", "4 कॉइन"],
    note: "निवेश = ट्रेड की एंट्री कीमत × मात्रा।",
    advantagesTitle: "व्यवसाय खाते के फ़ायदे",
    advantages: [
      ["घाटे वाले ट्रेड पर कभी शुल्क नहीं", "व्यवसाय सिर्फ़ अपने मुनाफ़े वाले ट्रेड के लिए भुगतान करता है।"],
      ["व्यवसाय रेफ़रल", "अपने व्यवसाय के रेफ़रल कोड से अपने कर्मचारियों और दूसरे लोगों को जोड़ें। जुड़कर ट्रेड करने वाले हर व्यक्ति पर आपका व्यवसाय 365 कॉइन तक कमाता है।"],
    ],
  },
  coins: {
    title: "कॉइन कैसे काम करते हैं",
    subtitle: "कॉइन किस काम आते हैं, और उन्हें पाने के सभी तरीके",
    items: [
      ["कॉइन क्या हैं", "कॉइन Algova का इन-ऐप क्रेडिट है: 1 कॉइन = ₹1। ट्रेड शुल्क कॉइन में दिया जाता है।"],
      ["शुल्क कैसे कटता है", "शुल्क आपके कॉइन बैलेंस से अपने आप कटता है। बैलेंस कम हो तो शुल्क रुका रहता है और कॉइन आते ही कट जाता है। 100 से ज़्यादा कॉइन का शुल्क बाकी हो तो ट्रेडिंग रुक जाती है, और चुकाते ही फिर शुरू हो जाती है।"],
      ["कॉइन कमाएँ", "वेलकम बोनस: व्यक्तियों को 200 कॉइन और व्यवसायों को 50 कॉइन, साथ में ब्रोकर जोड़ने पर 50 कॉइन। डेली चेक-इन से हर दिन 5 कॉइन लें।"],
      ["रेफ़रल", "आपके रेफ़रल कोड से जुड़ने वाला व्यक्ति जो भी कदम उठाए, हर कदम पर कॉइन कमाएँ, हर व्यक्ति पर 365 कॉइन तक:"],
      ["कूपन", "ऐप की कूपन स्क्रीन पर कूपन कोड डालें और तुरंत कॉइन पाएँ। हर कूपन पर उसकी शर्तें दिखती हैं, जैसे वैधता और कौन इस्तेमाल कर सकता है।"],
      ["कॉइन ट्रांसफ़र करें", "व्यक्ति यूज़र कोड से दूसरे व्यक्ति को कॉइन भेज सकते हैं: अपने बैलेंस के आधे तक, ट्रेड शुल्क चुकाने के बाद। व्यवसाय खाते ट्रांसफ़र भेज या पा नहीं सकते।"],
      ["कॉइन खरीदें", "ऐप में जल्द आ रहा है: 1 कॉइन = ₹1, कीमतों में 18% GST शामिल।"],
    ],
    referral: [["साइन अप करे", 5], ["ब्रोकर जोड़े", 10], ["पहला ट्रेड", 20], ["50 ट्रेड", 30], ["100 ट्रेड", 40], ["250 ट्रेड", 50],
      ["500 ट्रेड", 60], ["₹50,000 का ट्रेड", 70], ["₹1,00,000 का ट्रेड", 80]],
    unlock: "कॉइन, कूपन, रेफ़रल और ट्रांसफ़र शुरू करने के लिए ऐप में अपना ब्रोकर जोड़ें।",
  },
  strip: { text: "शुरू करने से पहले कीमत जानें।", sub: "वेटलिस्ट जॉइन करें और जगह खुलते ही अपने वेलकम कॉइन पाएँ।" },
};

const mr: typeof en = {
  hero: { title: "किंमती", subtitle: "व्यक्ती आणि व्यवसायांसाठी स्पष्ट, कॉइनवर आधारित किंमती." },
  plans: { title: "ट्रेड शुल्क", subtitle: "कॉइनमध्ये पेमेंट: 1 कॉइन = ₹1" },
  individual: {
    title: "वैयक्तिक खाते",
    rate: "ट्रेडच्या प्रत्येक ₹100 निव्वळ नफ्यावर 1 कॉइन",
    example: "उदाहरण: ₹750 निव्वळ नफा = 7 कॉइन.",
    note: "निव्वळ नफा म्हणजे ब्रोकरेज आणि शुल्कानंतरचा ट्रेडचा नफा.",
  },
  business: {
    title: "व्यवसाय खाते",
    intro: "प्रत्येक नफ्याच्या ट्रेडवर, ट्रेडच्या गुंतवणुकीनुसार ठराविक शुल्क:",
    tiers: [["₹25,000 पर्यंत", "10 कॉइन"], ["₹25,001 ते ₹50,000", "20 कॉइन"], ["₹50,000 पेक्षा जास्त", "50 कॉइन"]],
    ngo: ["NGO खाती, कोणतीही गुंतवणूक", "4 कॉइन"],
    note: "गुंतवणूक = ट्रेडची एंट्री किंमत × संख्या.",
    advantagesTitle: "व्यवसाय खात्याचे फायदे",
    advantages: [
      ["तोट्याच्या ट्रेडवर कधीही शुल्क नाही", "व्यवसाय फक्त त्याच्या नफ्याच्या ट्रेडसाठी पैसे देतो."],
      ["व्यवसाय रेफरल", "तुमच्या व्यवसायाच्या रेफरल कोडने तुमचे कर्मचारी आणि इतर लोक जोडा. सामील होऊन ट्रेड करणाऱ्या प्रत्येक व्यक्तीमागे तुमचा व्यवसाय 365 कॉइनपर्यंत कमावतो."],
    ],
  },
  coins: {
    title: "कॉइन कसे काम करतात",
    subtitle: "कॉइन कशासाठी आहेत, आणि ते मिळवण्याचे सर्व मार्ग",
    items: [
      ["कॉइन म्हणजे काय", "कॉइन हे Algova चे इन-ॲप क्रेडिट आहे: 1 कॉइन = ₹1. ट्रेड शुल्क कॉइनमध्ये दिले जाते."],
      ["शुल्क कसे भरले जाते", "शुल्क तुमच्या कॉइन शिलकीतून आपोआप कापले जाते. शिल्लक कमी असल्यास शुल्क थांबते आणि कॉइन आल्यावर कापले जाते. 100 पेक्षा जास्त कॉइनचे शुल्क बाकी असल्यास ट्रेडिंग थांबते, आणि भरल्यावर पुन्हा सुरू होते."],
      ["कॉइन कमवा", "वेलकम बोनस: व्यक्तींना 200 कॉइन आणि व्यवसायांना 50 कॉइन, सोबत ब्रोकर जोडल्यावर 50 कॉइन. डेली चेक-इनने दररोज 5 कॉइन मिळवा."],
      ["रेफरल", "तुमच्या रेफरल कोडने सामील झालेली व्यक्ती जे पाऊल उचलेल त्या प्रत्येक पावलावर कॉइन कमवा, प्रत्येक व्यक्तीमागे 365 कॉइनपर्यंत:"],
      ["कूपन", "ॲपच्या कूपन स्क्रीनवर कूपन कोड टाका आणि लगेच कॉइन मिळवा. प्रत्येक कूपनवर त्याच्या अटी दिसतात, जसे वैधता आणि कोण वापरू शकतो."],
      ["कॉइन ट्रान्सफर करा", "व्यक्ती युजर कोडने दुसऱ्या व्यक्तीला कॉइन पाठवू शकतात: त्यांच्या शिलकीच्या अर्ध्यापर्यंत, ट्रेड शुल्क भरल्यानंतर. व्यवसाय खाती ट्रान्सफर पाठवू किंवा घेऊ शकत नाहीत."],
      ["कॉइन खरेदी करा", "ॲपमध्ये लवकरच: 1 कॉइन = ₹1, किंमतींमध्ये 18% GST समाविष्ट."],
    ],
    referral: [["साइन अप करताच", 5], ["ब्रोकर जोडताच", 10], ["पहिला ट्रेड", 20], ["50 ट्रेड", 30], ["100 ट्रेड", 40], ["250 ट्रेड", 50],
      ["500 ट्रेड", 60], ["₹50,000 चा ट्रेड", 70], ["₹1,00,000 चा ट्रेड", 80]],
    unlock: "कॉइन, कूपन, रेफरल आणि ट्रान्सफर सुरू करण्यासाठी ॲपमध्ये तुमचा ब्रोकर जोडा.",
  },
  strip: { text: "सुरू करण्यापूर्वी किंमत जाणून घ्या.", sub: "वेटलिस्टमध्ये सामील व्हा आणि जागा उघडताच तुमचे वेलकम कॉइन मिळवा." },
};

export default { en, hi, mr };
