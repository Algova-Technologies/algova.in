import type { QA } from "../components/Faq";

type Group = { group: string; items: QA[] };

const en = {
  hero: { title: "FAQ's", subtitle: "Clear your doubts, let us help you with FAQ's." },
  strip: { text: "Skip the questions, join the waitlist.", sub: "Early members get free joining coins." },
  title: "F.A.Q",
  subtitle: "Frequently Asked Questions",
  topics: "FAQ topics",
  pricing: "See full pricing and how coins work →",
  more: ["Still have questions? Send us a message through our ", "Contact page", "."],
  glow: "All clear? Reserve your spot",
  groups: [
    {
      group: "About Algova",
      items: [
        ["What is Algova?", "Algova is an automated algo trading platform. You connect your stock broker account and Algova's research-backed algorithms place and manage trades on your behalf."],
        ["Do I need trading knowledge or programming skills?", "No. Algova researches, selects and runs the strategies for you. You decide how much to invest and can follow every trade in the app."],
        ["Where are my funds held?", "Your funds stay in your own broker account at all times. Algova does not hold or receive your money."],
        ["Can I withdraw my money at any time?", "Yes. Because your money is in your own broker account, you can withdraw it through your broker whenever you choose, subject to normal settlement rules."],
        ["Are profits guaranteed?", "No. All market investments carry risk and no trading system can guarantee profits. Algova focuses on disciplined risk management to manage that risk."],
        ["Which devices are supported?", "The Algova app is available for Android smartphones."],
      ],
    },
    {
      group: "Pricing & Coins",
      items: [
        ["What are coins?", "Coins are how you pay for trades on Algova. You only pay for profitable trades: losing trades are always free. How many coins a profitable trade costs depends on your account type."],
        ["What does a User Account cost?", "1 coin for every full ₹100 of net profit on a profitable trade. A trade with less than ₹100 profit, or a loss, costs nothing."],
        ["What does a Business Account cost?", "A flat fee per profitable trade, by the trade's investment (entry price × quantity): 10 coins up to ₹25,000, 20 coins up to ₹50,000 and 50 coins above ₹50,000. NGO accounts pay 4 coins per profitable trade, whatever the investment."],
        ["How do I get free coins?", "Join the waitlist. Waitlist members are first in line for our free joining coins and joining coupon."],
      ],
    },
    {
      group: "AlgoTrading FAQs",
      items: [
        ["What is algo trading?", "Algo trading is using computer programs to trade automatically based on predefined criteria."],
        ["How does algo trading work?", "It works by programming computers to follow a specific set of instructions for placing trades, aiming to achieve speed and efficiency."],
        ["Can anyone start algo trading?", "Yes. Building your own algorithms requires programming and market knowledge, but platforms like Algova let anyone use professionally built strategies without either."],
        ["Is algo trading expensive to start?", "Building your own setup can be, due to costs for technology, data and trading platforms. Algova removes those costs and lets you start with a small investment."],
        ["Do I need to be a programmer to do algo trading?", "Only if you build your own algorithms. With Algova, strategies are built and run for you, so no programming is needed."],
        ["Is algo trading only for big companies?", "No, individuals can also participate. Big companies often have more resources, and Algova aims to bring similar technology to individual investors."],
        ["Can algo trading guarantee profits?", "No, it cannot guarantee profits; there's always a risk in trading."],
        ["What's the difference between algo trading and manual trading?", "Algo trading uses computers to trade automatically, while manual trading involves human decision-making."],
        ["How fast is algo trading?", "It can execute orders in fractions of a second, much faster than manual trading."],
        ["Is algo trading legal?", "Yes, it's legal, but it must comply with financial regulations."],
      ],
    },
    {
      group: "Trading & Broker FAQs",
      items: [
        ["What is stock trading?", "Stock trading involves buying and selling shares of companies to make a profit."],
        ["What does a stock broker do?", "A stock broker acts as an intermediary, facilitating the buying and selling of stocks for clients."],
        ["What is an API in algo trading?", "An API allows algo trading systems to communicate directly with trading platforms for executing trades."],
        ["How do I choose a stock broker?", "Consider fees, trading platforms, customer service, and available investments when choosing a broker."],
        ["Can I trade stocks without a broker?", "In India, trading on stock exchanges requires a registered broker and a demat account."],
        ["What is the best time to trade stocks?", "Market openings and closings are typically the most volatile times, often considered the best for trading."],
        ["How much money do I need to start trading stocks?", "It varies by broker and strategy. With Algova's User Account, you can start with a small investment."],
        ["Are online stock brokers safe?", "Yes, if they are regulated by reputable financial authorities and have strong security measures."],
        ["Can algo trading be used by day traders?", "Yes, algo trading can be highly effective for day trading, executing rapid trades based on technical analysis."],
        ["What risks are involved in stock trading?", "Risks include losing money due to market volatility, lack of knowledge, or poor investment decisions."],
      ],
    },
    {
      group: "Security & Privacy",
      items: [
        ["Will Algova ask for my broker password or OTP?", "Never. Algova will never ask for your broker password, OTP, PIN or bank details."],
        ["How is my personal data used?", "We use your data to provide and improve our services and to contact you. Read our Privacy Policy for full details."],
        ["How do I report a security issue?", "Follow the responsible disclosure policy on our Contact page and report it privately using the contact form, with \"Security report\" as the topic."],
      ],
    },
  ] as Group[],
};

