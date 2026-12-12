// Pricing calculator. Numbers match the app (algova_webapp_api coins.py: fee(), welcome + broker coupons); change them there first.
// plans: same order as PLANS in components/FeeCalculator.tsx.

const en = {
  title: "Fee Calculator",
  subtitle: "Your fee in coins and rupees",
  plans: ["Individual", "Business", "MSME", "Education", "Non-profit"],
  profit: "Net profit per winning trade",
  invest: "Investment per trade",
  perTrade: "Per winning trade",
  welcome: "Free coins on joining",
  coins: (n: string) => `${n} coins`,
  trades_: (n: string) => `Covers ${n} winning trades`,
  welcomeNote: (n: number) => `${n} free coins on joining (welcome bonus + broker connection).`,
  note: "Losing trades are always free. 1 coin = ₹1.",
};

const hi: typeof en = {
  title: "शुल्क कैलकुलेटर",
  subtitle: "कॉइन और रुपये में आपका शुल्क",
  plans: ["व्यक्तिगत", "व्यवसाय", "MSME", "शिक्षा", "गैर-लाभकारी"],
  profit: "हर मुनाफ़े वाले ट्रेड पर शुद्ध मुनाफ़ा",
  invest: "हर ट्रेड में निवेश",
  perTrade: "हर मुनाफ़े वाले ट्रेड पर",
  welcome: "जुड़ने पर मुफ़्त कॉइन",
  coins: (n) => `${n} कॉइन`,
  trades_: (n) => `${n} मुनाफ़े वाले ट्रेड के लिए काफ़ी`,
  welcomeNote: (n) => `जुड़ने पर ${n} मुफ़्त कॉइन (वेलकम बोनस + ब्रोकर जोड़ना)।`,
  note: "घाटे वाले ट्रेड हमेशा मुफ़्त हैं। 1 कॉइन = ₹1।",
};

const mr: typeof en = {
  title: "शुल्क कॅल्क्युलेटर",
  subtitle: "कॉइन आणि रुपयांमध्ये तुमचे शुल्क",
  plans: ["वैयक्तिक", "व्यवसाय", "MSME", "शिक्षण", "ना-नफा"],
  profit: "प्रत्येक नफ्याच्या ट्रेडवरील निव्वळ नफा",
  invest: "प्रत्येक ट्रेडमधील गुंतवणूक",
  perTrade: "प्रत्येक नफ्याच्या ट्रेडवर",
  welcome: "सामील झाल्यावर मोफत कॉइन",
  coins: (n) => `${n} कॉइन`,
  trades_: (n) => `${n} नफ्याच्या ट्रेडसाठी पुरेसे`,
  welcomeNote: (n) => `सामील झाल्यावर ${n} मोफत कॉइन (वेलकम बोनस + ब्रोकर जोडणे).`,
  note: "तोट्याचे ट्रेड नेहमी मोफत असतात. 1 कॉइन = ₹1.",
};

export default { en, hi, mr };