const hi: typeof en = {
  hero: { title: "सामान्य प्रश्न", subtitle: "अपनी शंकाएँ दूर करें, सामान्य प्रश्नों से हम आपकी मदद करेंगे।" },
  strip: { text: "सवाल छोड़ें, वेटलिस्ट जॉइन करें।", sub: "शुरुआती सदस्यों को फ्री जॉइनिंग कॉइन्स मिलते हैं।" },
  title: "सामान्य प्रश्न",
  subtitle: "अक्सर पूछे जाने वाले प्रश्न",
  topics: "प्रश्नों के विषय",
  pricing: "पूरी कीमतें और कॉइन कैसे काम करते हैं, देखें →",
  more: ["अब भी कोई सवाल है? हमारे ", "संपर्क पेज", " से हमें संदेश भेजें।"],
  glow: "सब साफ़ है? अपनी जगह रिज़र्व करें",
  groups: [
    {
      group: "Algova के बारे में",
      items: [
        ["Algova क्या है?", "Algova एक ऑटोमेटेड एल्गो ट्रेडिंग प्लेटफ़ॉर्म है। आप अपना स्टॉक ब्रोकर अकाउंट जोड़ते हैं और Algova के रिसर्च-आधारित एल्गोरिदम आपकी ओर से ट्रेड करते और संभालते हैं।"],
        ["क्या मुझे ट्रेडिंग ज्ञान या प्रोग्रामिंग कौशल चाहिए?", "नहीं। Algova आपके लिए स्ट्रैटेजी की रिसर्च, चुनाव और संचालन करता है। आप तय करते हैं कि कितना निवेश करना है और ऐप में हर ट्रेड देख सकते हैं।"],
        ["मेरे फंड कहाँ रखे जाते हैं?", "आपके फंड हमेशा आपके अपने ब्रोकर अकाउंट में रहते हैं। Algova आपका पैसा न रखता है, न लेता है।"],
        ["क्या मैं कभी भी अपना पैसा निकाल सकता हूँ?", "हाँ। आपका पैसा आपके अपने ब्रोकर अकाउंट में है, इसलिए आप सामान्य सेटलमेंट नियमों के अनुसार जब चाहें अपने ब्रोकर के ज़रिए उसे निकाल सकते हैं।"],
        ["क्या मुनाफ़े की गारंटी है?", "नहीं। बाज़ार के हर निवेश में जोखिम होता है और कोई भी ट्रेडिंग सिस्टम मुनाफ़े की गारंटी नहीं दे सकता। Algova इस जोखिम को संभालने के लिए अनुशासित जोखिम प्रबंधन पर ध्यान देता है।"],
        ["कौन-से डिवाइस सपोर्टेड हैं?", "Algova ऐप Android स्मार्टफ़ोन के लिए उपलब्ध है।"],
      ],
    },
    {
      group: "प्राइसिंग और कॉइन्स",
      items: [
        ["कॉइन्स क्या हैं?", "Algova पर ट्रेड का भुगतान कॉइन्स से होता है। आप सिर्फ़ मुनाफ़े वाले ट्रेड के लिए भुगतान करते हैं: घाटे वाले ट्रेड हमेशा मुफ़्त हैं। मुनाफ़े वाले ट्रेड पर कितने कॉइन्स लगेंगे, यह आपके अकाउंट के प्रकार पर निर्भर करता है।"],
        ["यूज़र अकाउंट की कीमत क्या है?", "मुनाफ़े वाले ट्रेड पर हर पूरे ₹100 शुद्ध मुनाफ़े के लिए 1 कॉइन। ₹100 से कम मुनाफ़े वाला ट्रेड या घाटे वाला ट्रेड मुफ़्त है।"],
        ["बिज़नेस अकाउंट की कीमत क्या है?", "हर मुनाफ़े वाले ट्रेड पर ट्रेड के निवेश (एंट्री कीमत × मात्रा) के अनुसार तय शुल्क: ₹25,000 तक 10 कॉइन्स, ₹50,000 तक 20 कॉइन्स और ₹50,000 से ज़्यादा पर 50 कॉइन्स। NGO अकाउंट हर मुनाफ़े वाले ट्रेड पर 4 कॉइन्स देते हैं, निवेश चाहे जितना हो।"],
        ["फ्री कॉइन्स कैसे मिलेंगे?", "वेटलिस्ट जॉइन करें। हमारे फ्री जॉइनिंग कॉइन्स और जॉइनिंग कूपन के लिए वेटलिस्ट सदस्य सबसे आगे होते हैं।"],
      ],
    },
    {
      group: "एल्गो ट्रेडिंग प्रश्न",
      items: [
        ["एल्गो ट्रेडिंग क्या है?", "एल्गो ट्रेडिंग का मतलब है पहले से तय मानदंडों के आधार पर कंप्यूटर प्रोग्राम से अपने-आप ट्रेड करना।"],
        ["एल्गो ट्रेडिंग कैसे काम करती है?", "इसमें कंप्यूटर को ट्रेड करने के लिए निर्देशों के एक तय सेट का पालन करने के लिए प्रोग्राम किया जाता है, ताकि गति और कुशलता मिले।"],
        ["क्या कोई भी एल्गो ट्रेडिंग शुरू कर सकता है?", "हाँ। अपने एल्गोरिदम बनाने के लिए प्रोग्रामिंग और बाज़ार का ज्ञान चाहिए, लेकिन Algova जैसे प्लेटफ़ॉर्म से कोई भी, इन दोनों के बिना, प्रोफ़ेशनल तरीके से बनी स्ट्रैटेजी इस्तेमाल कर सकता है।"],
        ["क्या एल्गो ट्रेडिंग शुरू करना महँगा है?", "अपना सेटअप बनाना महँगा हो सकता है, क्योंकि इसमें तकनीक, डेटा और ट्रेडिंग प्लेटफ़ॉर्म का खर्च होता है। Algova ये खर्च हटाता है और आपको छोटे निवेश से शुरुआत करने देता है।"],
        ["क्या एल्गो ट्रेडिंग के लिए प्रोग्रामर होना ज़रूरी है?", "सिर्फ़ तब, जब आप अपने एल्गोरिदम खुद बनाएँ। Algova में स्ट्रैटेजी आपके लिए बनाई और चलाई जाती हैं, इसलिए प्रोग्रामिंग की ज़रूरत नहीं।"],
        ["क्या एल्गो ट्रेडिंग सिर्फ़ बड़ी कंपनियों के लिए है?", "नहीं, व्यक्ति भी इसमें भाग ले सकते हैं। बड़ी कंपनियों के पास अक्सर ज़्यादा संसाधन होते हैं, और Algova वैसी ही तकनीक व्यक्तिगत निवेशकों तक पहुँचाना चाहता है।"],
        ["क्या एल्गो ट्रेडिंग मुनाफ़े की गारंटी दे सकती है?", "नहीं, यह मुनाफ़े की गारंटी नहीं दे सकती; ट्रेडिंग में हमेशा जोखिम रहता है।"],
        ["एल्गो ट्रेडिंग और मैन्युअल ट्रेडिंग में क्या फ़र्क है?", "एल्गो ट्रेडिंग में कंप्यूटर अपने-आप ट्रेड करते हैं, जबकि मैन्युअल ट्रेडिंग में फ़ैसले इंसान लेते हैं।"],
        ["एल्गो ट्रेडिंग कितनी तेज़ होती है?", "यह सेकंड के छोटे हिस्से में ऑर्डर कर सकती है, जो मैन्युअल ट्रेडिंग से कहीं तेज़ है।"],
        ["क्या एल्गो ट्रेडिंग कानूनी है?", "हाँ, यह कानूनी है, लेकिन इसे वित्तीय नियमों का पालन करना होता है।"],
      ],
    },
    {
      group: "ट्रेडिंग और ब्रोकर प्रश्न",
      items: [
        ["स्टॉक ट्रेडिंग क्या है?", "स्टॉक ट्रेडिंग में मुनाफ़ा कमाने के लिए कंपनियों के शेयर खरीदे और बेचे जाते हैं।"],
        ["स्टॉक ब्रोकर क्या करता है?", "स्टॉक ब्रोकर एक मध्यस्थ की तरह काम करता है और क्लाइंट्स के लिए शेयरों की खरीद-बिक्री करवाता है।"],
        ["एल्गो ट्रेडिंग में API क्या है?", "API की मदद से एल्गो ट्रेडिंग सिस्टम ट्रेड करने के लिए सीधे ट्रेडिंग प्लेटफ़ॉर्म से बात कर पाते हैं।"],
        ["स्टॉक ब्रोकर कैसे चुनें?", "ब्रोकर चुनते समय फ़ीस, ट्रेडिंग प्लेटफ़ॉर्म, कस्टमर सर्विस और उपलब्ध निवेश विकल्पों पर ध्यान दें।"],
        ["क्या मैं बिना ब्रोकर के शेयरों में ट्रेड कर सकता हूँ?", "भारत में स्टॉक एक्सचेंज पर ट्रेड करने के लिए एक रजिस्टर्ड ब्रोकर और डीमैट अकाउंट ज़रूरी है।"],
        ["शेयरों में ट्रेड करने का सबसे अच्छा समय कौन-सा है?", "बाज़ार खुलने और बंद होने का समय आमतौर पर सबसे ज़्यादा उतार-चढ़ाव वाला होता है, जिसे अक्सर ट्रेडिंग के लिए सबसे अच्छा माना जाता है।"],
        ["शेयरों में ट्रेडिंग शुरू करने के लिए कितने पैसे चाहिए?", "यह ब्रोकर और स्ट्रैटेजी पर निर्भर करता है। Algova के यूज़र अकाउंट से आप छोटे निवेश से शुरुआत कर सकते हैं।"],
        ["क्या ऑनलाइन स्टॉक ब्रोकर सुरक्षित हैं?", "हाँ, अगर वे प्रतिष्ठित वित्तीय नियामकों के अधीन हों और उनके सुरक्षा उपाय मज़बूत हों।"],
        ["क्या डे ट्रेडर्स एल्गो ट्रेडिंग का इस्तेमाल कर सकते हैं?", "हाँ, टेक्निकल एनालिसिस के आधार पर तेज़ ट्रेड करके एल्गो ट्रेडिंग डे ट्रेडिंग में बहुत असरदार हो सकती है।"],
        ["स्टॉक ट्रेडिंग में क्या जोखिम हैं?", "बाज़ार के उतार-चढ़ाव, जानकारी की कमी या गलत निवेश फ़ैसलों से पैसे का नुकसान हो सकता है।"],
      ],
    },
    {
      group: "सुरक्षा और प्राइवेसी",
      items: [
        ["क्या Algova मेरा ब्रोकर पासवर्ड या OTP माँगेगा?", "कभी नहीं। Algova कभी भी आपका ब्रोकर पासवर्ड, OTP, PIN या बैंक विवरण नहीं माँगेगा।"],
        ["मेरे निजी डेटा का उपयोग कैसे होता है?", "हम आपके डेटा का उपयोग अपनी सेवाएँ देने, उन्हें बेहतर बनाने और आपसे संपर्क करने के लिए करते हैं। पूरी जानकारी के लिए हमारी प्राइवेसी पॉलिसी पढ़ें।"],
        ["सिक्योरिटी से जुड़ी समस्या की रिपोर्ट कैसे करें?", "हमारे संपर्क पेज पर दी गई रिस्पॉन्सिबल डिस्क्लोज़र पॉलिसी का पालन करें और संपर्क फ़ॉर्म में \"सिक्योरिटी रिपोर्ट\" विषय चुनकर इसकी निजी रूप से रिपोर्ट करें।"],
      ],
    },
  ],
};

const mr: typeof en = {
  hero: { title: "वारंवार विचारले जाणारे प्रश्न", subtitle: "तुमच्या शंका दूर करा, या प्रश्नोत्तरांतून आम्ही तुम्हाला मदत करू." },
  strip: { text: "प्रश्न राहू द्या, वेटलिस्टमध्ये सामील व्हा.", sub: "सुरुवातीच्या सदस्यांना मोफत जॉइनिंग कॉइन्स मिळतात." },
  title: "प्रश्नोत्तरे",
  subtitle: "वारंवार विचारले जाणारे प्रश्न",
  topics: "प्रश्नांचे विषय",
  pricing: "संपूर्ण किंमती आणि कॉइन कसे काम करतात ते पाहा →",
  more: ["अजूनही काही प्रश्न आहेत? आमच्या ", "संपर्क पेजवरून", " आम्हाला संदेश पाठवा."],
  glow: "सर्व स्पष्ट झाले? तुमची जागा राखून ठेवा",
  groups: [
    {
      group: "Algova बद्दल",
      items: [
        ["Algova म्हणजे काय?", "Algova हा एक ऑटोमेटेड अल्गो ट्रेडिंग प्लॅटफॉर्म आहे. तुम्ही तुमचे स्टॉक ब्रोकर अकाउंट जोडता आणि Algova चे संशोधनावर आधारित अल्गोरिदम तुमच्या वतीने ट्रेड करतात आणि सांभाळतात."],
        ["मला ट्रेडिंगचे ज्ञान किंवा प्रोग्रामिंग कौशल्य लागेल का?", "नाही. Algova तुमच्यासाठी स्ट्रॅटेजीचे संशोधन, निवड आणि संचालन करते. किती गुंतवायचे ते तुम्ही ठरवता आणि ॲपमध्ये प्रत्येक ट्रेड पाहू शकता."],
        ["माझे फंड कुठे ठेवले जातात?", "तुमचे फंड नेहमी तुमच्याच ब्रोकर अकाउंटमध्ये राहतात. Algova तुमचे पैसे ना ठेवते, ना स्वीकारते."],
        ["मी कधीही माझे पैसे काढू शकतो का?", "हो. तुमचे पैसे तुमच्याच ब्रोकर अकाउंटमध्ये असल्याने, सामान्य सेटलमेंट नियमांनुसार तुम्हाला हवे तेव्हा ब्रोकरमार्फत ते काढू शकता."],
        ["नफ्याची हमी आहे का?", "नाही. बाजारातील प्रत्येक गुंतवणुकीत जोखीम असते आणि कोणतीही ट्रेडिंग सिस्टीम नफ्याची हमी देऊ शकत नाही. ही जोखीम सांभाळण्यासाठी Algova शिस्तबद्ध जोखीम व्यवस्थापनावर भर देते."],
        ["कोणती डिव्हाइसेस सपोर्टेड आहेत?", "Algova ॲप Android स्मार्टफोनसाठी उपलब्ध आहे."],
      ],
    },
    {
      group: "प्राइसिंग आणि कॉइन्स",
      items: [
        ["कॉइन्स म्हणजे काय?", "Algova वर ट्रेडसाठी पैसे कॉइन्सच्या स्वरूपात दिले जातात. तुम्ही फक्त नफ्याच्या ट्रेडसाठी पैसे देता: तोट्याचे ट्रेड नेहमी मोफत आहेत. नफ्याच्या ट्रेडसाठी किती कॉइन्स लागतील हे तुमच्या अकाउंटच्या प्रकारावर अवलंबून असते."],
        ["युजर अकाउंटसाठी किती खर्च येतो?", "नफ्याच्या ट्रेडवर प्रत्येक पूर्ण ₹100 निव्वळ नफ्यासाठी 1 कॉइन. ₹100 पेक्षा कमी नफ्याचा ट्रेड किंवा तोट्याचा ट्रेड मोफत आहे."],
        ["बिझनेस अकाउंटसाठी किती खर्च येतो?", "प्रत्येक नफ्याच्या ट्रेडवर ट्रेडच्या गुंतवणुकीनुसार (एंट्री किंमत × संख्या) ठराविक शुल्क: ₹25,000 पर्यंत 10 कॉइन्स, ₹50,000 पर्यंत 20 कॉइन्स आणि ₹50,000 पेक्षा जास्त असल्यास 50 कॉइन्स. NGO अकाउंट प्रत्येक नफ्याच्या ट्रेडसाठी 4 कॉइन्स देतात, गुंतवणूक कितीही असो."],
        ["मोफत कॉइन्स कसे मिळतील?", "वेटलिस्टमध्ये सामील व्हा. आमच्या मोफत जॉइनिंग कॉइन्स आणि जॉइनिंग कूपनसाठी वेटलिस्ट सदस्य सर्वात पुढे असतात."],
      ],
    },
    {
      group: "अल्गो ट्रेडिंग प्रश्न",
      items: [
        ["अल्गो ट्रेडिंग म्हणजे काय?", "अल्गो ट्रेडिंग म्हणजे आधीच ठरवलेल्या निकषांवर आधारित कॉम्प्युटर प्रोग्रामद्वारे आपोआप ट्रेड करणे."],
        ["अल्गो ट्रेडिंग कसे काम करते?", "यात ट्रेड करण्यासाठी ठरावीक सूचनांचे पालन करण्यासाठी कॉम्प्युटर प्रोग्राम केले जातात, जेणेकरून वेग आणि कार्यक्षमता मिळेल."],
        ["कोणीही अल्गो ट्रेडिंग सुरू करू शकतो का?", "हो. स्वतःचे अल्गोरिदम तयार करण्यासाठी प्रोग्रामिंग आणि बाजाराचे ज्ञान लागते, पण Algova सारख्या प्लॅटफॉर्ममुळे कोणीही, या दोन्हीशिवाय, व्यावसायिकरित्या तयार केलेल्या स्ट्रॅटेजी वापरू शकतो."],
        ["अल्गो ट्रेडिंग सुरू करणे महाग आहे का?", "स्वतःचा सेटअप उभारणे महाग पडू शकते, कारण त्यात तंत्रज्ञान, डेटा आणि ट्रेडिंग प्लॅटफॉर्मचा खर्च असतो. Algova हा खर्च टाळते आणि छोट्या गुंतवणुकीने सुरुवात करू देते."],
        ["अल्गो ट्रेडिंगसाठी प्रोग्रामर असणे आवश्यक आहे का?", "फक्त तुम्ही स्वतःचे अल्गोरिदम बनवत असाल तर. Algova मध्ये स्ट्रॅटेजी तुमच्यासाठी तयार केल्या आणि चालवल्या जातात, त्यामुळे प्रोग्रामिंगची गरज नाही."],
        ["अल्गो ट्रेडिंग फक्त मोठ्या कंपन्यांसाठी आहे का?", "नाही, व्यक्तीही यात सहभागी होऊ शकतात. मोठ्या कंपन्यांकडे बऱ्याचदा जास्त संसाधने असतात, आणि Algova तसेच तंत्रज्ञान वैयक्तिक गुंतवणूकदारांपर्यंत पोहोचवण्याचा प्रयत्न करते."],
        ["अल्गो ट्रेडिंग नफ्याची हमी देऊ शकते का?", "नाही, ते नफ्याची हमी देऊ शकत नाही; ट्रेडिंगमध्ये नेहमीच जोखीम असते."],
        ["अल्गो ट्रेडिंग आणि मॅन्युअल ट्रेडिंगमध्ये काय फरक आहे?", "अल्गो ट्रेडिंगमध्ये कॉम्प्युटर आपोआप ट्रेड करतात, तर मॅन्युअल ट्रेडिंगमध्ये निर्णय माणूस घेतो."],
        ["अल्गो ट्रेडिंग किती वेगवान असते?", "ते सेकंदाच्या अंशात ऑर्डर करू शकते, जे मॅन्युअल ट्रेडिंगपेक्षा कितीतरी वेगवान आहे."],
        ["अल्गो ट्रेडिंग कायदेशीर आहे का?", "हो, ते कायदेशीर आहे, पण त्यासाठी आर्थिक नियमांचे पालन करावे लागते."],
      ],
    },
    {
      group: "ट्रेडिंग आणि ब्रोकर प्रश्न",
      items: [
        ["स्टॉक ट्रेडिंग म्हणजे काय?", "स्टॉक ट्रेडिंगमध्ये नफा मिळवण्यासाठी कंपन्यांचे शेअर्स खरेदी आणि विक्री केले जातात."],
        ["स्टॉक ब्रोकर काय करतो?", "स्टॉक ब्रोकर मध्यस्थ म्हणून काम करतो आणि क्लायंट्ससाठी शेअर्सची खरेदी-विक्री करून देतो."],
        ["अल्गो ट्रेडिंगमध्ये API म्हणजे काय?", "API मुळे अल्गो ट्रेडिंग सिस्टीम ट्रेड करण्यासाठी थेट ट्रेडिंग प्लॅटफॉर्मशी संवाद साधू शकतात."],
        ["स्टॉक ब्रोकर कसा निवडावा?", "ब्रोकर निवडताना फी, ट्रेडिंग प्लॅटफॉर्म, ग्राहक सेवा आणि उपलब्ध गुंतवणूक पर्यायांचा विचार करा."],
        ["ब्रोकरशिवाय शेअर्समध्ये ट्रेड करता येते का?", "भारतात स्टॉक एक्सचेंजवर ट्रेड करण्यासाठी नोंदणीकृत ब्रोकर आणि डीमॅट अकाउंट आवश्यक आहे."],
        ["शेअर्समध्ये ट्रेड करण्याची सर्वोत्तम वेळ कोणती?", "बाजार उघडण्याची आणि बंद होण्याची वेळ सहसा सर्वाधिक चढ-उताराची असते, जी अनेकदा ट्रेडिंगसाठी सर्वोत्तम मानली जाते."],
        ["शेअर ट्रेडिंग सुरू करण्यासाठी किती पैसे लागतात?", "हे ब्रोकर आणि स्ट्रॅटेजीवर अवलंबून असते. Algova च्या युजर अकाउंटसह तुम्ही छोट्या गुंतवणुकीने सुरुवात करू शकता."],
        ["ऑनलाइन स्टॉक ब्रोकर सुरक्षित आहेत का?", "हो, जर ते प्रतिष्ठित आर्थिक नियामकांच्या अधीन असतील आणि त्यांचे सुरक्षा उपाय मजबूत असतील तर."],
        ["डे ट्रेडर्स अल्गो ट्रेडिंग वापरू शकतात का?", "हो, टेक्निकल ॲनालिसिसवर आधारित झटपट ट्रेड करून अल्गो ट्रेडिंग डे ट्रेडिंगसाठी खूप प्रभावी ठरू शकते."],
        ["स्टॉक ट्रेडिंगमध्ये कोणत्या जोखमी आहेत?", "बाजारातील चढ-उतार, माहितीचा अभाव किंवा चुकीचे गुंतवणूक निर्णय यामुळे पैसे गमावण्याची जोखीम असते."],
      ],
    },
    {
      group: "सुरक्षा आणि प्रायव्हसी",
      items: [
        ["Algova माझा ब्रोकर पासवर्ड किंवा OTP मागेल का?", "कधीच नाही. Algova कधीही तुमचा ब्रोकर पासवर्ड, OTP, PIN किंवा बँक तपशील मागणार नाही."],
        ["माझा वैयक्तिक डेटा कसा वापरला जातो?", "आम्ही तुमचा डेटा आमच्या सेवा देण्यासाठी, त्या सुधारण्यासाठी आणि तुमच्याशी संपर्क साधण्यासाठी वापरतो. संपूर्ण माहितीसाठी आमचे गोपनीयता धोरण वाचा."],
        ["सिक्युरिटीशी संबंधित समस्या कशी कळवावी?", "आमच्या संपर्क पेजवरील रिस्पॉन्सिबल डिस्क्लोजर धोरणाचे पालन करा आणि संपर्क फॉर्ममध्ये \"सिक्युरिटी रिपोर्ट\" विषय निवडून ती खासगीरित्या कळवा."],
      ],
    },
  ],
};

export default { en, hi, mr };
