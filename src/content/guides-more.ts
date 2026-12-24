import type { Guide } from "./guides";

/**
 * Long guides (Dec 2026), each written around India Google/YouTube autocomplete queries
 * (e.g. "bhagwat katha ke niyam", "bhagwat katha 7 din ki kyon hoti hai", "bhagwat katha samagri list").
 * Facts only: no prices, no muhurat dates, scripture told as tradition ("माना जाता है").
 */
export const moreGuides: Guide[] = [
  {
    slug: "bhagwat-katha-ke-niyam",
    kind: "practical",
    approved: true,
    updated: "2026-12-23",
    title: { hi: "भागवत कथा के नियम: यजमान, श्रोता और आयोजकों के लिए पूरी जानकारी", en: "Bhagwat Katha rules: what hosts, listeners and organisers should follow" },
    description: {
      hi: "भागवत कथा के नियम क्या हैं? यजमान के नियम, कथा सुनने और कराने के नियम, कलश उठाने के नियम, भोजन, वस्त्र और व्यवहार की पूरी सूची, सरल भाषा में।",
      en: "What are the rules of a Bhagwat Katha? Rules for the yajman, for listeners and organisers, for the kalash yatra, food, dress and conduct, explained simply.",
    },
    summary: {
      hi: "भागवत कथा केवल एक कार्यक्रम नहीं, सात दिन का ज्ञान यज्ञ मानी जाती है। इसलिए परंपरा में यजमान, श्रोता और आयोजकों के लिए कुछ नियम बताए गए हैं। यहाँ वे नियम हैं जो लगभग हर कथा में माने जाते हैं, साथ में यह भी कि आज के समय में उन्हें व्यावहारिक रूप से कैसे निभाएँ।",
      en: "A Bhagwat Katha is held to be a seven-day yagna of knowledge, not just an event. So tradition sets out some rules for the host family, the listeners and the organisers. Here are the rules followed at almost every katha, and how to keep them in a practical way today.",
    },
    blocks: [
      {
        h: { hi: "नियम क्यों होते हैं", en: "Why there are rules at all" },
        p: [
          { hi: "भागवत कथा को “ज्ञान यज्ञ” कहा जाता है। जैसे किसी यज्ञ में शुद्धता, संयम और श्रद्धा आवश्यक होती है, वैसे ही कथा में भी। नियमों का उद्देश्य किसी को डराना नहीं है, बल्कि सात दिनों तक मन को कथा में स्थिर रखना है। जो परिवार या समिति कथा करा रही है, उसके लिए नियम थोड़े अधिक होते हैं, और जो केवल सुनने आ रहा है, उसके लिए कम।", en: "A Bhagwat Katha is called a “gyan yagna”, a sacrifice of knowledge. Just as a yagna asks for purity, restraint and faith, so does a katha. The rules are not there to frighten anyone; their purpose is to keep the mind steady on the katha for seven days. The family or committee hosting the katha keeps a few more rules, and someone who only comes to listen keeps fewer." },
          { hi: "ध्यान रखें कि अलग-अलग क्षेत्रों और परंपराओं में नियमों में थोड़ा अंतर होता है। अंतिम निर्णय सदा कथा वाचक और आचार्य जी की सलाह से लें। नीचे दी गई बातें सामान्य परंपरा पर आधारित हैं।", en: "Keep in mind that the rules vary a little between regions and traditions. Always take the final word from the kathavachak and the acharya. What follows is based on common practice." },
        ],
      },
      {
        h: { hi: "यजमान के नियम (मुख्य यजमान और परिवार)", en: "Rules for the yajman (the host and family)" },
        p: [{ hi: "मुख्य यजमान वह है जिसके संकल्प से कथा हो रही है। प्रायः पति-पत्नी साथ बैठकर संकल्प लेते हैं। उनके लिए परंपरा में ये नियम बताए जाते हैं:", en: "The main yajman is the person in whose name the sankalp, the formal vow, is taken. Usually husband and wife take it together. Tradition asks the following of them:" }],
        list: [
          { hi: "सात दिनों तक सात्त्विक भोजन: प्याज़, लहसुन, मांस, मदिरा और तामसिक भोजन से दूर रहें। बहुत से यजमान दिन में एक बार भोजन करते हैं।", en: "Simple sattvic food for the seven days: no onion, garlic, meat, alcohol or heavy food. Many hosts eat only once a day." },
          { hi: "ब्रह्मचर्य का पालन और भूमि पर या साधारण बिस्तर पर शयन।", en: "Celibacy, and sleeping on the floor or a simple bed." },
          { hi: "प्रतिदिन स्नान के बाद ही पूजा और कथा में बैठें; स्वच्छ, सादे वस्त्र पहनें।", en: "Bathe before the puja and before sitting for the katha each day; wear clean, simple clothes." },
          { hi: "कथा के समय पूरा ध्यान व्यासपीठ पर रहे; मोबाइल फ़ोन दूर रखें।", en: "Keep full attention on the vyaspeeth during the katha; keep phones away." },
          { hi: "क्रोध, कटु वचन, निंदा और विवाद से बचें। घर में भी शांति का वातावरण रखें।", en: "Avoid anger, harsh words, gossip and quarrels, and keep the home peaceful too." },
          { hi: "पोथी (श्रीमद्भागवत ग्रंथ) और व्यासपीठ का प्रतिदिन पूजन करें, जैसा आचार्य जी बताएँ।", en: "Worship the pothi (the Bhagwat text) and the vyaspeeth each day, as the acharya guides." },
          { hi: "सातों दिन की कथा पूरी सुनें। यदि किसी दिन अनिवार्य कारण से न बैठ सकें, तो परिवार का कोई अन्य सदस्य यजमान के स्थान पर बैठे।", en: "Hear the katha on all seven days. If an unavoidable reason keeps you away one day, another family member should sit in your place." },
        ],
      },
      {
        h: { hi: "कथा सुनने वालों (श्रोताओं) के नियम", en: "Rules for listeners" },
        p: [{ hi: "श्रोता के लिए नियम सरल हैं, पर इनका पालन कथा का अनुभव गहरा कर देता है। भागवत में राजा परीक्षित को आदर्श श्रोता माना गया है, जिन्होंने पूरी एकाग्रता से कथा सुनी। उसी भाव से:", en: "The rules for listeners are simple, but keeping them deepens the katha. Tradition holds up King Parikshit as the ideal listener, who heard the katha with complete attention. In that spirit:" }],
        list: [
          { hi: "समय से पहले पहुँचें और आरती तक बैठें। बीच में उठकर जाना कथा का अनादर माना जाता है।", en: "Arrive before the start and stay until the aarti. Getting up and leaving in the middle is seen as disrespect to the katha." },
          { hi: "व्यासपीठ की ओर पैर करके न बैठें और व्यासपीठ से ऊँचे आसन पर न बैठें।", en: "Do not sit with your feet towards the vyaspeeth, or on a seat higher than it." },
          { hi: "कथा के बीच बातचीत, फ़ोन पर बात और वीडियो बनाना बंद रखें; रिकॉर्डिंग आयोजकों की ओर से होती है।", en: "No chatting, phone calls or filming during the katha; the organisers take care of the recording." },
          { hi: "खाली हाथ न जाएँ, ऐसा परंपरा में कहा जाता है। फूल, फल या अपनी श्रद्धा अनुसार कुछ भी अर्पित कर सकते हैं।", en: "Tradition says not to go empty-handed. Flowers, fruit or anything you wish to offer is enough." },
          { hi: "कथा में सुनी बात को घर जाकर परिवार से बाँटें। यही कथा का सबसे बड़ा फल माना जाता है।", en: "Share what you heard with your family at home. That is held to be the greatest fruit of a katha." },
        ],
      },
      {
        h: { hi: "कलश उठाने के नियम (कलश यात्रा)", en: "Rules for carrying the kalash" },
        p: [{ hi: "पहले दिन की कलश यात्रा में प्रायः महिलाएँ और कन्याएँ सिर पर कलश लेकर चलती हैं। इसके लिए सामान्य नियम हैं: स्नान के बाद, स्वच्छ वस्त्र में कलश उठाएँ; पूरे मार्ग में कलश को भूमि पर न रखें; यात्रा के दौरान भजन-कीर्तन करें; और कलश को कथा स्थल पर निर्धारित स्थान पर आचार्य जी के निर्देश से स्थापित करें। जिन महिलाओं का स्वास्थ्य ठीक न हो, उन पर कोई दबाव न डालें। विस्तार से तैयारी हमारी कलश यात्रा मार्गदर्शिका में है।", en: "On day one, women and girls usually carry kalash pots on their heads in the kalash yatra. The usual rules: carry the kalash after bathing and in clean clothes; do not set it on the ground along the route; sing bhajans while walking; and place it where the acharya directs at the katha venue. Put no pressure on anyone who is unwell. Our kalash yatra guide covers the preparation in detail." }],
        links: [{ label: { hi: "कलश यात्रा की पूरी तैयारी", en: "Full kalash yatra guide" }, path: "/guide/bhagwat-katha-kalash-yatra" }],
      },
      {
        h: { hi: "आयोजकों और समिति के नियम", en: "Rules for organisers and the committee" },
        p: [{ hi: "आयोजकों के नियम धार्मिक कम और व्यवस्था से अधिक जुड़े हैं, पर इन्हीं से कथा सफल होती है:", en: "The organisers' rules are less about ritual and more about running things well, and they decide whether the katha succeeds:" }],
        list: [
          { hi: "कथा स्थल पर नशा, धूम्रपान और मांसाहार पूरी तरह वर्जित रखें; यह बात पहले से सबको बता दें।", en: "Ban intoxicants, smoking and non-vegetarian food at the venue entirely, and tell everyone in advance." },
          { hi: "व्यासपीठ और पोथी का स्थान सबसे ऊँचा और स्वच्छ रहे। मंच पर जूते-चप्पल न जाएँ।", en: "Keep the vyaspeeth and the pothi in the highest, cleanest place. No footwear on the stage." },
          { hi: "कथा का समय निश्चित रखें और रोज़ उसी समय आरंभ करें, ताकि श्रोता भरोसा कर सकें।", en: "Fix the katha timing and start at the same time every day so listeners can rely on it." },
          { hi: "महिलाओं, बुज़ुर्गों और दिव्यांगों के बैठने, पानी और शौचालय की अलग व्यवस्था रखें।", en: "Provide separate seating, water and toilets for women, the elderly and people with disabilities." },
          { hi: "दान और चढ़ावे का हिसाब पारदर्शी रखें और समापन के बाद समिति के सामने रखें।", en: "Keep the accounts of donations open and present them to the committee after the katha." },
          { hi: "ध्वनि की मात्रा स्थानीय नियमों के अनुसार रखें, विशेषकर रात में।", en: "Keep the sound level within local rules, especially at night." },
        ],
        links: [{ label: { hi: "आयोजकों के लिए व्यवस्था सूची", en: "Organisers' arrangements checklist" }, path: "/guide/bhagwat-katha-vyavastha-suchi" }],
      },
      {
        h: { hi: "कथा पढ़ने और घर में पाठ के नियम", en: "Rules for reading the Bhagwat at home" },
        p: [{ hi: "बहुत से लोग पूछते हैं कि क्या घर में स्वयं भागवत पढ़ सकते हैं। हाँ, श्रद्धा से कोई भी पाठ कर सकता है। सामान्य नियम हैं: ग्रंथ को स्वच्छ आसन पर, लाल या पीले वस्त्र पर रखें; पाठ से पहले हाथ-पैर धोएँ और दीपक जलाएँ; ग्रंथ को कभी भूमि पर न रखें; और पाठ के बाद उसे सम्मान से बाँधकर रखें। सप्ताह पारायण (सात दिन में पूरा पाठ) करना हो तो किसी जानकार आचार्य से विधि पूछ लें।", en: "Many people ask whether they can read the Bhagwat at home themselves. Yes, anyone can read it with faith. The usual rules: keep the book on a clean seat or a red or yellow cloth; wash hands and feet and light a lamp before reading; never put the book on the floor; and wrap it respectfully afterwards. For a saptah parayan, a full reading in seven days, ask a knowledgeable acharya for the method." }],
      },
      {
        h: { hi: "आज के समय में नियमों को कैसे निभाएँ", en: "Keeping the rules in today's life" },
        p: [
          { hi: "नौकरी, बच्चों की पढ़ाई और शहर की भागदौड़ में हर नियम का पूर्ण पालन कठिन लग सकता है। परंपरा का मूल भाव यह है कि जितना संभव हो, उतना श्रद्धा से करें। यदि यजमान पूरे सात दिन उपवास नहीं रख सकते, तो सात्त्विक भोजन ही पर्याप्त है। यदि कोई सदस्य हर दिन नहीं आ सकता, तो लाइव प्रसारण से जुड़ सकता है। कथा वाचक से खुलकर बात करें; वे परिवार की परिस्थिति के अनुसार मार्ग बताते हैं।", en: "With jobs, children's schooling and city life, keeping every rule fully can feel hard. The heart of the tradition is to do as much as you can, with faith. If the hosts cannot fast all seven days, simple sattvic food is enough. If a family member cannot attend every day, they can join through the live stream. Talk openly with the kathavachak; they suggest a way that fits the family's situation." },
          { hi: "बाल व्यास मानस जी महाराज की कथाओं में भी यही भाव रहता है: नियम मन को जोड़ने के लिए हैं, बोझ बनाने के लिए नहीं। कथा से पहले कार्यालय यजमान परिवार को आवश्यक बातें समझा देता है।", en: "The same spirit runs through Bal Vyas Manas Ji Maharaj's kathas: rules are there to gather the mind, not to burden it. Before a katha, the office explains the essentials to the host family." },
        ],
        links: [{ label: { hi: "कथा आयोजन हेतु संपर्क", en: "Book a katha" }, path: "/katha-aayojan" }],
      },
    ],
    faq: [
      { q: { hi: "क्या भागवत कथा के दौरान यजमान को उपवास रखना ज़रूरी है?", en: "Must the yajman fast during the Bhagwat Katha?" }, a: { hi: "ज़रूरी नहीं। परंपरा में सात्त्विक भोजन और संयम मुख्य नियम है। बहुत से यजमान एक समय भोजन करते हैं; स्वास्थ्य के अनुसार आचार्य जी से पूछकर निर्णय लें।", en: "Not necessarily. The main rule is sattvic food and restraint. Many hosts eat once a day; decide with the acharya according to your health." } },
      { q: { hi: "क्या महिलाएँ मासिक धर्म के समय कथा सुन सकती हैं?", en: "Can women listen to the katha during their period?" }, a: { hi: "इस विषय में क्षेत्र और परंपरा के अनुसार अलग मत हैं। कई स्थानों पर पूजा-कलश से दूर रहकर कथा सुनने की अनुमति होती है। अपने कथा वाचक से पूछें और किसी पर दबाव न डालें।", en: "Views differ by region and tradition. In many places women listen to the katha while staying away from the puja and the kalash. Ask your kathavachak, and put no pressure on anyone." } },
      { q: { hi: "क्या कथा के बीच फ़ोटो या वीडियो बना सकते हैं?", en: "Can I take photos or videos during the katha?" }, a: { hi: "बेहतर है कि न बनाएँ; इससे ध्यान भंग होता है। आयोजक प्रायः पूरी कथा की रिकॉर्डिंग और लाइव प्रसारण की व्यवस्था करते हैं।", en: "Better not; it breaks concentration. Organisers usually arrange a full recording and live stream." } },
      { q: { hi: "यदि यजमान किसी दिन कथा में न बैठ सकें तो क्या करें?", en: "What if the yajman cannot sit for the katha one day?" }, a: { hi: "परिवार का कोई अन्य सदस्य उस दिन यजमान के स्थान पर बैठ सकता है। आचार्य जी को पहले से बता दें।", en: "Another family member can take their place that day. Let the acharya know in advance." } },
      { q: { hi: "क्या कथा में छोटे बच्चों को ला सकते हैं?", en: "Can small children come to the katha?" }, a: { hi: "हाँ, बच्चों का कथा में आना अच्छा संस्कार है। बस उनके लिए पानी और थोड़ा खाने का सामान साथ रखें, और यदि बच्चा बहुत रोए तो कुछ देर के लिए पंडाल से बाहर ले जाएँ, ताकि दूसरों का ध्यान न टूटे।", en: "Yes, bringing children to a katha builds good values. Just carry water and a snack for them, and if a child cries a lot, step out of the pandal for a while so others are not disturbed." } },
      { q: { hi: "क्या सूतक या पातक में भागवत कथा हो सकती है?", en: "Can a katha be held during sutak or a period of mourning?" }, a: { hi: "परिवार में जन्म या मृत्यु के बाद के सूतक-पातक के नियम क्षेत्र और परंपरा के अनुसार अलग हैं। ऐसी स्थिति में कथा की तिथि तय करने से पहले अपने आचार्य जी से अवश्य पूछें।", en: "The rules for the impurity periods after a birth or death in the family vary by region and tradition. In that situation, always ask your acharya before fixing the katha dates." } },
    ],
    related: ["bhagwat-katha-kalash-yatra", "bhagwat-katha-samagri-list", "bhagwat-katha-aayojan-kaise-karen"],
  },
  {
    slug: "bhagwat-katha-7-din-ki-kyon",
    kind: "practical",
    approved: true,
    updated: "2026-12-23",
    title: { hi: "भागवत कथा 7 दिन की क्यों होती है? सात दिनों का शेड्यूल और क्रम", en: "Why is a Bhagwat Katha seven days long? The day-by-day schedule" },
    description: {
      hi: "भागवत कथा 7 दिन की क्यों होती है और सात दिनों में क्या होता है? दिन-प्रतिदिन का शेड्यूल, कौन-सा प्रसंग किस दिन, और 3, 5 या 9 दिन की कथा की जानकारी।",
      en: "Why a Bhagwat Katha lasts seven days and what happens on each day: the usual schedule, which episode comes when, and whether 3, 5 or 9-day kathas are possible.",
    },
    summary: {
      hi: "“भागवत कथा 7 दिन की क्यों होती है” यह प्रश्न लगभग हर नए आयोजक के मन में आता है। इसका उत्तर कथा की परंपरा में है, और इसका व्यावहारिक अर्थ आपकी तैयारी पर पड़ता है। यहाँ सात दिनों का सामान्य क्रम है, ताकि आप पहले से जानें कि किस दिन क्या होगा।",
      en: "“Why is the Bhagwat Katha seven days?” is a question almost every new host asks. The answer lies in the tradition, and it shapes how you prepare. Here is the usual order of the seven days, so you know in advance what happens when.",
    },
    blocks: [
      {
        h: { hi: "सात दिन की परंपरा कहाँ से आई", en: "Where the seven-day tradition comes from" },
        p: [
          { hi: "परंपरा के अनुसार, राजा परीक्षित को सात दिन में मृत्यु का श्राप मिला था। उन्होंने राजपाट छोड़कर गंगा तट पर बैठकर शुकदेव जी से सात दिन तक श्रीमद्भागवत की कथा सुनी। इसी से भागवत सप्ताह की परंपरा बनी: सात दिनों में पूरा भागवत सुनना। इसीलिए भागवत कथा को “भागवत सप्ताह” या “सप्ताह ज्ञान यज्ञ” भी कहते हैं।", en: "According to tradition, King Parikshit was cursed to die in seven days. He left his kingdom, sat on the banks of the Ganga and heard the Shrimad Bhagwat from Shukdev ji for seven days. This is the root of the Bhagwat Saptah, hearing the whole Bhagwat in seven days, which is why the katha is also called the “Bhagwat Saptah” or “Saptah Gyan Yagna”." },
          { hi: "इस प्रसंग का भाव यह है कि जीवन अनिश्चित है और हर मनुष्य के पास भी जैसे सात ही दिन हैं, सप्ताह के सात दिन, जिनमें बार-बार जीवन बीतता है। इसलिए सात दिन की कथा को जीवन के हर दिन को भगवान से जोड़ने का प्रतीक माना जाता है।", en: "The meaning drawn from this is that life is uncertain, and every person also has just seven days, the seven days of the week, through which life passes again and again. So the seven-day katha is seen as a way of linking every day of life to God." },
        ],
      },
      {
        h: { hi: "पहला दिन: कलश यात्रा और भागवत माहात्म्य", en: "Day 1: Kalash yatra and the glory of the Bhagwat" },
        p: [{ hi: "पहले दिन सुबह कलश यात्रा निकलती है, फिर पोथी और व्यासपीठ का पूजन होता है। कथा में प्रायः भागवत माहात्म्य, यानी भागवत की महिमा, गोकर्ण और धुंधकारी का प्रसंग, और कथा की शुरुआत होती है। आयोजकों के लिए यह सबसे व्यस्त दिन है: यात्रा का मार्ग, पानी, कलश और भीड़ की व्यवस्था पहले से तय रखें।", en: "On the first morning the kalash yatra sets out, followed by worship of the pothi and the vyaspeeth. The katha usually covers the Bhagwat Mahatmya, the glory of the Bhagwat, the story of Gokarna and Dhundhukari, and the opening of the narrative. For organisers this is the busiest day: settle the route, water, kalash pots and crowd arrangements in advance." }],
      },
      {
        h: { hi: "दूसरा दिन: परीक्षित जन्म और सृष्टि की कथा", en: "Day 2: Parikshit's birth and the creation" },
        p: [{ hi: "दूसरे दिन प्रायः परीक्षित जन्म, शुकदेव जी का आगमन और सृष्टि के वर्णन के प्रसंग आते हैं। कई कथा वाचक इसी दिन कपिल-देवहूति संवाद भी कहते हैं। इस दिन से श्रोताओं की संख्या बढ़ने लगती है, इसलिए बैठने की व्यवस्था बढ़ाने के लिए तैयार रहें।", en: "Day two usually brings Parikshit's birth, Shukdev ji's arrival and the account of creation. Many kathavachaks also tell the dialogue of Kapil and Devhuti on this day. Attendance starts to grow from now, so be ready to add seating." }],
      },
      {
        h: { hi: "तीसरा दिन: ध्रुव और प्रह्लाद के प्रसंग", en: "Day 3: Dhruv and Prahlad" },
        p: [{ hi: "ध्रुव चरित्र और भक्त प्रह्लाद की कथा, नृसिंह अवतार सहित, प्रायः तीसरे दिन होती है। बच्चों के लिए ये सबसे प्रिय प्रसंग हैं, इसलिए कई आयोजक इस दिन विद्यालयों और बच्चों को विशेष रूप से आमंत्रित करते हैं।", en: "The stories of Dhruv and of the devotee Prahlad, with the Narasimha avatar, usually come on day three. These are children's favourites, so many organisers invite schools and children especially on this day." }],
      },
      {
        h: { hi: "चौथा दिन: वामन, राम कथा और श्रीकृष्ण जन्मोत्सव", en: "Day 4: Vaman, the Ram story and Krishna's birth" },
        p: [{ hi: "चौथे दिन समुद्र मंथन, वामन अवतार, संक्षिप्त राम कथा और फिर श्रीकृष्ण जन्मोत्सव होता है। जन्मोत्सव कथा का सबसे उल्लासपूर्ण क्षण है: झाँकी, बधाई, माखन-मिश्री और नृत्य। आयोजक इसके लिए झाँकी, सजावट और प्रसाद की अलग तैयारी करते हैं।", en: "Day four covers the churning of the ocean, the Vaman avatar, a brief Ram story and then the celebration of Shri Krishna's birth. The janmotsav is the most joyful moment of the katha, with a tableau, celebrations, makhan-mishri and dancing. Organisers prepare the tableau, decoration and prasad separately for it." }],
      },
      {
        h: { hi: "पाँचवाँ दिन: बाल लीला और गोवर्धन पूजा", en: "Day 5: Childhood leelas and Govardhan puja" },
        p: [{ hi: "पाँचवें दिन श्रीकृष्ण की बाल लीलाएँ, माखन चोरी, कालिया नाग और गोवर्धन लीला आती है। कई स्थानों पर इस दिन छप्पन भोग और गोवर्धन पूजा की जाती है। यह दिन गौ सेवा के संदेश से भी जुड़ा है।", en: "Day five brings Krishna's childhood leelas, the butter theft, Kaliya and the lifting of Govardhan. Many places offer chhappan bhog and Govardhan puja on this day. It is also tied to the message of caring for cows." }],
        links: [{ label: { hi: "गौ अभियान", en: "Gau abhiyan" }, path: "/gau-abhiyan" }],
      },
      {
        h: { hi: "छठा दिन: महारास और रुक्मिणी विवाह", en: "Day 6: Maharaas and Rukmini's wedding" },
        p: [{ hi: "छठे दिन महारास, कंस वध, उद्धव-गोपी संवाद और रुक्मिणी विवाह के प्रसंग आते हैं। रुक्मिणी विवाह को पूरे उत्सव की तरह मनाया जाता है, बारात और विवाह गीतों के साथ। यजमान परिवार प्रायः इस दिन के लिए विशेष तैयारी करता है।", en: "Day six has the Maharaas, the end of Kansa, the dialogue of Uddhav and the gopis, and Rukmini's wedding. The wedding is celebrated like a real one, with a procession and wedding songs, and the host family usually prepares specially for it." }],
      },
      {
        h: { hi: "सातवाँ दिन: सुदामा चरित्र, परीक्षित मोक्ष और पूर्णाहुति", en: "Day 7: Sudama, Parikshit's liberation and the closing" },
        p: [{ hi: "अंतिम दिन सुदामा चरित्र, श्रीकृष्ण के अन्य विवाह, यदुवंश की कथा, शुकदेव जी की विदाई और परीक्षित मोक्ष के साथ कथा पूर्ण होती है। इसके बाद हवन, पूर्णाहुति और भंडारा होता है। कई स्थानों पर हवन अगले दिन सुबह भी होता है, इसलिए यह पहले से तय कर लें।", en: "The last day closes with Sudama's story, Krishna's other marriages, the story of the Yadus, Shukdev ji's farewell and Parikshit's liberation. Then come the havan, the purnahuti and the bhandara. In many places the havan is held the next morning instead, so settle this in advance." }],
        links: [{ label: { hi: "समापन, हवन और भंडारा", en: "Closing, havan and bhandara" }, path: "/guide/bhagwat-katha-samapan-bhandara" }],
      },
      {
        h: { hi: "रोज़ का समय कैसा रहता है", en: "What a typical day looks like" },
        p: [{ hi: "अधिकतर कथाएँ दोपहर बाद तीन से चार घंटे चलती हैं, जैसे दोपहर 2 से शाम 6 बजे तक। सुबह यजमान परिवार का पूजन और मूल पाठ होता है। अंत में आरती और प्रसाद वितरण होता है। गर्मियों में कई आयोजक शाम का समय रखते हैं। समय गाँव की दिनचर्या, खेती के मौसम और मौसम की गर्मी देखकर तय करें।", en: "Most kathas run for three to four hours in the afternoon, for example from 2 to 6 pm. The mornings are for the host family's puja and the recitation of the text. Each day ends with aarti and prasad. In summer many organisers move the katha to the evening. Choose timings that suit the village routine, the farming season and the heat." }],
      },
      {
        h: { hi: "क्या 3, 5 या 9 दिन की कथा हो सकती है?", en: "Can a katha be 3, 5 or 9 days?" },
        p: [{ hi: "हाँ। सात दिन का क्रम पारंपरिक है, पर समय और साधन के अनुसार कथा कम दिनों में भी कही जाती है, जिसमें प्रसंग संक्षिप्त होते हैं। राम कथा प्रायः नौ दिन की होती है। जो भी अवधि चुनें, कथा वाचक से पहले बात कर लें, ताकि प्रसंगों का क्रम उसी के अनुसार बने।", en: "Yes. Seven days is traditional, but depending on time and means the katha can be told in fewer days, with shorter episodes. A Ram Katha is often nine days. Whatever length you choose, discuss it with the kathavachak first so the episodes are arranged to fit." }],
        links: [{ label: { hi: "राम कथा या भागवत कथा", en: "Ram Katha or Bhagwat Katha" }, path: "/guide/ram-katha-ya-bhagwat-katha" }],
      },
      {
        h: { hi: "पूरी कथा देखकर क्रम समझें", en: "Watch a full katha to see the order" },
        p: [{ hi: "बाल व्यास मानस जी महाराज की 32 कथाओं की दिन-प्रतिदिन रिकॉर्डिंग इस वेबसाइट पर है। किसी एक कथा के सातों दिन देखने से आपको अपने आयोजन का पूरा चित्र मिल जाएगा।", en: "Day-by-day recordings of Bal Vyas Manas Ji Maharaj's 32 kathas are on this site. Watching all seven days of one katha gives you the full picture for your own event." }],
        links: [{ label: { hi: "सभी कथाओं की रिकॉर्डिंग", en: "All katha recordings" }, path: "/events" }],
      },
      {
        h: { hi: "आयोजकों के लिए दिन-वार तैयारी", en: "Day-by-day preparation for organisers" },
        p: [{ hi: "हर दिन के प्रसंग के साथ आयोजकों की ज़िम्मेदारियाँ भी बदलती हैं। यह सूची समिति की बैठक में बाँट दें, ताकि हर प्रभारी पहले से जाने कि किस दिन क्या करना है:", en: "Each day's episode brings different duties for organisers. Share this list at the committee meeting so every lead knows in advance what each day needs:" }],
        list: [
          { hi: "पहला दिन: कलश, यात्रा मार्ग, बैंड, पानी, यातायात स्वयंसेवक, और व्यासपीठ पूजन की सामग्री।", en: "Day 1: kalash pots, the procession route, band, water, traffic volunteers and the vyaspeeth puja items." },
          { hi: "दूसरा दिन: बैठने की अतिरिक्त व्यवस्था, साउंड की जाँच और लाइव प्रसारण का परीक्षण।", en: "Day 2: extra seating, a sound check and a test of the live stream." },
          { hi: "तीसरा दिन: विद्यालयों और बच्चों के लिए निमंत्रण, बच्चों के बैठने का अलग स्थान।", en: "Day 3: invitations to schools and children, and a separate area for children to sit." },
          { hi: "चौथा दिन: जन्मोत्सव की झाँकी, पालना, सजावट, बधाई में बाँटने की मिठाई, फूलों की वर्षा।", en: "Day 4: the birth tableau, cradle, decoration, sweets to hand out and flower petals." },
          { hi: "पाँचवाँ दिन: गोवर्धन पूजा और छप्पन भोग की तैयारी; गौ सेवा से जुड़े दान की व्यवस्था।", en: "Day 5: Govardhan puja and chhappan bhog; arrangements for gifts towards cow care." },
          { hi: "छठा दिन: रुक्मिणी विवाह की झाँकी, बारात, विवाह गीत और सबसे बड़ी भीड़ की तैयारी।", en: "Day 6: the Rukmini wedding tableau, procession, wedding songs, and preparing for the largest crowd." },
          { hi: "सातवाँ दिन: हवन, पूर्णाहुति, विदाई, भंडारा, और कथा स्थल की सफ़ाई।", en: "Day 7: havan, purnahuti, farewell, bhandara and cleaning the venue." },
        ],
      },
      {
        h: { hi: "सात दिनों में श्रोताओं का अनुभव", en: "What listeners experience over seven days" },
        p: [{ hi: "पहले दो दिन श्रोता कथा की भूमिका और दार्शनिक प्रसंग सुनते हैं, जिनमें ध्यान लगाना थोड़ा कठिन लगता है। तीसरे दिन से ध्रुव और प्रह्लाद जैसी कहानियाँ सबको बाँध लेती हैं, और चौथे दिन जन्मोत्सव से कथा उत्सव बन जाती है। इसलिए आयोजक पहले दो दिन बुज़ुर्गों, महिलाओं और नियमित श्रोताओं को विशेष रूप से बुलाएँ, और बाद के दिनों के उत्सवों का प्रचार पहले से करें। जो श्रोता सातों दिन आते हैं, उन्हें कथा का पूरा क्रम समझ आता है; यही सप्ताह कथा का वास्तविक लाभ है।", en: "On the first two days listeners hear the introduction and the philosophical episodes, where it can be harder to stay focused. From day three, stories such as Dhruv and Prahlad hold everyone, and on day four the birth celebration turns the katha into a festival. So organisers should especially invite elders, women and regular listeners for the first two days, and publicise the later celebrations early. Those who come all seven days grasp the whole sweep of the katha, which is the real gift of a saptah." }],
      },
    ],
    faq: [
      { q: { hi: "भागवत कथा 7 दिन की क्यों होती है?", en: "Why is the Bhagwat Katha seven days long?" }, a: { hi: "परंपरा के अनुसार राजा परीक्षित ने मृत्यु से पहले के सात दिनों में शुकदेव जी से पूरी भागवत सुनी थी। उसी से सात दिन के भागवत सप्ताह की परंपरा बनी।", en: "Tradition says King Parikshit heard the whole Bhagwat from Shukdev ji in the seven days before his death. The seven-day Bhagwat Saptah follows from that." } },
      { q: { hi: "भागवत कथा में कृष्ण जन्मोत्सव किस दिन होता है?", en: "On which day is Krishna's birth celebrated?" }, a: { hi: "सामान्यतः चौथे दिन। कुछ कथा वाचक क्रम थोड़ा बदलते हैं, इसलिए अपने कथा वाचक से पुष्टि करें।", en: "Usually on day four. Some kathavachaks change the order slightly, so confirm with yours." } },
      { q: { hi: "रुक्मिणी विवाह किस दिन होता है?", en: "On which day is Rukmini's wedding?" }, a: { hi: "प्रायः छठे दिन, उत्सव के रूप में।", en: "Usually on day six, celebrated as a festival." } },
      { q: { hi: "क्या भागवत कथा 5 दिन में हो सकती है?", en: "Can a Bhagwat Katha be held in five days?" }, a: { hi: "हाँ, संक्षिप्त रूप में। प्रसंगों का क्रम कथा वाचक अवधि के अनुसार तय करते हैं।", en: "Yes, in a shorter form. The kathavachak arranges the episodes to fit the length." } },
      { q: { hi: "भागवत कथा में किस दिन सबसे अधिक भीड़ होती है?", en: "Which day draws the biggest crowd?" }, a: { hi: "प्रायः कृष्ण जन्मोत्सव (चौथा दिन), रुक्मिणी विवाह (छठा दिन) और अंतिम दिन के भंडारे में सबसे अधिक लोग आते हैं। इन दिनों बैठने, पानी और पार्किंग की अतिरिक्त व्यवस्था रखें।", en: "Usually Krishna's birth (day four), Rukmini's wedding (day six) and the last day's bhandara draw the most people. Add seating, water and parking on those days." } },
    ],
    related: ["bhagwat-katha-ke-niyam", "bhagwat-katha-samapan-bhandara", "bhagwat-katha-aayojan-kaise-karen"],
  },
  {
    slug: "bhagwat-katha-samagri-list",
    kind: "practical",
    approved: true,
    updated: "2026-12-23",
    title: { hi: "भागवत कथा सामग्री लिस्ट: पूजन, कलश यात्रा, व्यासपीठ और हवन", en: "Bhagwat Katha samagri list: puja, kalash yatra, vyaspeeth and havan" },
    description: {
      hi: "भागवत कथा सामग्री लिस्ट एक जगह: पूजन सामग्री, कलश यात्रा, व्यासपीठ सजावट, रोज़ की आरती, हवन सामग्री और भंडारे की तैयारी। प्रिंट करके समिति में बाँटें।",
      en: "The full Bhagwat Katha samagri list in one place: puja items, kalash yatra, vyaspeeth decoration, daily aarti, havan samagri and bhandara supplies.",
    },
    summary: {
      hi: "भागवत कथा की सामग्री कई चरणों में लगती है: पहले दिन का पूजन और कलश यात्रा, रोज़ की आरती, और अंतिम दिन का हवन। यह सूची आयोजकों के लिए एक आधार है। अंतिम सूची सदा अपने कथा वाचक या आचार्य जी से मिलाकर पक्की करें, क्योंकि परंपरा के अनुसार कुछ वस्तुएँ बदलती हैं।",
      en: "Samagri for a Bhagwat Katha is needed in stages: the first day's puja and kalash yatra, the daily aarti, and the havan on the last day. This list is a base for organisers. Always confirm the final list with your kathavachak or acharya, as some items vary by tradition.",
    },
    blocks: [
      {
        h: { hi: "सूची का उपयोग कैसे करें", en: "How to use this list" },
        p: [{ hi: "कथा से लगभग दो सप्ताह पहले यह सूची कथा वाचक की टीम को भेजें और पूछें कि क्या जोड़ना या हटाना है। फिर समिति में एक व्यक्ति को केवल सामग्री का प्रभारी बनाएँ। वह हर दिन की सामग्री अलग थैलों या डिब्बों में रखे, जिन पर दिन का नाम लिखा हो। इससे कथा के समय भागदौड़ नहीं होती। मात्रा श्रोताओं की संख्या और कथा के दिनों के अनुसार तय करें; यहाँ हम मात्रा नहीं दे रहे, क्योंकि वह हर आयोजन में अलग होती है।", en: "About two weeks before the katha, send this list to the kathavachak's team and ask what to add or remove. Then put one committee member in charge of samagri alone. Pack each day's items in separate bags or boxes labelled with the day, so there is no rushing during the katha. Decide quantities by the number of listeners and days; we do not give quantities here, because they differ for every event." }],
      },
      {
        h: { hi: "1. व्यासपीठ और पोथी पूजन की सामग्री", en: "1. For the vyaspeeth and pothi puja" },
        list: [
          { hi: "श्रीमद्भागवत महापुराण की पोथी (प्रायः कथा वाचक साथ लाते हैं; पहले पूछ लें)", en: "The Shrimad Bhagwat pothi (the kathavachak usually brings it; ask first)" },
          { hi: "व्यासपीठ के लिए चौकी या तख़्त, गद्दी, लाल और पीले वस्त्र", en: "A platform or chowki for the vyaspeeth, a cushion, red and yellow cloth" },
          { hi: "पोथी रखने का रेहल या छोटी चौकी, उस पर बिछाने का वस्त्र", en: "A book stand or small chowki for the pothi, with a cloth to cover it" },
          { hi: "रोली, कुमकुम, चंदन, अक्षत (साबुत चावल), हल्दी", en: "Roli, kumkum, sandalwood paste, akshat (unbroken rice), turmeric" },
          { hi: "फूल, फूलमाला (व्यासपीठ, पोथी और कथा वाचक के लिए), तुलसी दल", en: "Flowers, garlands (for the vyaspeeth, the pothi and the kathavachak), tulsi leaves" },
          { hi: "धूप, अगरबत्ती, घी का दीपक, रुई की बत्ती, माचिस", en: "Dhoop, incense sticks, a ghee lamp, cotton wicks, matches" },
          { hi: "पान, सुपारी, लौंग, इलायची, नारियल", en: "Betel leaves, betel nuts, cloves, cardamom, coconut" },
          { hi: "पंचामृत के लिए दूध, दही, घी, शहद, शक्कर; गंगाजल", en: "Milk, curd, ghee, honey and sugar for panchamrit; Ganga water" },
          { hi: "जनेऊ, मौली (कलावा), वस्त्र और दक्षिणा के लिफ़ाफ़े", en: "Sacred thread, mauli (kalava), cloth and envelopes for dakshina" },
        ],
      },
      {
        h: { hi: "2. कलश स्थापना और कलश यात्रा की सामग्री", en: "2. For the kalash sthapana and kalash yatra" },
        list: [
          { hi: "मुख्य कलश (तांबे या मिट्टी का), और यात्रा के लिए जितनी महिलाएँ, उतने कलश", en: "The main kalash (copper or clay), and one kalash for each woman in the yatra" },
          { hi: "आम के पत्ते, नारियल, लाल चुनरी या वस्त्र, मौली", en: "Mango leaves, coconuts, red chunri or cloth, mauli" },
          { hi: "कलश में डालने के लिए जल, गंगाजल, सिक्का, सुपारी, अक्षत, हल्दी की गाँठ", en: "Water, Ganga water, a coin, betel nut, akshat and a turmeric root to put in the kalash" },
          { hi: "कलश के नीचे रखने के लिए जौ या चावल और मिट्टी का पात्र", en: "Barley or rice and a clay dish to set beneath the kalash" },
          { hi: "यात्रा के लिए ध्वज, बैनर, ढोल या बैंड, और पीने के पानी की व्यवस्था", en: "Flags, a banner, drums or a band, and drinking water for the procession" },
        ],
        links: [{ label: { hi: "कलश यात्रा की तैयारी", en: "Kalash yatra preparation" }, path: "/guide/bhagwat-katha-kalash-yatra" }],
      },
      {
        h: { hi: "3. रोज़ की आरती और प्रसाद की सामग्री", en: "3. For the daily aarti and prasad" },
        list: [
          { hi: "आरती की थाली, कपूर, घी, बत्ती, घंटी, शंख", en: "Aarti plates, camphor, ghee, wicks, a bell, a conch" },
          { hi: "हर दिन के लिए ताज़ा फूल और फूलमालाएँ", en: "Fresh flowers and garlands for each day" },
          { hi: "प्रसाद: फल, मिठाई, पंचामृत, या स्थानीय परंपरा अनुसार", en: "Prasad: fruit, sweets, panchamrit, or as local custom has it" },
          { hi: "प्रसाद बाँटने के दोने, पत्तल, चम्मच और कूड़ेदान", en: "Leaf bowls, plates and spoons for prasad, and dustbins" },
        ],
      },
      {
        h: { hi: "4. विशेष दिनों की सामग्री", en: "4. For the special days" },
        p: [{ hi: "चौथे दिन कृष्ण जन्मोत्सव, पाँचवें दिन गोवर्धन पूजा और छठे दिन रुक्मिणी विवाह के लिए अलग सामग्री लगती है। जन्मोत्सव के लिए बाल गोपाल की झाँकी, पालना, नए वस्त्र, माखन-मिश्री, खिलौने और बधाई में बाँटने की टॉफ़ी या मिठाई। गोवर्धन पूजा के लिए छप्पन भोग या जितने व्यंजन संभव हों। रुक्मिणी विवाह के लिए विवाह का सामान, जैसे जयमाला, चुनरी, सिंदूर, और बारात के लिए बैंड या ढोल। यह सब आयोजक परिवार अपनी श्रद्धा और सामर्थ्य के अनुसार करता है; कोई भी वस्तु अनिवार्य दिखावे के लिए नहीं।", en: "Krishna's birth on day four, Govardhan puja on day five and Rukmini's wedding on day six each need their own items. For the janmotsav: a tableau of baby Krishna, a cradle, new clothes, makhan-mishri, toys and sweets to hand out. For Govardhan puja: chhappan bhog, or as many dishes as you can. For Rukmini's wedding: wedding items such as garlands, a chunri and sindoor, and drums or a band for the procession. The host family does all this according to its faith and means; nothing is required for show." }],
      },
      {
        h: { hi: "5. हवन और पूर्णाहुति की सामग्री", en: "5. For the havan and purnahuti" },
        list: [
          { hi: "हवन कुंड, आम की लकड़ी (समिधा), उपले", en: "A havan kund, mango wood (samidha), cow-dung cakes" },
          { hi: "हवन सामग्री का पैकेट, घी, जौ, तिल, चावल, शक्कर", en: "A packet of havan samagri, ghee, barley, sesame, rice, sugar" },
          { hi: "नवग्रह की समिधा, सूखा नारियल (गोला) पूर्णाहुति के लिए", en: "Navagraha samidha, and a dry coconut for the purnahuti" },
          { hi: "हवन के लिए आसन, स्रुवा (घी डालने का चम्मच), जल का लोटा", en: "Seats for the havan, a sruva (ladle for ghee), a pot of water" },
          { hi: "आग बुझाने के लिए रेत या पानी की बाल्टी पास में", en: "A bucket of sand or water nearby, for safety" },
        ],
      },
      {
        h: { hi: "6. भंडारे की तैयारी", en: "6. For the bhandara" },
        p: [{ hi: "भंडारा सामग्री की सूची भोजन की संख्या पर निर्भर है। अनुभवी हलवाई से मेन्यू और मात्रा तय करें। सामान्यतः आटा, चावल, दाल, सब्ज़ियाँ, घी या तेल, मसाले, शक्कर, दूध, पत्तल-दोने, पानी के कैंपर और बर्तन लगते हैं। भंडारे में भी सात्त्विक भोजन रखें, बिना प्याज़-लहसुन। बचे भोजन को फेंकने के बजाय गौशाला या ज़रूरतमंदों तक पहुँचाने की व्यवस्था पहले से रखें।", en: "The bhandara list depends on how many people you will feed. Settle the menu and quantities with an experienced cook. Usually you need flour, rice, lentils, vegetables, ghee or oil, spices, sugar, milk, leaf plates and bowls, water dispensers and vessels. Keep the bhandara sattvic too, without onion and garlic. Arrange in advance for leftovers to go to a gaushala or to people in need instead of being thrown away." }],
        links: [{ label: { hi: "समापन, हवन और भंडारा", en: "Closing, havan and bhandara" }, path: "/guide/bhagwat-katha-samapan-bhandara" }],
      },
      {
        h: { hi: "7. व्यवस्था की अन्य वस्तुएँ जो अक्सर भूल जाती हैं", en: "7. Things organisers often forget" },
        list: [
          { hi: "एक्सटेंशन बोर्ड, टॉर्च, अतिरिक्त बल्ब", en: "Extension boards, torches, spare bulbs" },
          { hi: "प्राथमिक चिकित्सा का डिब्बा", en: "A first-aid box" },
          { hi: "कथा वाचक और टीम के लिए गर्म पानी, शहद, अदरक; गला ठीक रखने का सामान", en: "Warm water, honey and ginger for the kathavachak and team, to keep their voices well" },
          { hi: "दान पेटी, रसीद बुक और हिसाब की डायरी", en: "A donation box, a receipt book and an accounts diary" },
          { hi: "जूते-चप्पल रखने का स्थान और टोकन", en: "A place and tokens for footwear" },
        ],
        links: [{ label: { hi: "पंडाल और साउंड व्यवस्था", en: "Pandal and sound arrangements" }, path: "/guide/pandal-aur-sound-vyavastha" }],
      },
      {
        h: { hi: "सामग्री का बजट कैसे बनाएँ", en: "Budgeting for samagri" },
        p: [{ hi: "सामग्री का खर्च आयोजन के आकार पर बहुत निर्भर करता है। हम कोई निश्चित राशि नहीं बताते, क्योंकि गाँव और शहर, 200 और 5,000 श्रोताओं में बहुत अंतर होता है। समिति पहले पूरी सूची बनाए, फिर स्थानीय पूजा भंडार से दो-तीन जगह भाव ले, और जो वस्तुएँ श्रद्धालु दान में दे सकते हैं, जैसे फूल, फल, दूध, उनकी अलग सूची बनाए। कथा के कुल खर्च को समझने के लिए हमारी खर्च वाली मार्गदर्शिका पढ़ें।", en: "Samagri costs depend heavily on the size of the event. We give no fixed figure, because a village and a city, or 200 and 5,000 listeners, are very different. The committee should first make the full list, then take quotes from two or three local puja shops, and keep a separate list of things devotees can donate, such as flowers, fruit and milk. To understand the katha's overall budget, read our cost guide." }],
        links: [{ label: { hi: "भागवत कथा का खर्च", en: "What a Bhagwat Katha costs" }, path: "/guide/bhagwat-katha-kharcha" }],
      },
      {
        h: { hi: "दिन-वार पैकिंग योजना", en: "A day-by-day packing plan" },
        p: [{ hi: "सामग्री खरीद लेना आधा काम है; सही दिन सही वस्तु मिलना बाकी आधा। अनुभवी आयोजक सामग्री को दिन के अनुसार अलग डिब्बों में रखते हैं। एक व्यावहारिक तरीका यह है:", en: "Buying the samagri is half the job; having the right item on the right day is the other half. Experienced organisers pack items into separate boxes by day. A practical approach:" }],
        list: [
          { hi: "डिब्बा 1 (पहला दिन): कलश, आम के पत्ते, नारियल, चुनरी, गणेश और पोथी पूजन की सामग्री।", en: "Box 1 (day one): kalash pots, mango leaves, coconuts, chunris, and items for the Ganesh and pothi puja." },
          { hi: "डिब्बा 2 (रोज़ का): आरती की थाली, कपूर, घी, बत्ती, धूप, माचिस; हर शाम इसे दोबारा भरें।", en: "Box 2 (daily): aarti plates, camphor, ghee, wicks, dhoop and matches; refill it every evening." },
          { hi: "डिब्बा 3 (चौथा दिन): जन्मोत्सव का पालना, बाल गोपाल के वस्त्र, खिलौने, माखन-मिश्री।", en: "Box 3 (day four): the cradle, baby Krishna's clothes, toys, makhan-mishri." },
          { hi: "डिब्बा 4 (छठा दिन): विवाह का सामान, जयमाला, चुनरी, सिंदूर।", en: "Box 4 (day six): wedding items, garlands, chunri, sindoor." },
          { hi: "डिब्बा 5 (अंतिम दिन): हवन कुंड, समिधा, हवन सामग्री, घी, गोला, दक्षिणा के लिफ़ाफ़े।", en: "Box 5 (last day): havan kund, samidha, havan samagri, ghee, dry coconut, dakshina envelopes." },
        ],
      },
      {
        h: { hi: "दान में मिलने वाली सामग्री का प्रबंधन", en: "Managing donated items" },
        p: [{ hi: "कथा के दिनों में श्रद्धालु फल, फूल, दूध, अनाज और मिठाई भेंट करते हैं। एक स्वयंसेवक इन्हें दर्ज करे और तय करे कि क्या प्रसाद में जाएगा, क्या भंडारे में, और क्या गौशाला या ज़रूरतमंदों को। फल और दूध जल्दी खराब होते हैं, इसलिए उन्हें उसी दिन उपयोग करें। अनाज और सूखी वस्तुएँ भंडारे के लिए सुरक्षित रखें। दान देने वालों के नाम सम्मान से लिखें; कई समितियाँ समापन के दिन उनका आभार मंच से व्यक्त करती हैं।", en: "During the katha, devotees offer fruit, flowers, milk, grain and sweets. One volunteer should record these and decide what goes to prasad, what to the bhandara, and what to a gaushala or people in need. Fruit and milk spoil quickly, so use them the same day; keep grain and dry goods for the bhandara. Record donors' names respectfully; many committees thank them from the stage on the closing day." }],
      },
    ],
    faq: [
      { q: { hi: "क्या भागवत की पोथी आयोजकों को लानी होती है?", en: "Do organisers need to provide the Bhagwat pothi?" }, a: { hi: "प्रायः कथा वाचक अपनी पोथी साथ लाते हैं। फिर भी पहले से पूछ लें; कई यजमान नई पोथी लेकर कथा के बाद घर के पूजा स्थान में रखते हैं।", en: "Usually the kathavachak brings their own pothi. Ask in advance anyway; many hosts buy a new one and keep it in their home shrine after the katha." } },
      { q: { hi: "हवन सामग्री में क्या-क्या होता है?", en: "What goes into havan samagri?" }, a: { hi: "बाज़ार में मिलने वाले हवन सामग्री पैकेट में जड़ी-बूटियाँ और सुगंधित वस्तुएँ होती हैं। साथ में घी, जौ, तिल, चावल, शक्कर, समिधा और पूर्णाहुति के लिए सूखा नारियल लगता है।", en: "Ready havan samagri packets contain herbs and fragrant materials. Alongside you need ghee, barley, sesame, rice, sugar, samidha wood and a dry coconut for the purnahuti." } },
      { q: { hi: "कलश यात्रा में कितने कलश चाहिए?", en: "How many kalash pots are needed for the yatra?" }, a: { hi: "जितनी महिलाएँ यात्रा में शामिल होंगी, उतने। पहले से नाम लिखवा लें, ताकि संख्या का अनुमान रहे।", en: "One for each woman taking part. Register names in advance so you know the number." } },
      { q: { hi: "पूजा सामग्री कहाँ से खरीदें?", en: "Where should we buy the puja samagri?" }, a: { hi: "स्थानीय पूजा भंडार से, जहाँ से कई आयोजक पहले ले चुके हों। दो-तीन दुकानों से सूची पर भाव लें, और जो वस्तुएँ श्रद्धालु दान कर सकते हैं, जैसे फूल और फल, उन्हें अलग रखें।", en: "From a local puja shop that other organisers have used. Get quotes on the list from two or three shops, and set aside items devotees can donate, such as flowers and fruit." } },
      { q: { hi: "क्या सामग्री की सूची हर कथा में एक जैसी होती है?", en: "Is the samagri list the same for every katha?" }, a: { hi: "मूल वस्तुएँ लगभग समान रहती हैं, पर क्षेत्र, परंपरा और कथा वाचक के अनुसार कुछ वस्तुएँ बदलती हैं। इसलिए अंतिम सूची सदा कथा वाचक की टीम से पक्की करें।", en: "The core items are much the same, but some change with the region, the tradition and the kathavachak. So always confirm the final list with the kathavachak's team." } },
    ],
    related: ["bhagwat-katha-vyavastha-suchi", "bhagwat-katha-kalash-yatra", "bhagwat-katha-ke-niyam"],
  },
  {
    slug: "bhagwat-katha-kalash-yatra",
    kind: "practical",
    approved: true,
    updated: "2026-12-23",
    title: { hi: "भागवत कथा कलश यात्रा: महत्व, विधि, मार्ग और पूरी तैयारी", en: "Bhagwat Katha kalash yatra: meaning, method, route and preparation" },
    description: {
      hi: "भागवत कथा में कलश यात्रा का महत्व क्या है और इसकी तैयारी कैसे करें? कलश यात्रा की विधि, नियम, मार्ग, सुरक्षा, पानी और भजन की पूरी जानकारी।",
      en: "What the kalash yatra means at a Bhagwat Katha and how to prepare it: the method, rules, route, safety, water and bhajans, all in one guide.",
    },
    summary: {
      hi: "कलश यात्रा भागवत कथा का पहला सार्वजनिक दृश्य है। जब सैकड़ों महिलाएँ पीले वस्त्रों में सिर पर कलश लेकर भजन गाती चलती हैं, तो पूरा गाँव या मोहल्ला जान जाता है कि कथा आरंभ हो रही है। यह मार्गदर्शिका कलश यात्रा के अर्थ और उसकी व्यावहारिक तैयारी, दोनों को समझाती है।",
      en: "The kalash yatra is the first public sight of a Bhagwat Katha. When hundreds of women in yellow walk singing bhajans with kalash pots on their heads, the whole village or neighbourhood knows the katha is beginning. This guide explains both what the kalash yatra means and how to prepare it.",
    },
    blocks: [
      {
        h: { hi: "कलश यात्रा का महत्व", en: "What the kalash yatra means" },
        p: [
          { hi: "भारतीय परंपरा में कलश को मंगल और पूर्णता का प्रतीक माना जाता है। जल से भरे कलश में देवताओं का आवाहन किया जाता है। कलश यात्रा में किसी पवित्र नदी, सरोवर या मंदिर से जल लेकर कथा स्थल तक लाया जाता है, जहाँ कलश की स्थापना होती है। माना जाता है कि इससे कथा स्थल पवित्र होता है और पूरे क्षेत्र को कथा का निमंत्रण मिल जाता है।", en: "In Indian tradition the kalash is a symbol of auspiciousness and completeness. Deities are invoked into a kalash filled with water. In the kalash yatra, water is drawn from a sacred river, pond or temple and carried to the katha venue, where the kalash is installed. This is held to sanctify the venue and to invite the whole area to the katha." },
          { hi: "कलश यात्रा सामाजिक रूप से भी महत्वपूर्ण है। यह गाँव की महिलाओं, बेटियों और परिवारों को कथा से जोड़ती है, और जो लोग कथा में नियमित नहीं आ पाते, वे भी इस दिन जुड़ते हैं।", en: "The yatra matters socially as well. It draws the women, daughters and families of the village into the katha, and people who cannot attend every day still join on this one." },
        ],
      },
      {
        h: { hi: "कलश यात्रा कब निकलती है", en: "When the kalash yatra takes place" },
        p: [{ hi: "सामान्यतः कथा के पहले दिन सुबह, कथा आरंभ से कुछ घंटे पहले। कुछ स्थानों पर यह कथा के एक दिन पहले निकलती है। समय ऐसा रखें कि दोपहर की तेज़ धूप से पहले यात्रा पूरी हो जाए। गर्मी के मौसम में सुबह 7 से 10 बजे के बीच का समय सबसे सुविधाजनक रहता है। अंतिम समय कथा वाचक और आचार्य जी के मुहूर्त के अनुसार तय करें।", en: "Usually on the morning of the first day, a few hours before the katha begins. In some places it is held the day before. Pick a time that finishes the yatra before the hottest part of the day; in summer, between 7 and 10 in the morning works best. Fix the final time by the muhurat the kathavachak and acharya give." }],
      },
      {
        h: { hi: "कलश यात्रा की विधि, चरण दर चरण", en: "The method, step by step" },
        list: [
          { hi: "जल स्रोत पर पूजन: नदी, तालाब या मंदिर पर आचार्य जी जल और कलशों का पूजन कराते हैं।", en: "Puja at the water source: at the river, pond or temple the acharya performs a puja of the water and the kalash pots." },
          { hi: "कलश भरना: हर कलश में जल भरकर आम के पत्ते और नारियल रखा जाता है, लाल वस्त्र या चुनरी से सजाया जाता है।", en: "Filling the kalash: each is filled with water, topped with mango leaves and a coconut and dressed with red cloth or a chunri." },
          { hi: "यात्रा: सबसे आगे ध्वज और बैंड, फिर पोथी को सिर पर लिए यजमान, फिर कलश लिए महिलाएँ, और अंत में श्रद्धालु।", en: "The procession: flags and band in front, then the yajman carrying the pothi on their head, then the women with kalash pots, and devotees at the back." },
          { hi: "भजन-कीर्तन: पूरे मार्ग में भजन और जयकारे; कई स्थानों पर रथ पर कथा वाचक भी साथ चलते हैं।", en: "Bhajans and chants along the whole route; in many places the kathavachak rides along on a chariot." },
          { hi: "स्थापना: कथा स्थल पर पहुँचकर मुख्य कलश की स्थापना और अन्य कलशों को निर्धारित स्थान पर रखा जाता है।", en: "Installation: at the venue the main kalash is installed and the others are set in their appointed place." },
        ],
      },
      {
        h: { hi: "मार्ग की योजना", en: "Planning the route" },
        p: [{ hi: "मार्ग दो से तीन किलोमीटर से अधिक न रखें; बुज़ुर्ग महिलाएँ और बच्चियाँ भी साथ चलती हैं। मार्ग पहले स्वयं चलकर देखें: कहाँ गड्ढे हैं, कहाँ भीड़ वाला चौराहा है, कहाँ बिजली के तार नीचे हैं। यदि मुख्य सड़क से होकर जाना है, तो स्थानीय थाने को लिखित सूचना दें और यातायात के लिए स्वयंसेवक लगाएँ। मार्ग में दो-तीन स्थानों पर पानी और छाया की व्यवस्था रखें।", en: "Keep the route under two to three kilometres; elderly women and young girls walk too. Walk the route yourself first: note potholes, busy crossings and low electric wires. If it uses a main road, inform the local police station in writing and post volunteers for traffic. Set up water and shade at two or three points along the way." }],
      },
      {
        h: { hi: "कलश यात्रा के नियम", en: "Rules for the kalash yatra" },
        list: [
          { hi: "स्नान के बाद, स्वच्छ वस्त्र में कलश उठाएँ। कई स्थानों पर पीले या लाल वस्त्र की परंपरा है।", en: "Carry the kalash after bathing, in clean clothes. Many places follow a custom of yellow or red." },
          { hi: "पूरे मार्ग में कलश को भूमि पर न रखें। थकान हो तो किसी साथी को सौंप दें।", en: "Do not put the kalash on the ground along the route. If tired, hand it to a companion." },
          { hi: "कलश में भरा जल अपवित्र न हो, इसलिए यात्रा में भोजन या बातचीत में ध्यान न भटकाएँ।", en: "Keep the water pure: no eating on the way, and keep the mind on the bhajans rather than chatter." },
          { hi: "गर्भवती, अस्वस्थ या बहुत बुज़ुर्ग महिलाओं पर कलश उठाने का दबाव न डालें; वे बिना कलश के भी यात्रा में शामिल हो सकती हैं।", en: "Put no pressure on pregnant, unwell or very elderly women to carry a kalash; they can join the procession without one." },
        ],
        links: [{ label: { hi: "भागवत कथा के सभी नियम", en: "All Bhagwat Katha rules" }, path: "/guide/bhagwat-katha-ke-niyam" }],
      },
      {
        h: { hi: "सुरक्षा और व्यवस्था", en: "Safety and logistics" },
        p: [{ hi: "हर 20 से 25 महिलाओं के साथ एक स्वयंसेवक रखें। मार्ग के दोनों ओर रस्सी या स्वयंसेवकों की कतार बड़ी भीड़ में मदद करती है। नदी या तालाब से जल लेते समय गहरे पानी से दूर रहें; किनारे पर दो-तीन तैराक स्वयंसेवक रहें। एक छोटी गाड़ी पीछे चले जिसमें पानी, प्राथमिक चिकित्सा और थकी महिलाओं के बैठने की जगह हो। बैंड या डीजे की ध्वनि सीमित रखें; कलश यात्रा भजन की यात्रा है।", en: "Assign one volunteer for every 20 to 25 women. In large crowds, a rope or a line of volunteers along both sides helps. When drawing water from a river or pond, stay away from deep water and keep two or three volunteers who can swim on the bank. Have a small vehicle follow with water, first aid and room for anyone who gets tired. Keep the band or DJ volume modest; the yatra is a procession of bhajans." }],
      },
      {
        h: { hi: "पंजीकरण और गिनती", en: "Registration and numbers" },
        p: [{ hi: "कथा से एक सप्ताह पहले कलश उठाने वाली महिलाओं के नाम लिखवाएँ। इससे कलश, चुनरी और नारियल की संख्या तय करने में आसानी होती है। कई गाँवों में हर घर से एक कलश की परंपरा है। यदि कलश समिति की ओर से दिए जा रहे हैं, तो यात्रा के बाद उन्हें वापस लेने या महिलाओं को स्मृति के रूप में देने का निर्णय पहले से कर लें।", en: "Register the women who will carry a kalash a week before the katha. That makes it easy to count kalash pots, chunris and coconuts. Many villages follow a custom of one kalash from every home. If the committee provides the pots, decide beforehand whether they will be collected afterwards or given to the women as keepsakes." }],
      },
      {
        h: { hi: "फ़ोटो, वीडियो और प्रचार", en: "Photos, video and publicity" },
        p: [{ hi: "कलश यात्रा कथा का सबसे सुंदर दृश्य होता है। एक व्यक्ति को फ़ोटो और ड्रोन या ऊँचे स्थान से वीडियो की ज़िम्मेदारी दें। यही तस्वीरें बाद में अगले आयोजन के निमंत्रण और सोशल मीडिया पर काम आती हैं। महिलाओं की तस्वीरें सार्वजनिक करने से पहले परिवारों की सहमति का ध्यान रखें।", en: "The kalash yatra is the most beautiful sight of the katha. Give one person charge of photos and of video from a drone or a high point. These pictures later serve the next invitation and social media. Respect families' consent before publishing pictures of women." }],
        links: [{ label: { hi: "निमंत्रण कार्ड और संदेश", en: "Invitation cards and messages" }, path: "/guide/bhagwat-katha-nimantran-card" }],
      },
      {
        h: { hi: "मौसम के अनुसार तैयारी", en: "Preparing for the season" },
        p: [{ hi: "गर्मी में कलश यात्रा सुबह जल्दी निकालें, मार्ग में ठंडे पानी और ओआरएस की व्यवस्था रखें, और सिर ढकने के लिए चुनरी या गमछा हो। वर्षा ऋतु में फिसलन वाले रास्तों से बचें और यात्रा का वैकल्पिक छोटा मार्ग पहले से सोचें। सर्दियों में सुबह की धुंध और ठंड के कारण यात्रा थोड़ी देर से, धूप निकलने के बाद रखें। बुज़ुर्गों और बच्चियों के लिए मार्ग के बीच में बैठने की जगह हर मौसम में उपयोगी है।", en: "In summer, set out early, keep cold water and ORS along the route, and make sure heads are covered with a chunri or scarf. In the monsoon, avoid slippery paths and plan a shorter fallback route. In winter, morning fog and cold mean starting a little later, after the sun is up. A place to rest midway helps elderly women and young girls in every season." }],
      },
      {
        h: { hi: "भजन, जयकारे और अनुशासन", en: "Bhajans, chants and order" },
        p: [{ hi: "कलश यात्रा भजन की यात्रा है। आगे चलने वाली भजन मंडली या रथ पर लगे स्पीकर से भजन-कीर्तन हो, और बीच-बीच में “बोलो श्री कृष्ण चंद्र भगवान की जय” या “जय श्री राम” जैसे जयकारे लगें। फ़िल्मी धुनों वाले तेज़ डीजे गानों से बचें; इससे यात्रा का भाव बदल जाता है। एक स्वयंसेवक आगे और एक पीछे रहे, ताकि कतार न टूटे और कोई पीछे न छूटे।", en: "The kalash yatra is a procession of devotion. Bhajans should come from a singing group at the front or speakers on the chariot, with chants such as “Bolo Shri Krishna Chandra Bhagwan ki jai” or “Jai Shri Ram” along the way. Avoid loud DJ songs set to film tunes, which change the spirit of the yatra. Keep one volunteer at the front and one at the back so the line holds and no one is left behind." }],
      },
      {
        h: { hi: "कलश यात्रा के बाद पहला दिन", en: "After the yatra on day one" },
        p: [{ hi: "कलश यात्रा से लौटकर अधिकतर महिलाएँ थकी होती हैं, और उसी दोपहर कथा आरंभ होती है। इसलिए यात्रा के बाद हल्का जलपान, जैसे शरबत, फल या प्रसाद, कथा स्थल पर ही रखें। कलश स्थापना के बाद कुछ समय विश्राम का दें, फिर व्यासपीठ पूजन और कथा आरंभ करें। पहले दिन की कथा का समय थोड़ा देर से रखना भी व्यावहारिक रहता है।", en: "Coming back from the kalash yatra, most women are tired, and the katha begins that same afternoon. So keep light refreshments, such as sherbet, fruit or prasad, at the venue after the yatra. Allow a short rest after the kalash is installed, then begin the vyaspeeth puja and the katha. Starting the first day's katha a little later is also practical." }],
      },
    ],
    faq: [
      { q: { hi: "भागवत कथा में कलश यात्रा का क्या महत्व है?", en: "Why is there a kalash yatra at a Bhagwat Katha?" }, a: { hi: "कलश को मंगल और पूर्णता का प्रतीक माना जाता है। पवित्र जल से भरे कलशों की यात्रा से कथा स्थल पवित्र होता है और पूरे क्षेत्र को कथा का निमंत्रण मिलता है।", en: "The kalash is a symbol of auspiciousness and completeness. Carrying pots of sacred water sanctifies the venue and invites the whole area to the katha." } },
      { q: { hi: "क्या पुरुष भी कलश उठा सकते हैं?", en: "Can men carry a kalash too?" }, a: { hi: "परंपरा में प्रायः महिलाएँ और कन्याएँ कलश उठाती हैं, और यजमान सिर पर पोथी रखकर चलते हैं। स्थानीय परंपरा के अनुसार यह बदल सकता है।", en: "By custom women and girls carry the kalash, and the yajman carries the pothi on their head. Local custom may differ." } },
      { q: { hi: "कलश यात्रा के बाद कलश के जल का क्या करें?", en: "What happens to the kalash water afterwards?" }, a: { hi: "मुख्य कलश कथा भर स्थापित रहता है। कथा के बाद आचार्य जी के निर्देश से जल को पौधों में, तुलसी में या पवित्र स्थान पर अर्पित किया जाता है।", en: "The main kalash stays installed through the katha. Afterwards, as the acharya directs, the water is offered to plants, to the tulsi or at a sacred place." } },
      { q: { hi: "कलश यात्रा में कितना समय लगता है?", en: "How long does the kalash yatra take?" }, a: { hi: "दो-तीन किलोमीटर के मार्ग में पूजन सहित प्रायः दो से तीन घंटे। भीड़ और मौसम के अनुसार समय बढ़ सकता है।", en: "For a two to three kilometre route, usually two to three hours including the puja. Crowds and weather can stretch it." } },
    ],
    related: ["bhagwat-katha-ke-niyam", "bhagwat-katha-samagri-list", "bhagwat-katha-7-din-ki-kyon"],
  },
  {
    slug: "bhagwat-katha-kab-karani-chahiye",
    kind: "practical",
    approved: true,
    updated: "2026-12-23",
    title: { hi: "भागवत कथा कब करानी चाहिए? शुभ समय, महीने और मुहूर्त कैसे चुनें", en: "When should you hold a Bhagwat Katha? Choosing the season, month and muhurat" },
    description: {
      hi: "भागवत कथा कब करानी चाहिए? कौन-से महीने और अवसर शुभ माने जाते हैं, मुहूर्त कैसे निकलवाएँ, और 2027 में कथा की योजना कितने समय पहले शुरू करें।",
      en: "When to hold a Bhagwat Katha: which months and occasions are considered auspicious, how to get a muhurat, and how far ahead to plan a katha in 2027.",
    },
    summary: {
      hi: "“भागवत कथा कब करानी चाहिए” और “भागवत कथा का मुहूर्त 2027” जैसे प्रश्न आयोजक बहुत खोजते हैं। सच यह है कि शास्त्रों में भागवत श्रवण को हर समय कल्याणकारी कहा गया है, फिर भी कुछ अवसर और महीने परंपरा में विशेष माने जाते हैं। यहाँ समय चुनने के धार्मिक और व्यावहारिक, दोनों पहलू हैं।",
      en: "Organisers often search “when should a Bhagwat Katha be held” and “Bhagwat Katha muhurat 2027”. The truth is that tradition calls hearing the Bhagwat beneficial at any time, yet some occasions and months are held to be especially good. Here are both the religious and the practical sides of choosing a time.",
    },
    blocks: [
      {
        h: { hi: "पहली बात: भागवत कथा कभी भी हो सकती है", en: "First: a Bhagwat Katha can be held at any time" },
        p: [
          { hi: "परंपरा के अनुसार भगवान की कथा सुनने के लिए कोई समय अशुभ नहीं होता। भागवत माहात्म्य में कथा को हर युग और हर समय कल्याणकारी बताया गया है। इसलिए यदि आपके परिवार में श्रद्धा और साधन, दोनों हैं, तो केवल “सही महीने” की प्रतीक्षा में आयोजन वर्षों तक न टालें।", en: "By tradition, no time is inauspicious for hearing God's story. The Bhagwat Mahatmya calls the katha beneficial in every age and at every time. So if your family has both the faith and the means, do not put the event off for years waiting for the “right month”." },
          { hi: "फिर भी तिथि तय करते समय कुछ धार्मिक अवसर और बहुत सी व्यावहारिक बातें देखी जाती हैं, ताकि अधिक से अधिक लोग कथा का लाभ ले सकें।", en: "Still, when fixing dates, families look at certain religious occasions and many practical factors, so that as many people as possible can benefit." },
        ],
      },
      {
        h: { hi: "परंपरा में विशेष माने जाने वाले अवसर", en: "Occasions tradition holds special" },
        list: [
          { hi: "पितृ पक्ष (श्राद्ध पक्ष): पितरों की शांति और मोक्ष की कामना से भागवत कथा कराने की बहुत पुरानी परंपरा है।", en: "Pitru Paksha (the fortnight for ancestors): there is a long tradition of holding a Bhagwat Katha for the peace and liberation of ancestors." },
          { hi: "अधिक मास (पुरुषोत्तम मास): जिस वर्ष अधिक मास आता है, उसमें कथा, दान और जप का विशेष महत्व माना जाता है।", en: "Adhik Maas (Purushottam Maas): in years with this extra month, katha, charity and japa are held to carry special merit." },
          { hi: "कार्तिक, माघ और वैशाख मास: इन्हें स्नान, दान और भगवान की कथा के लिए श्रेष्ठ महीने माना जाता है।", en: "The months of Kartik, Magh and Vaishakh: considered excellent for holy baths, charity and God's katha." },
          { hi: "श्रावण मास: शिव महापुराण कथा के लिए विशेष, पर भागवत कथा भी होती है।", en: "Shravan: special for the Shiv Mahapuran katha, though Bhagwat Kathas are held too." },
          { hi: "परिवार के अवसर: गृह प्रवेश, विवाह की वर्षगाँठ, किसी प्रियजन की पुण्यतिथि, मनोकामना पूरी होने पर, या नए मंदिर की प्राण प्रतिष्ठा के बाद।", en: "Family occasions: a housewarming, a wedding anniversary, the death anniversary of a loved one, a wish fulfilled, or after the consecration of a new temple." },
        ],
        links: [{ label: { hi: "पितृ पक्ष में भागवत कथा", en: "Bhagwat Katha in Pitru Paksha" }, path: "/guide/pitru-paksha-bhagwat-katha" }],
      },
      {
        h: { hi: "मुहूर्त कैसे निकलवाएँ", en: "How to get the muhurat" },
        p: [
          { hi: "हम इस पृष्ठ पर कोई मुहूर्त या तिथि नहीं दे रहे, क्योंकि मुहूर्त स्थान, पंचांग और यजमान की कुंडली के अनुसार बदलता है, और गलत तिथि बताना उचित नहीं। मुहूर्त निकलवाने का सही तरीका यह है: अपने कुल पुरोहित या किसी विद्वान ज्योतिषी से संपर्क करें, उन्हें दो-तीन संभावित सप्ताह बताएँ, और फिर कथा वाचक की उपलब्ध तिथियों से मिलान करें।", en: "We give no muhurat or dates on this page, because a muhurat changes with the place, the panchang and the host's horoscope, and it would be wrong to quote a date. The right way: contact your family priest or a learned astrologer, give them two or three possible weeks, and then match these with the kathavachak's free dates." },
          { hi: "व्यवहार में प्रायः क्रम उल्टा होता है: पहले कथा वाचक की खाली तिथियाँ पता की जाती हैं, फिर उनमें से शुभ तिथि चुनी जाती है। प्रसिद्ध कथा वाचकों की तिथियाँ महीनों पहले भर जाती हैं, इसलिए यह तरीका अधिक व्यावहारिक है।", en: "In practice the order is often the other way round: first find the kathavachak's free dates, then choose an auspicious one among them. Well-known kathavachaks are booked months ahead, so this is the more practical route." },
        ],
      },
      {
        h: { hi: "व्यावहारिक बातें जो तिथि तय करती हैं", en: "Practical factors that decide the dates" },
        list: [
          { hi: "खेती का मौसम: गाँव में बुवाई और कटाई के समय लोग खेतों में व्यस्त रहते हैं। रबी कटाई के बाद (अप्रैल-मई) और खरीफ़ के बाद (अक्टूबर-दिसंबर) का समय लोकप्रिय है।", en: "The farming season: villagers are busy in the fields at sowing and harvest. The weeks after the rabi harvest (April–May) and after kharif (October–December) are popular." },
          { hi: "मौसम: भीषण गर्मी, भारी वर्षा और कड़ी ठंड में खुले पंडाल की कथा कठिन होती है। वर्षा ऋतु में पंडाल वाटरप्रूफ़ होना चाहिए।", en: "Weather: fierce heat, heavy rain and hard cold make an open pandal difficult. In the monsoon the pandal must be waterproof." },
          { hi: "परीक्षाएँ और त्योहार: बच्चों की बोर्ड परीक्षाओं और बड़े त्योहारों, जैसे दीपावली और छठ, के समय लोग कम आ पाते हैं।", en: "Exams and festivals: fewer people come during board exams and big festivals such as Diwali and Chhath." },
          { hi: "विवाह का मौसम: विवाह के दिनों में हलवाई, टेंट और साउंड वाले व्यस्त और महँगे होते हैं।", en: "Wedding season: caterers, tent and sound suppliers are busy and more expensive." },
          { hi: "स्थानीय मेले और चुनाव: इन दिनों अनुमति और भीड़ प्रबंधन कठिन होता है।", en: "Local fairs and elections: permissions and crowd control are harder at these times." },
        ],
      },
      {
        h: { hi: "कितने समय पहले योजना शुरू करें", en: "How far ahead to start planning" },
        p: [{ hi: "हमारा सुझाव है कि कथा से कम से कम तीन से छह महीने पहले कथा वाचक से संपर्क करें। बड़े आयोजन या लोकप्रिय महीनों, जैसे पितृ पक्ष और कार्तिक, के लिए छह महीने से एक वर्ष पहले। 2027 में कथा कराना चाहते हैं, तो अभी से कार्यालय से संभावित तिथियों पर बात शुरू करना ठीक रहेगा। तिथि पक्की होने के बाद ही पंडाल, हलवाई और साउंड बुक करें।", en: "We suggest contacting the kathavachak at least three to six months before the katha; for a large event or a popular month such as Pitru Paksha or Kartik, six months to a year ahead. If you want a katha in 2027, now is a good time to start talking to the office about possible dates. Book the pandal, caterer and sound only after the dates are confirmed." }],
        links: [{ label: { hi: "तिथि के लिए संपर्क करें", en: "Ask about dates" }, path: "/katha-aayojan" }],
      },
      {
        h: { hi: "दिन का कौन-सा समय अच्छा है", en: "Which time of day is best" },
        p: [{ hi: "अधिकतर भागवत कथाएँ दोपहर बाद होती हैं, क्योंकि सुबह का समय पूजा, पाठ और घर के कामों का होता है। शहरों में शाम का समय भी लोकप्रिय है, ताकि नौकरी करने वाले लोग आ सकें। गर्मियों में दोपहर की कथा के लिए पंडाल में पंखे और ठंडे पानी की व्यवस्था रखें। जो भी समय चुनें, सातों दिन उसी समय रखें।", en: "Most Bhagwat Kathas are held in the afternoon, because the mornings go to puja, recitation and housework. In cities the evening is popular too, so working people can come. For an afternoon katha in summer, provide fans and cold water in the pandal. Whatever time you choose, keep it the same all seven days." }],
      },
      {
        h: { hi: "कथा वाचक की उपलब्धता कैसे देखें", en: "Checking the kathavachak's availability" },
        p: [{ hi: "बाल व्यास मानस जी महाराज की आने वाली कथाएँ इस वेबसाइट के कार्यक्रम पृष्ठ पर दिखती हैं। जो तिथियाँ वहाँ नहीं हैं, उनके बारे में कार्यालय से पूछें। अपने क्षेत्र, संभावित महीने, कथा का प्रकार और अनुमानित श्रोता संख्या बताने से उत्तर जल्दी और सही मिलता है।", en: "Bal Vyas Manas Ji Maharaj's upcoming kathas appear on this site's events page. For dates not listed there, ask the office. Telling them your area, the likely month, the type of katha and the expected audience gets a quicker, more accurate answer." }],
        links: [{ label: { hi: "आगामी कथाएँ", en: "Upcoming kathas" }, path: "/events" }],
      },
      {
        h: { hi: "सार", en: "In short" },
        p: [{ hi: "भागवत कथा का सबसे शुभ समय वह है जब परिवार श्रद्धा से तैयार हो और अधिक से अधिक लोग सुन सकें। धार्मिक अवसर, जैसे पितृ पक्ष, अधिक मास और कार्तिक, विशेष माने जाते हैं, पर अंतिम तिथि मुहूर्त, कथा वाचक की उपलब्धता और गाँव की सुविधा को मिलाकर तय करें।", en: "The most auspicious time for a Bhagwat Katha is when the family is ready in faith and the most people can hear it. Occasions such as Pitru Paksha, Adhik Maas and Kartik are held special, but fix the final dates by combining the muhurat, the kathavachak's availability and what suits your village." }],
      },
      {
        h: { hi: "अलग-अलग अवसरों के लिए सुझाव", en: "Suggestions for different occasions" },
        list: [
          { hi: "गृह प्रवेश के बाद: नए घर में पहली बड़ी पूजा के रूप में कथा; गृह प्रवेश के कुछ सप्ताह बाद की तिथि सुविधाजनक रहती है, जब घर पूरी तरह बस जाए।", en: "After a housewarming: the katha as the first big puja in the new home; a date a few weeks later works well, once the household has settled in." },
          { hi: "मंदिर की प्राण प्रतिष्ठा या वार्षिकोत्सव: मंदिर समिति प्रायः वार्षिकोत्सव पर कथा रखती है, ताकि हर वर्ष एक निश्चित समय बन जाए।", en: "A temple consecration or anniversary: temple committees often hold a katha on the anniversary, so it becomes a fixed time each year." },
          { hi: "पुण्यतिथि: किसी प्रियजन की वार्षिक पुण्यतिथि के आसपास, या पितृ पक्ष में।", en: "Death anniversaries: around a loved one's yearly anniversary, or in Pitru Paksha." },
          { hi: "मनोकामना पूर्ण होने पर: संतान, स्वास्थ्य या किसी संकल्प की पूर्ति के बाद धन्यवाद के रूप में।", en: "When a wish is fulfilled: as thanks after a child's birth, recovery from illness or a vow fulfilled." },
          { hi: "गाँव या मोहल्ले की सामूहिक कथा: फ़सल के बाद, जब सबके पास समय और साधन दोनों हों।", en: "A village or neighbourhood katha: after the harvest, when everyone has both time and means." },
        ],
      },
      {
        h: { hi: "तिथि तय करने का क्रम", en: "A sequence for fixing the dates" },
        list: [
          { hi: "परिवार या समिति में दो-तीन संभावित महीने तय करें।", en: "Agree on two or three possible months within the family or committee." },
          { hi: "कथा वाचक के कार्यालय से उन महीनों की खाली तिथियाँ पूछें।", en: "Ask the kathavachak's office which dates are free in those months." },
          { hi: "उन तिथियों में से कुल पुरोहित या ज्योतिषी से मुहूर्त निकलवाएँ।", en: "Have your family priest or astrologer choose a muhurat among those dates." },
          { hi: "तिथि पक्की होते ही कथा वाचक को लिखित पुष्टि भेजें, फिर पंडाल, हलवाई और साउंड बुक करें।", en: "As soon as the date is fixed, send written confirmation to the kathavachak, then book the pandal, caterer and sound." },
        ],
      },
    ],
    faq: [
      { q: { hi: "भागवत कथा किस महीने में करानी चाहिए?", en: "In which month should a Bhagwat Katha be held?" }, a: { hi: "भागवत कथा किसी भी महीने में हो सकती है। परंपरा में पितृ पक्ष, अधिक मास, कार्तिक, माघ और वैशाख विशेष माने जाते हैं। व्यावहारिक रूप से फ़सल कटाई के बाद का समय लोकप्रिय है।", en: "It can be held in any month. Tradition holds Pitru Paksha, Adhik Maas, Kartik, Magh and Vaishakh special. In practice, the weeks after the harvest are popular." } },
      { q: { hi: "भागवत कथा का मुहूर्त 2027 कहाँ से जानें?", en: "Where do I find the Bhagwat Katha muhurat for 2027?" }, a: { hi: "मुहूर्त स्थान और यजमान के अनुसार बदलता है। अपने कुल पुरोहित या ज्योतिषी से निकलवाएँ, और उसे कथा वाचक की उपलब्ध तिथियों से मिलाएँ।", en: "The muhurat depends on the place and the host. Have your family priest or an astrologer work it out, and match it with the kathavachak's available dates." } },
      { q: { hi: "क्या खरमास में भागवत कथा हो सकती है?", en: "Can a Bhagwat Katha be held during Kharmas?" }, a: { hi: "खरमास में विवाह जैसे मांगलिक कार्य नहीं होते, पर भगवान की कथा और भजन पर रोक नहीं मानी जाती। फिर भी अपने आचार्य जी से पूछ लें।", en: "Weddings and similar ceremonies are avoided in Kharmas, but God's katha and bhajans are not held to be barred. Ask your acharya to be sure." } },
      { q: { hi: "कथा वाचक की बुकिंग कितने समय पहले करें?", en: "How far ahead should I book the kathavachak?" }, a: { hi: "कम से कम तीन से छह महीने पहले; लोकप्रिय महीनों के लिए इससे भी पहले।", en: "At least three to six months ahead, and earlier for popular months." } },
      { q: { hi: "क्या बरसात के मौसम में कथा करा सकते हैं?", en: "Can we hold a katha in the rainy season?" }, a: { hi: "हाँ, पर वाटरप्रूफ़ पंडाल, ऊँची भूमि और बिजली की सुरक्षा का विशेष ध्यान रखें। कई आयोजक इस मौसम में हॉल या मंदिर परिसर चुनते हैं।", en: "Yes, but take special care with a waterproof pandal, raised ground and electrical safety. Many organisers choose a hall or temple compound in this season." } },
      { q: { hi: "क्या जन्मदिन या विवाह की वर्षगाँठ पर कथा करा सकते हैं?", en: "Can a katha mark a birthday or wedding anniversary?" }, a: { hi: "हाँ। बहुत से परिवार किसी शुभ अवसर पर धन्यवाद के रूप में कथा कराते हैं। तिथि उस अवसर के आसपास की रखें और मुहूर्त आचार्य जी से निकलवाएँ।", en: "Yes. Many families hold a katha as thanks on a happy occasion. Choose dates near the occasion and have the acharya pick the muhurat." } },
    ],
    related: ["pitru-paksha-bhagwat-katha", "bhagwat-katha-aayojan-kaise-karen", "bhagwat-katha-7-din-ki-kyon"],
  },
  {
    slug: "pitru-paksha-bhagwat-katha",
    kind: "practical",
    approved: true,
    updated: "2026-12-23",
    title: { hi: "पितृ पक्ष में भागवत कथा: पितरों के लिए कथा का महत्व और आयोजन", en: "Bhagwat Katha in Pitru Paksha: why families hold it for their ancestors" },
    description: {
      hi: "पितृ पक्ष में भागवत कथा क्यों कराई जाती है? पितरों की शांति के लिए भागवत कथा का महत्व, गोकर्ण-धुंधकारी प्रसंग, और श्राद्ध पक्ष में कथा की तैयारी।",
      en: "Why families hold a Bhagwat Katha in Pitru Paksha: its meaning for the peace of ancestors, the story of Gokarna and Dhundhukari, and how to prepare.",
    },
    summary: {
      hi: "पितृ पक्ष में भागवत कथा कराने की परंपरा उत्तर भारत में बहुत पुरानी है। बहुत से परिवार अपने दिवंगत माता-पिता या पूर्वजों की स्मृति में कथा कराते हैं। यह मार्गदर्शिका बताती है कि यह परंपरा क्यों है, और ऐसी कथा की तैयारी कैसे करें।",
      en: "Holding a Bhagwat Katha in Pitru Paksha is an old tradition in north India. Many families hold one in memory of departed parents or ancestors. This guide explains why the tradition exists and how to prepare such a katha.",
    },
    blocks: [
      {
        h: { hi: "पितृ पक्ष क्या है", en: "What Pitru Paksha is" },
        p: [{ hi: "पितृ पक्ष, जिसे श्राद्ध पक्ष भी कहते हैं, भाद्रपद पूर्णिमा से आश्विन अमावस्या तक का लगभग पंद्रह दिन का समय है। इन दिनों में परिवार अपने पूर्वजों को श्रद्धा से स्मरण करते हैं, तर्पण, श्राद्ध और दान करते हैं। माना जाता है कि इस समय किया गया पुण्य कार्य पितरों तक पहुँचता है।", en: "Pitru Paksha, also called Shraddh Paksha, is a period of about fifteen days from the full moon of Bhadrapad to the new moon of Ashwin. In these days families remember their ancestors with reverence and offer tarpan, shraddh and charity. Good deeds done in this time are believed to reach the ancestors." }],
      },
      {
        h: { hi: "पितरों के लिए भागवत कथा क्यों", en: "Why a Bhagwat Katha for ancestors" },
        p: [
          { hi: "भागवत माहात्म्य में गोकर्ण और धुंधकारी की कथा आती है। धुंधकारी ने जीवन भर बुरे कर्म किए और मृत्यु के बाद प्रेत योनि में भटकता रहा। उसके भाई गोकर्ण ने सात दिन तक श्रीमद्भागवत की कथा कराई, और कथा के प्रभाव से धुंधकारी को मुक्ति मिली। परंपरा में इसी प्रसंग के आधार पर माना जाता है कि भागवत कथा पितरों को शांति और सद्गति देती है।", en: "The Bhagwat Mahatmya tells the story of Gokarna and Dhundhukari. Dhundhukari did wrong all his life and after death wandered as a restless spirit. His brother Gokarna held a seven-day recital of the Shrimad Bhagwat, and through the katha Dhundhukari was freed. On the basis of this story, tradition holds that a Bhagwat Katha gives peace and a good destiny to ancestors." },
          { hi: "इसके साथ एक भावनात्मक कारण भी है: कथा के सात दिन परिवार को एक साथ बैठने, पूर्वजों को याद करने और उनके जीवन से जुड़ी बातें नई पीढ़ी तक पहुँचाने का अवसर देते हैं।", en: "There is an emotional reason too: the seven days bring the family together to remember the ancestors and pass their stories on to the next generation." },
        ],
      },
      {
        h: { hi: "क्या कथा केवल पितृ पक्ष में ही होती है?", en: "Is the katha only for Pitru Paksha?" },
        p: [{ hi: "नहीं। पितरों के निमित्त भागवत कथा किसी भी समय कराई जा सकती है, जैसे किसी प्रियजन की पहली या वार्षिक पुण्यतिथि पर, या गया श्राद्ध के बाद। पितृ पक्ष को विशेष इसलिए माना जाता है क्योंकि ये दिन ही पितरों के स्मरण के लिए हैं। ध्यान रखें कि पितृ पक्ष में कथा वाचकों की माँग बहुत अधिक होती है, इसलिए बुकिंग जल्दी करें।", en: "No. A katha for ancestors can be held at any time, for example on a loved one's first or yearly death anniversary, or after a shraddh at Gaya. Pitru Paksha is considered special because those days are set aside for remembering ancestors. Bear in mind that kathavachaks are in very high demand in Pitru Paksha, so book early." }],
        links: [{ label: { hi: "भागवत कथा कब करानी चाहिए", en: "When to hold a Bhagwat Katha" }, path: "/guide/bhagwat-katha-kab-karani-chahiye" }],
      },
      {
        h: { hi: "पितरों के निमित्त कथा का संकल्प", en: "The sankalp for ancestors" },
        p: [{ hi: "पहले दिन के पूजन में आचार्य जी यजमान से संकल्प कराते हैं, जिसमें पितरों का नाम और गोत्र लिया जाता है। इसलिए पहले से उन पूर्वजों के नाम, गोत्र और संबंध एक कागज़ पर लिख लें जिनके निमित्त कथा हो रही है। कई परिवार कथा स्थल पर पूर्वजों के चित्र भी रखते हैं और प्रतिदिन उन पर पुष्प अर्पित करते हैं।", en: "In the first day's puja, the acharya leads the host in the sankalp, in which the ancestors' names and gotra are spoken. So write down in advance the names, gotra and relation of the ancestors for whom the katha is held. Many families also place the ancestors' photographs at the venue and offer flowers to them daily." }],
      },
      {
        h: { hi: "तैयारी में क्या अलग होता है", en: "What is different in the preparation" },
        list: [
          { hi: "भोजन: पितृ पक्ष में भंडारे का भोजन पूरी तरह सात्त्विक रखें; कई परिवार इस समय ब्राह्मण भोजन और कन्या भोजन भी कराते हैं।", en: "Food: keep the bhandara fully sattvic; many families also feed Brahmins and young girls at this time." },
          { hi: "दान: वस्त्र, अन्न और गौ सेवा के लिए दान को पितृ पक्ष में विशेष माना जाता है।", en: "Charity: gifts of clothes and grain, and giving for the care of cows, are held to be especially meaningful in Pitru Paksha." },
          { hi: "श्राद्ध की तिथि: यदि कथा के बीच किसी पूर्वज की श्राद्ध तिथि आती है, तो उस दिन सुबह श्राद्ध कर्म और दोपहर में कथा का क्रम रखें।", en: "Shraddh dates: if an ancestor's shraddh date falls during the katha, hold the shraddh rites that morning and the katha in the afternoon." },
          { hi: "वातावरण: पितृ पक्ष का भाव स्मरण और श्रद्धा का है; सजावट और संगीत सादा और गरिमापूर्ण रखें।", en: "Mood: Pitru Paksha is about remembrance and reverence; keep decoration and music simple and dignified." },
        ],
        links: [{ label: { hi: "गौ सेवा अभियान", en: "Gau seva campaign" }, path: "/gau-abhiyan" }],
      },
      {
        h: { hi: "मौसम का ध्यान", en: "Mind the weather" },
        p: [{ hi: "पितृ पक्ष प्रायः सितंबर-अक्टूबर में आता है, जब कई क्षेत्रों में वर्षा का अंत हो रहा होता है। पंडाल वाटरप्रूफ़ रखें, भूमि ऊँची हो, और बिजली की तारों की सुरक्षा पर विशेष ध्यान दें। उमस भरी गर्मी में पंखे और पीने के पानी की अधिक व्यवस्था रखें।", en: "Pitru Paksha usually falls in September–October, when the monsoon is ending in many regions. Keep the pandal waterproof and on raised ground, and take special care with electric wiring. In humid heat, provide extra fans and drinking water." }],
        links: [{ label: { hi: "पंडाल और साउंड व्यवस्था", en: "Pandal and sound arrangements" }, path: "/guide/pandal-aur-sound-vyavastha" }],
      },
      {
        h: { hi: "जो परिवार दूर रहते हैं", en: "For families who live far away" },
        p: [{ hi: "बहुत से परिवारों के सदस्य दूसरे शहरों या विदेश में रहते हैं। पितरों की कथा में सबका जुड़ना भावनात्मक रूप से महत्वपूर्ण है। कथा का लाइव प्रसारण कराएँ, ताकि दूर बैठे बेटे-बेटियाँ और नाती-पोते भी संकल्प और आरती में जुड़ सकें।", en: "Many families have members in other cities or abroad, and it matters emotionally that everyone joins a katha for the ancestors. Arrange a live stream so children and grandchildren far away can take part in the sankalp and the aarti." }],
        links: [{ label: { hi: "कथा का लाइव प्रसारण", en: "Live streaming a katha" }, path: "/guide/katha-ka-live-prasaran" }],
      },
      {
        h: { hi: "कथा वाचक से क्या पूछें", en: "What to ask the kathavachak" },
        list: [
          { hi: "क्या वे पितृ पक्ष की इन तिथियों में उपलब्ध हैं?", en: "Are they free on these Pitru Paksha dates?" },
          { hi: "संकल्प और पितृ पूजन की विधि कौन कराएगा, उनकी टीम या स्थानीय आचार्य?", en: "Who will lead the sankalp and the ancestors' puja: their team or a local acharya?" },
          { hi: "श्राद्ध तिथि के दिन कथा का समय कैसे रखें?", en: "How should the katha be timed on a shraddh day?" },
          { hi: "हवन और पूर्णाहुति अंतिम दिन होगी या अगले दिन?", en: "Will the havan and purnahuti be on the last day or the next?" },
        ],
        links: [{ label: { hi: "कथा आयोजन हेतु संपर्क", en: "Book a katha" }, path: "/katha-aayojan" }],
      },
      {
        h: { hi: "गया श्राद्ध और भागवत कथा", en: "Shraddh at Gaya and the Bhagwat Katha" },
        p: [{ hi: "बिहार का गया पिंडदान और श्राद्ध के लिए परंपरा में सबसे प्रमुख स्थान माना जाता है, और पितृ पक्ष में यहाँ देश भर से लोग आते हैं। बहुत से परिवार गया में पिंडदान के बाद अपने गाँव लौटकर भागवत कथा कराते हैं, ताकि पूरा परिवार और गाँव पितरों के स्मरण में जुड़ सके। मानस जी महाराज बिहार में अनेक कथाएँ कर चुके हैं, जिनमें गया ज़िले की कथा भी है।", en: "Gaya in Bihar is held by tradition to be the foremost place for pind daan and shraddh, and people come from across India in Pitru Paksha. Many families return to their village after the rites at Gaya and hold a Bhagwat Katha, so the whole family and village can join in remembering the ancestors. Manas Ji Maharaj has given many kathas in Bihar, including one in Gaya district." }],
        links: [
          { label: { hi: "गया की भागवत कथा 2026", en: "Bhagwat Katha in Gaya 2026" }, path: "/events/2026-04-rahim-bigha-gaya-bhagwat-katha" },
          { label: { hi: "बिहार में सभी कथाएँ", en: "All kathas in Bihar" }, path: "/events/state/bihar" },
        ],
      },
      {
        h: { hi: "पूर्वजों की स्मृति को कथा से जोड़ने के तरीके", en: "Ways to bring the ancestors' memory into the katha" },
        list: [
          { hi: "कथा स्थल के एक कोने में पूर्वजों के चित्र, उनके जीवन की कुछ तस्वीरें और एक दीपक रखें।", en: "Set up a corner at the venue with the ancestors' portraits, a few photos from their lives and a lamp." },
          { hi: "किसी एक दिन परिवार के बड़े-बुज़ुर्ग पूर्वजों से जुड़ी कोई प्रेरक बात मंच से संक्षेप में साझा करें, कथा वाचक की अनुमति से।", en: "On one day, with the kathavachak's permission, let an elder share a short inspiring memory of the ancestors from the stage." },
          { hi: "पूर्वजों के नाम पर पेड़ लगाएँ, किसी विद्यालय या गौशाला में दान करें, या ज़रूरतमंदों को भोजन कराएँ।", en: "Plant trees in the ancestors' names, give to a school or gaushala, or feed people in need." },
          { hi: "बच्चों को पूर्वजों के नाम, गाँव और कुल की परंपरा बताएँ; यही स्मृति अगली पीढ़ी तक जाती है।", en: "Teach the children the ancestors' names, village and family customs; that is how memory passes to the next generation." },
        ],
      },
      {
        h: { hi: "कथा के दिनों में परिवार की दिनचर्या", en: "The family's routine during the katha" },
        p: [{ hi: "पितृ पक्ष की कथा में परिवार प्रायः सुबह तर्पण करता है, फिर पोथी पूजन और मूल पाठ में बैठता है, और दोपहर में कथा सुनता है। सात दिनों तक घर में सात्त्विक भोजन, भूमि पर शयन और संयम रखा जाता है। शाम की आरती के बाद परिवार एक साथ बैठकर दिन की कथा पर बात करे, तो बच्चे भी जुड़ते हैं।", en: "During a Pitru Paksha katha the family usually offers tarpan in the morning, then sits for the pothi puja and recitation, and hears the katha in the afternoon. For the seven days the home keeps to sattvic food, sleeping on the floor and restraint. If the family sits together after the evening aarti to talk over the day's katha, the children join in too." }],
      },
      {
        h: { hi: "पितृ पक्ष की कथा का संदेश", en: "The message of a Pitru Paksha katha" },
        p: [{ hi: "पितृ पक्ष की कथा केवल अनुष्ठान नहीं, कृतज्ञता का उत्सव भी है। हम जो कुछ हैं, उसमें पूर्वजों का परिश्रम, त्याग और संस्कार है। कथा के सात दिन इसी कृतज्ञता को याद करने का अवसर हैं: जीवित माता-पिता और बुज़ुर्गों की सेवा, परिवार में प्रेम, और अगली पीढ़ी को अच्छे संस्कार देना। कथा वाचक प्रायः इसी संदेश को कथा के प्रसंगों से जोड़ते हैं।", en: "A Pitru Paksha katha is not only a ritual but a celebration of gratitude. Whatever we are carries our ancestors' labour, sacrifice and values. The seven days are a chance to remember that gratitude: by serving living parents and elders, by keeping love in the family, and by passing good values to the next generation. Kathavachaks often tie this very message to the episodes of the katha." }],
      },
    ],
    faq: [
      { q: { hi: "पितृ पक्ष में भागवत कथा क्यों कराई जाती है?", en: "Why is the Bhagwat Katha held in Pitru Paksha?" }, a: { hi: "भागवत माहात्म्य के गोकर्ण-धुंधकारी प्रसंग के आधार पर माना जाता है कि भागवत कथा पितरों को शांति और सद्गति देती है। पितृ पक्ष पितरों के स्मरण का समय है, इसलिए इसे विशेष माना जाता है।", en: "On the basis of the Gokarna and Dhundhukari story in the Bhagwat Mahatmya, the katha is believed to bring peace and a good destiny to ancestors. Pitru Paksha is the time for remembering them, so it is held special." } },
      { q: { hi: "क्या पितृ पक्ष में शुभ कार्य वर्जित हैं, फिर कथा कैसे?", en: "Aren't auspicious events avoided in Pitru Paksha?" }, a: { hi: "पितृ पक्ष में विवाह, गृह प्रवेश जैसे मांगलिक कार्य टाले जाते हैं, पर भगवान की कथा, दान और पितरों के निमित्त पुण्य कार्य इसी समय के लिए माने गए हैं।", en: "Ceremonies such as weddings and housewarmings are put off, but God's katha, charity and good deeds for the ancestors are exactly what this time is for." } },
      { q: { hi: "पितरों के लिए भागवत कथा कितने दिन की होती है?", en: "How long is a katha for ancestors?" }, a: { hi: "परंपरागत रूप से सात दिन, भागवत सप्ताह के रूप में।", en: "Traditionally seven days, as a Bhagwat Saptah." } },
      { q: { hi: "क्या पितरों के लिए भागवत कथा घर पर करा सकते हैं?", en: "Can the katha for ancestors be held at home?" }, a: { hi: "हाँ। घर, आँगन या पास के मंदिर में भी कथा कराई जा सकती है; श्रद्धा और नियम मुख्य हैं।", en: "Yes. It can be held at home, in a courtyard or at a nearby temple; faith and discipline are what matter." } },
      { q: { hi: "पितृ पक्ष में भागवत कथा की बुकिंग कब करें?", en: "When should we book a Pitru Paksha katha?" }, a: { hi: "पितृ पक्ष में माँग बहुत अधिक रहती है, इसलिए छह महीने से एक वर्ष पहले कथा वाचक से संपर्क करें।", en: "Demand is very high in Pitru Paksha, so contact the kathavachak six months to a year ahead." } },
    ],
    related: ["bhagwat-katha-kab-karani-chahiye", "bhagwat-katha-7-din-ki-kyon", "bhagwat-katha-samapan-bhandara"],
  },
  {
    slug: "ghar-par-bhagwat-katha",
    kind: "practical",
    approved: true,
    updated: "2026-12-23",
    title: { hi: "घर पर भागवत कथा कैसे करें: छोटे आयोजन की पूरी तैयारी", en: "How to hold a Bhagwat Katha at home: planning a small, family katha" },
    description: {
      hi: "घर पर भागवत कथा कैसे करें? घर में कथा के लिए जगह, पूजन, कथा वाचक, रिश्तेदारों का निमंत्रण, भोजन और पड़ोसियों का ध्यान: छोटे आयोजन की पूरी जानकारी।",
      en: "How to hold a Bhagwat Katha at home: space, puja, the kathavachak, inviting relatives, food and keeping neighbours happy, for a small family katha.",
    },
    summary: {
      hi: "हर भागवत कथा के लिए बड़ा पंडाल और हज़ारों श्रोता ज़रूरी नहीं। बहुत से परिवार अपने घर, आँगन या छत पर कथा कराते हैं, जिसमें परिवार, रिश्तेदार और पड़ोसी शामिल होते हैं। ऐसी कथा अधिक आत्मीय होती है और खर्च भी कम। यहाँ घर पर कथा की पूरी योजना है।",
      en: "Not every Bhagwat Katha needs a big pandal and thousands of listeners. Many families hold the katha in their home, courtyard or on the roof, with family, relatives and neighbours. Such a katha is more intimate and costs less. Here is the full plan for a katha at home.",
    },
    blocks: [
      {
        h: { hi: "क्या घर पर भागवत कथा हो सकती है?", en: "Can a Bhagwat Katha be held at home?" },
        p: [{ hi: "हाँ। परंपरा में कथा का महत्व श्रद्धा और नियम से है, स्थान के आकार से नहीं। घर पर कथा के दो रूप होते हैं: पहला, किसी कथा वाचक को बुलाकर सात दिन की कथा; दूसरा, किसी पंडित जी से भागवत का मूल पाठ (सप्ताह पारायण) कराना, जिसमें प्रवचन कम और पाठ अधिक होता है। आप अपनी आवश्यकता और साधन के अनुसार चुन सकते हैं।", en: "Yes. Tradition values a katha for its faith and discipline, not the size of the venue. A katha at home takes two forms: inviting a kathavachak for a seven-day katha, or having a pandit recite the text itself (a saptah parayan), with more recitation and less discourse. Choose by your needs and means." }],
      },
      {
        h: { hi: "जगह कैसे तय करें", en: "Choosing the space" },
        list: [
          { hi: "आँगन, बड़ा हॉल या छत: जहाँ 50 से 200 लोग आराम से बैठ सकें।", en: "A courtyard, large hall or roof where 50 to 200 people can sit comfortably." },
          { hi: "व्यासपीठ पूर्व या उत्तर दिशा की ओर रखने की परंपरा है; आचार्य जी से पूछ लें।", en: "Custom places the vyaspeeth facing east or north; ask the acharya." },
          { hi: "छत पर कथा हो तो सीढ़ियों की सुरक्षा, रेलिंग और बुज़ुर्गों के चढ़ने का ध्यान रखें।", en: "On a roof, check the stairs, the railing and whether elderly guests can climb up." },
          { hi: "घर छोटा हो तो पास के सामुदायिक भवन, धर्मशाला या मंदिर के हॉल का विकल्प देखें।", en: "If the home is small, look at a nearby community hall, dharamshala or temple hall." },
          { hi: "जूते-चप्पल, पीने के पानी और शौचालय की जगह पहले तय करें।", en: "Decide in advance where footwear, drinking water and toilets will be." },
        ],
      },
      {
        h: { hi: "कथा वाचक या पंडित जी का चयन", en: "Choosing the kathavachak or pandit" },
        p: [{ hi: "घर की कथा में कथा वाचक परिवार के बहुत निकट होते हैं, इसलिए उनका व्यवहार और भाषा उतनी ही महत्वपूर्ण है जितनी विद्या। पहले उनकी किसी कथा की पूरी रिकॉर्डिंग सुनें। घर की कथा के लिए कई कथा वाचक संगीत मंडली छोटी रखते हैं; इस बारे में पहले बात कर लें, ताकि जगह और ध्वनि घर के अनुकूल रहे।", en: "At a home katha the kathavachak is very close to the family, so their manner and language matter as much as their learning. Listen to a full recording of one of their kathas first. For home kathas many kathavachaks bring a smaller music group; discuss this in advance so the space and sound suit a home." }],
        links: [{ label: { hi: "कथा वाचक कैसे चुनें", en: "How to choose a kathavachak" }, path: "/guide/katha-vachak-kaise-chunen" }],
      },
      {
        h: { hi: "पूजन की तैयारी", en: "Preparing the puja" },
        p: [{ hi: "घर की कथा में भी पहले दिन गणेश पूजन, कलश स्थापना, पोथी पूजन और संकल्प होता है। कलश यात्रा छोटी हो सकती है, जैसे पास के मंदिर से जल लाकर घर तक। पूजा सामग्री की सूची कथा वाचक की टीम देती है; हमारी सामग्री सूची से आप आधार बना सकते हैं। घर का मंदिर उसी कमरे में हो तो उसे भी सजाएँ, और सात दिनों तक घर में सात्त्विक भोजन ही बनाएँ।", en: "A home katha also opens with Ganesh puja, kalash sthapana, worship of the pothi and the sankalp on day one. The kalash yatra can be small, carrying water from a nearby temple to the house. The kathavachak's team gives the samagri list; our list is a good base. If the home shrine is in the same room, decorate it too, and cook only sattvic food at home for the seven days." }],
        links: [{ label: { hi: "भागवत कथा सामग्री लिस्ट", en: "Bhagwat Katha samagri list" }, path: "/guide/bhagwat-katha-samagri-list" }],
      },
      {
        h: { hi: "ध्वनि और पड़ोसियों का ध्यान", en: "Sound and the neighbours" },
        p: [{ hi: "घर की कथा में बड़े साउंड सिस्टम की आवश्यकता नहीं। दो छोटे स्पीकर और एक-दो माइक पर्याप्त हैं। आवाज़ इतनी रखें कि कमरे में सब सुन सकें, पूरे मोहल्ले में नहीं। पड़ोसियों को पहले से विनम्रता से सूचना दें और उन्हें आमंत्रित करें; अधिकतर लोग प्रसन्नता से जुड़ते हैं। गली में गाड़ियाँ खड़ी करने की व्यवस्था सोच लें, ताकि किसी का रास्ता न रुके। रात 10 बजे के बाद लाउडस्पीकर पर स्थानीय नियमों का पालन करें।", en: "A home katha does not need a big sound system. Two small speakers and one or two microphones are enough. Keep the volume so the room can hear, not the whole street. Tell the neighbours politely in advance and invite them; most join gladly. Plan where cars will park so no one's way is blocked. Follow local rules on loudspeakers after 10 pm." }],
      },
      {
        h: { hi: "रिश्तेदारों और मेहमानों की व्यवस्था", en: "Relatives and guests" },
        list: [
          { hi: "निमंत्रण कम से कम तीन-चार सप्ताह पहले भेजें, ताकि दूर के रिश्तेदार आ सकें।", en: "Send invitations at least three or four weeks ahead so relatives from far away can come." },
          { hi: "बाहर से आने वालों के ठहरने की व्यवस्था पहले तय करें: घर, पड़ोस या पास की धर्मशाला।", en: "Arrange stays for out-of-town guests in advance: at home, with neighbours or at a nearby dharamshala." },
          { hi: "परिवार के सदस्यों में काम बाँटें: कोई पूजा, कोई भोजन, कोई मेहमान, कोई साउंड।", en: "Divide the work among family members: one for the puja, one for food, one for guests, one for sound." },
          { hi: "जो नहीं आ पाएँ, उनके लिए मोबाइल से लाइव प्रसारण कर दें।", en: "For those who cannot come, stream the katha live from a phone." },
        ],
        links: [{ label: { hi: "निमंत्रण कार्ड और संदेश", en: "Invitation cards and messages" }, path: "/guide/bhagwat-katha-nimantran-card" }],
      },
      {
        h: { hi: "भोजन और प्रसाद", en: "Food and prasad" },
        p: [{ hi: "घर की कथा में रोज़ का प्रसाद और कथा वाचक की टीम का भोजन मुख्य होता है। अंतिम दिन हवन के बाद भंडारा या प्रीतिभोज होता है। मेहमानों की संख्या का अनुमान लगाकर हलवाई से बात करें, या परिवार की महिलाएँ और पड़ोसी मिलकर भोजन बनाएँ, जो कई परिवारों में सबसे सुंदर परंपरा है। भोजन सात्त्विक रखें और बचे भोजन को व्यर्थ न जाने दें।", en: "At a home katha the daily prasad and the meals for the kathavachak's team come first. On the last day a bhandara or feast follows the havan. Estimate the guests and speak to a caterer, or let the family's women and neighbours cook together, which in many families is the most beautiful custom of all. Keep the food sattvic and let none of it go to waste." }],
      },
      {
        h: { hi: "खर्च का अनुमान", en: "Estimating the cost" },
        p: [{ hi: "घर की कथा का खर्च बड़े आयोजन से बहुत कम होता है, क्योंकि पंडाल, बड़ा साउंड और हज़ारों लोगों का भंडारा नहीं होता। मुख्य खर्च कथा वाचक की दक्षिणा और यात्रा-ठहरने, पूजा सामग्री, भोजन और सजावट में होता है। हम कोई निश्चित राशि नहीं बताते; हर कथा वाचक और परिवार की स्थिति अलग होती है। पारदर्शिता के लिए सब बातें पहले से स्पष्ट कर लें।", en: "A home katha costs far less than a large event, because there is no pandal, no big sound system and no bhandara for thousands. The main costs are the kathavachak's dakshina, travel and stay, puja samagri, food and decoration. We quote no fixed figure; every kathavachak and family is different. For clarity, settle everything openly in advance." }],
        links: [{ label: { hi: "खर्च कैसे तय होता है", en: "How costs are decided" }, path: "/guide/bhagwat-katha-kharcha" }],
      },
      {
        h: { hi: "घर की कथा का विशेष सुख", en: "The special joy of a katha at home" },
        p: [{ hi: "घर की कथा में बच्चे कथा वाचक के पास बैठकर प्रश्न पूछ पाते हैं, बुज़ुर्ग आराम से सुन पाते हैं, और पूरा परिवार सात दिन एक साथ रहता है। बहुत से परिवार बताते हैं कि घर की कथा के बाद घर का वातावरण वर्षों तक बदला-बदला लगता है। यदि आप बाल व्यास मानस जी महाराज की कथा घर पर कराना चाहते हैं, तो कार्यालय से अपने स्थान और तिथियों के बारे में बात करें।", en: "At a home katha children can sit near the kathavachak and ask questions, the elderly can listen in comfort, and the whole family spends seven days together. Many families say the atmosphere of the home feels changed for years afterwards. If you would like Bal Vyas Manas Ji Maharaj to give katha at your home, speak to the office about your place and dates." }],
        links: [{ label: { hi: "कथा आयोजन हेतु संपर्क", en: "Book a katha" }, path: "/katha-aayojan" }],
      },
      {
        h: { hi: "घर पर सात दिन की दिनचर्या", en: "A seven-day routine at home" },
        p: [{ hi: "घर की कथा में परिवार की दिनचर्या ही आयोजन की रीढ़ होती है। एक सरल दिनचर्या इस प्रकार रखी जा सकती है: सुबह स्नान के बाद पोथी और कलश का पूजन, फिर पंडित जी द्वारा मूल पाठ; दोपहर में हल्का सात्त्विक भोजन; दोपहर बाद तीन-चार घंटे कथा; शाम को आरती और प्रसाद; और रात में परिवार के साथ भजन या कथा पर बातचीत। घर के काम परिवार के सदस्यों में बाँट दें, ताकि यजमान दंपति कथा पर ध्यान दे सकें। मेहमानों के आने-जाने का समय भी कथा के बीच न रखें।", en: "At a home katha the family's routine is the backbone of the event. A simple routine: after the morning bath, worship of the pothi and kalash, then the pandit's recitation of the text; a light sattvic lunch; three or four hours of katha in the afternoon; aarti and prasad in the evening; and bhajans or talk about the katha with the family at night. Share the housework among family members so the host couple can focus on the katha, and ask guests not to come and go in the middle of it." }],
      },
      {
        h: { hi: "पड़ोस और समाज को जोड़ने का अवसर", en: "A chance to bring the neighbourhood together" },
        p: [{ hi: "शहरों में पड़ोसी अक्सर एक-दूसरे को कम जानते हैं। घर की कथा इस दूरी को कम करने का सुंदर अवसर है। सोसायटी या मोहल्ले के सभी परिवारों को निमंत्रण दें, बच्चों के लिए एक दिन विशेष रखें, और भंडारे में कॉलोनी के सुरक्षा कर्मियों, सफ़ाई कर्मचारियों और घरेलू सहायकों को भी सम्मान से भोजन कराएँ। बहुत से परिवारों के लिए यही कथा पड़ोस के साथ स्थायी संबंधों की शुरुआत बनती है।", en: "In cities, neighbours often barely know each other. A katha at home is a lovely way to close that gap. Invite every family in the society or street, set aside one day especially for children, and at the bhandara serve the colony's guards, cleaners and domestic workers with respect too. For many families, this katha becomes the start of lasting ties with the neighbourhood." }],
      },
    ],
    faq: [
      { q: { hi: "घर पर भागवत कथा कैसे करें?", en: "How do I hold a Bhagwat Katha at home?" }, a: { hi: "तिथि और कथा वाचक तय करें, आँगन या हॉल में व्यासपीठ लगाएँ, पहले दिन कलश स्थापना और संकल्प कराएँ, सात दिन सात्त्विक नियम रखें, और अंतिम दिन हवन व प्रसाद के साथ समापन करें।", en: "Fix the dates and the kathavachak, set up the vyaspeeth in a courtyard or hall, hold the kalash sthapana and sankalp on day one, keep sattvic rules for seven days, and close with a havan and prasad on the last day." } },
      { q: { hi: "घर की कथा में कितने लोग होने चाहिए?", en: "How many people should attend a home katha?" }, a: { hi: "कोई न्यूनतम संख्या नहीं। परिवार और कुछ पड़ोसी भी पर्याप्त हैं; श्रद्धा मुख्य है।", en: "There is no minimum. Family and a few neighbours are enough; faith is what matters." } },
      { q: { hi: "क्या फ़्लैट में भागवत कथा हो सकती है?", en: "Can a Bhagwat Katha be held in a flat?" }, a: { hi: "हाँ, छोटे रूप में। सोसायटी के क्लब हाउस या कम्युनिटी हॉल की अनुमति लेना अधिक सुविधाजनक रहता है।", en: "Yes, on a small scale. Booking the society's clubhouse or community hall is often more convenient." } },
      { q: { hi: "घर की कथा में कलश यात्रा ज़रूरी है?", en: "Is a kalash yatra needed for a home katha?" }, a: { hi: "ज़रूरी नहीं, पर छोटी कलश यात्रा, जैसे पास के मंदिर या कुएँ से घर तक, परिवार और पड़ोस को कथा से जोड़ने का सुंदर तरीका है।", en: "Not necessarily, but a short kalash yatra, from a nearby temple or well to the house, is a lovely way to bring family and neighbours into the katha." } },
      { q: { hi: "घर की कथा कितने दिन की रखें?", en: "How many days should a home katha be?" }, a: { hi: "परंपरा सात दिन की है। समय कम हो तो कथा वाचक से तीन या पाँच दिन की संक्षिप्त कथा के बारे में बात कर सकते हैं।", en: "Tradition is seven days. If time is short, talk to the kathavachak about a shorter three- or five-day katha." } },
      { q: { hi: "घर की कथा के लिए कथा वाचक कैसे बुक करें?", en: "How do we book a kathavachak for a home katha?" }, a: { hi: "अपने स्थान, संभावित तिथियों, अनुमानित मेहमानों और घर में उपलब्ध जगह की जानकारी के साथ कथा वाचक के कार्यालय से संपर्क करें। इस वेबसाइट के कथा आयोजन पेज से आप सीधे संदेश भेज सकते हैं।", en: "Contact the kathavachak's office with your location, likely dates, expected guests and the space available at home. You can send a message directly from this site's booking page." } },
    ],
    related: ["bhagwat-katha-samagri-list", "bhagwat-katha-ke-niyam", "bhagwat-katha-nimantran-card"],
  },
  {
    slug: "ram-katha-aayojan-kaise-karen",
    kind: "practical",
    approved: true,
    updated: "2026-12-23",
    title: { hi: "राम कथा का आयोजन कैसे करें: नौ दिन की कथा की पूरी तैयारी", en: "How to organise a Ram Katha: planning a nine-day katha" },
    description: {
      hi: "राम कथा का आयोजन कैसे करें? श्रीराम कथा कितने दिन की होती है, कौन-सा प्रसंग किस दिन, रामायण पाठ, समिति, पंडाल, राम विवाह और राज्याभिषेक की तैयारी।",
      en: "How to organise a Ram Katha: how many days it runs, which episode comes when, recitation, committee, pandal, and preparing for Ram's wedding and coronation.",
    },
    summary: {
      hi: "श्रीराम कथा उत्तर भारत में सबसे प्रिय कथाओं में है, विशेषकर रामनवमी, नवरात्र और दशहरे के आसपास। राम कथा की तैयारी भागवत कथा से मिलती-जुलती है, पर इसके प्रसंग, उत्सव और अवधि अलग होते हैं। यहाँ राम कथा के आयोजन की पूरी योजना है।",
      en: "The Shri Ram Katha is among the most loved kathas in north India, especially around Ram Navami, Navratri and Dussehra. Preparing for it resembles a Bhagwat Katha, but its episodes, celebrations and length differ. Here is the full plan for organising a Ram Katha.",
    },
    blocks: [
      {
        h: { hi: "राम कथा कितने दिन की होती है", en: "How long a Ram Katha runs" },
        p: [{ hi: "परंपरागत रूप से श्रीराम कथा नौ दिन की होती है, जिसे नवाह्न कथा भी कहते हैं। यह गोस्वामी तुलसीदास जी के श्रीरामचरितमानस के नवाह्न पारायण की परंपरा से जुड़ी है। फिर भी आयोजक की सुविधा के अनुसार कथा पाँच या सात दिन की भी होती है। मानस जी महाराज श्रीरामचरितमानस और वाल्मीकि रामायण, दोनों पर आधारित कथा कहते हैं; उनकी पहली कथा भी 2009 में वाल्मीकि रामायण पर राम कथा ही थी।", en: "Traditionally the Shri Ram Katha runs nine days, also called a navah katha. It follows the custom of the nine-day recital of Goswami Tulsidas's Shri Ramcharitmanas. Even so, it can be five or seven days to suit the organisers. Manas Ji Maharaj gives Ram Katha based on both the Ramcharitmanas and the Valmiki Ramayana; his very first katha, in 2009, was a Ram Katha on the Valmiki Ramayana." }],
        links: [{ label: { hi: "श्रीराम कथा", en: "Shri Ram Katha" }, path: "/katha/shri-ram-katha" }],
      },
      {
        h: { hi: "नौ दिनों का सामान्य क्रम", en: "The usual order of the nine days" },
        list: [
          { hi: "पहला दिन: कलश यात्रा, मंगलाचरण, राम कथा का माहात्म्य, शिव-पार्वती संवाद।", en: "Day 1: Kalash yatra, opening invocation, the glory of the Ram story, the dialogue of Shiv and Parvati." },
          { hi: "दूसरा दिन: सती प्रसंग, शिव विवाह, राम अवतार के कारण।", en: "Day 2: The story of Sati, Shiv's wedding, the reasons for Ram's avatar." },
          { hi: "तीसरा दिन: श्रीराम जन्मोत्सव, बाल लीला।", en: "Day 3: Celebration of Shri Ram's birth, his childhood." },
          { hi: "चौथा दिन: विश्वामित्र के साथ यात्रा, अहल्या उद्धार, जनकपुर।", en: "Day 4: The journey with Vishwamitra, Ahalya's liberation, Janakpur." },
          { hi: "पाँचवाँ दिन: धनुष यज्ञ और श्रीराम-जानकी विवाह।", en: "Day 5: The bow ceremony and the wedding of Ram and Sita." },
          { hi: "छठा दिन: वनवास, केवट प्रसंग, भरत मिलाप।", en: "Day 6: Exile, the boatman Kewat, Bharat's meeting with Ram." },
          { hi: "सातवाँ दिन: सीता हरण, शबरी प्रसंग, हनुमान मिलन।", en: "Day 7: Sita's abduction, Shabari, meeting Hanuman." },
          { hi: "आठवाँ दिन: सुंदरकांड, लंका दहन, सेतु बंध।", en: "Day 8: Sundarkand, the burning of Lanka, building the bridge." },
          { hi: "नौवाँ दिन: लंका विजय, श्रीराम राज्याभिषेक, हवन और भंडारा।", en: "Day 9: Victory at Lanka, Shri Ram's coronation, havan and bhandara." },
        ],
        p: [{ hi: "यह क्रम कथा वाचक के अनुसार थोड़ा बदलता है। पहले से पूछ लें कि राम विवाह और राज्याभिषेक किस दिन होगा, क्योंकि उन दिनों की तैयारी अलग होती है।", en: "The order varies a little by kathavachak. Ask in advance which days the wedding and the coronation fall on, since those days need their own preparation." }],
      },
      {
        h: { hi: "समिति और काम का बँटवारा", en: "Committee and division of work" },
        p: [{ hi: "राम कथा प्रायः पूरे गाँव या मोहल्ले का सामूहिक आयोजन होती है। एक अध्यक्ष, एक कोषाध्यक्ष और अलग-अलग कामों के प्रभारी बनाएँ: पंडाल और साउंड, भोजन और भंडारा, कलश यात्रा, स्वागत और मंच, सुरक्षा और पार्किंग, प्रचार और लाइव प्रसारण। हर प्रभारी के साथ चार-पाँच युवा स्वयंसेवक रखें। रोज़ कथा के बाद पंद्रह मिनट की छोटी बैठक अगले दिन की तैयारी को आसान बनाती है।", en: "A Ram Katha is usually a shared event for a whole village or neighbourhood. Appoint a president, a treasurer and people in charge of each area: pandal and sound, food and bhandara, kalash yatra, welcome and stage, security and parking, publicity and live stream. Give each lead four or five young volunteers. A fifteen-minute meeting after each day's katha makes the next day easier." }],
        links: [{ label: { hi: "आयोजकों के लिए व्यवस्था सूची", en: "Organisers' checklist" }, path: "/guide/bhagwat-katha-vyavastha-suchi" }],
      },
      {
        h: { hi: "राम विवाह की तैयारी", en: "Preparing for Ram's wedding" },
        p: [{ hi: "राम कथा का सबसे उल्लासपूर्ण दिन राम-जानकी विवाह होता है। कई स्थानों पर गाँव के लोग बाराती और घराती बनते हैं, बारात निकलती है, और विवाह के गीत गाए जाते हैं। झाँकी के लिए राम और सीता के स्वरूप, विवाह मंडप, जयमाला, और बारात के लिए बैंड या ढोल की व्यवस्था पहले से कर लें। भीड़ इस दिन सबसे अधिक होती है, इसलिए बैठने और पानी की अतिरिक्त व्यवस्था रखें।", en: "The most joyful day of a Ram Katha is the wedding of Ram and Sita. In many places villagers play the groom's and the bride's sides, a wedding procession sets out and wedding songs are sung. Arrange in advance the tableau of Ram and Sita, a wedding canopy, garlands, and a band or drums for the procession. Crowds peak on this day, so add seating and water." }],
      },
      {
        h: { hi: "सुंदरकांड और राज्याभिषेक", en: "Sundarkand and the coronation" },
        p: [{ hi: "सुंदरकांड के दिन कई आयोजक हनुमान जी का विशेष पूजन और सामूहिक सुंदरकांड पाठ रखते हैं। अंतिम दिन श्रीराम राज्याभिषेक के साथ कथा पूर्ण होती है; इसे दीपोत्सव की तरह मनाया जा सकता है, दीपक, पुष्प वर्षा और आरती के साथ। इसके बाद हवन, पूर्णाहुति और भंडारा होता है।", en: "On the Sundarkand day many organisers hold a special Hanuman puja and a group recital of the Sundarkand. The katha closes with Shri Ram's coronation on the last day, which can be celebrated like a festival of lamps, with diyas, a shower of flowers and aarti. Then come the havan, purnahuti and bhandara." }],
        links: [{ label: { hi: "समापन, हवन और भंडारा", en: "Closing, havan and bhandara" }, path: "/guide/bhagwat-katha-samapan-bhandara" }],
      },
      {
        h: { hi: "राम कथा के लिए अच्छा समय", en: "Good times for a Ram Katha" },
        p: [{ hi: "चैत्र नवरात्र और रामनवमी, शारदीय नवरात्र और दशहरा, तथा विवाह पंचमी (राम-सीता विवाह की तिथि) के आसपास राम कथा का विशेष महत्व माना जाता है। इन दिनों कथा वाचकों की माँग अधिक रहती है, इसलिए कई महीने पहले संपर्क करें। मौसम और खेती का ध्यान भी रखें।", en: "A Ram Katha is held especially meaningful around Chaitra Navratri and Ram Navami, Sharad Navratri and Dussehra, and Vivah Panchami, the date of Ram and Sita's wedding. Kathavachaks are in high demand then, so get in touch months ahead. Mind the weather and the farming calendar too." }],
        links: [{ label: { hi: "कथा कब करानी चाहिए", en: "When to hold a katha" }, path: "/guide/bhagwat-katha-kab-karani-chahiye" }],
      },
      {
        h: { hi: "राम कथा और भागवत कथा की व्यवस्था में अंतर", en: "How the arrangements differ from a Bhagwat Katha" },
        list: [
          { hi: "अवधि: राम कथा प्रायः नौ दिन, भागवत सात दिन; पंडाल और भोजन की बुकिंग उसी अनुसार।", en: "Length: Ram Katha usually nine days, Bhagwat seven; book the pandal and food to match." },
          { hi: "उत्सव: राम कथा में राम जन्म, राम विवाह और राज्याभिषेक; भागवत में कृष्ण जन्म, गोवर्धन और रुक्मिणी विवाह।", en: "Celebrations: Ram's birth, wedding and coronation in a Ram Katha; Krishna's birth, Govardhan and Rukmini's wedding in a Bhagwat." },
          { hi: "संगीत: राम कथा में मानस की चौपाइयों का गायन प्रमुख होता है, इसलिए अच्छी संगीत मंडली और साउंड आवश्यक है।", en: "Music: singing the chaupais of the Manas is central to a Ram Katha, so a good music group and sound system are essential." },
        ],
        links: [{ label: { hi: "राम कथा या भागवत कथा: कौन-सी चुनें", en: "Ram Katha or Bhagwat Katha: which to choose" }, path: "/guide/ram-katha-ya-bhagwat-katha" }],
      },
      {
        h: { hi: "मानस जी महाराज की राम कथाएँ देखें", en: "Watch Manas Ji Maharaj's Ram Kathas" },
        p: [{ hi: "पटना, सीवान, गोपालगंज और नाथद्वारा सहित कई स्थानों पर हुई उनकी राम कथाओं की दिन-प्रतिदिन रिकॉर्डिंग इस वेबसाइट पर है। अपनी समिति के साथ एक-दो दिन की कथा देखें, ताकि सबको आयोजन का अंदाज़ा हो जाए।", en: "Day-by-day recordings of his Ram Kathas in Patna, Siwan, Gopalganj, Nathdwara and elsewhere are on this site. Watch a day or two with your committee so everyone has a sense of the event." }],
        links: [
          { label: { hi: "नाथद्वारा राम कथा 2026", en: "Nathdwara Ram Katha 2026" }, path: "/events/2026-03-nathdwara-ram-katha" },
          { label: { hi: "कथा आयोजन हेतु संपर्क", en: "Book a katha" }, path: "/katha-aayojan" },
        ],
      },
      {
        h: { hi: "बच्चों और युवाओं को कैसे जोड़ें", en: "Bringing in children and young people" },
        p: [{ hi: "राम कथा बच्चों और युवाओं के लिए आदर्शों की सबसे सरल पाठशाला है: माता-पिता का सम्मान, भाइयों का प्रेम, मित्रता और वचन निभाना। आयोजक कथा से पहले विद्यालयों में चौपाई गायन या राम कथा पर चित्रकला प्रतियोगिता करा सकते हैं, और विजेताओं को कथा के मंच से सम्मानित कर सकते हैं। युवाओं को स्वयंसेवक, लाइव प्रसारण और सोशल मीडिया की ज़िम्मेदारी दें; जो युवा काम में जुड़ता है, वह कथा से भी जुड़ता है।", en: "A Ram Katha is the simplest school of ideals for children and young people: respect for parents, love between brothers, friendship and keeping one's word. Before the katha, organisers can hold chaupai-singing or drawing competitions on the Ram story in schools and honour the winners from the katha stage. Give young people charge of volunteering, the live stream and social media; a young person who joins the work also joins the katha." }],
      },
      {
        h: { hi: "अनुमति, सुरक्षा और भीड़ प्रबंधन", en: "Permissions, safety and crowds" },
        list: [
          { hi: "बड़े पंडाल और लाउडस्पीकर के लिए स्थानीय प्रशासन और थाने से लिखित अनुमति लें।", en: "Get written permission from the local administration and police for a large pandal and loudspeakers." },
          { hi: "पंडाल में आने-जाने के कम से कम दो रास्ते रखें, और बिजली का काम प्रमाणित इलेक्ट्रीशियन से कराएँ।", en: "Keep at least two ways in and out of the pandal, and have a certified electrician do the wiring." },
          { hi: "राम विवाह और राज्याभिषेक के दिन भीड़ अधिक होगी; उस दिन स्वयंसेवक दोगुने रखें।", en: "Crowds swell on the wedding and coronation days; double the volunteers then." },
          { hi: "पास के अस्पताल का नंबर और एक वाहन आपात स्थिति के लिए तैयार रखें।", en: "Keep the nearest hospital's number and a vehicle ready for emergencies." },
        ],
        links: [{ label: { hi: "पंडाल और साउंड व्यवस्था", en: "Pandal and sound arrangements" }, path: "/guide/pandal-aur-sound-vyavastha" }],
      },
      {
        h: { hi: "राम कथा का बजट और दान", en: "Budget and donations for a Ram Katha" },
        p: [{ hi: "नौ दिन की कथा होने से राम कथा का खर्च सात दिन की भागवत कथा से कुछ अधिक हो सकता है, विशेषकर पंडाल, साउंड और भोजन में। सामूहिक आयोजन में समिति घर-घर से सहयोग राशि, अन्न और सेवा लेती है। हर दान की रसीद दें, हिसाब एक रजिस्टर में रखें, और समापन के बाद सबके सामने प्रस्तुत करें। राम कथा में दान के साथ श्रमदान का भी बड़ा महत्व है; जो धन न दे सके, वह सेवा दे सकता है।", en: "Because it runs nine days, a Ram Katha can cost somewhat more than a seven-day Bhagwat Katha, especially for the pandal, sound and food. For a shared event, the committee collects contributions, grain and service from every household. Give a receipt for every donation, keep the accounts in a register, and present them to everyone after the closing. Service counts as much as money at a Ram Katha; anyone who cannot give money can give their time." }],
        links: [{ label: { hi: "कथा का खर्च कैसे तय होता है", en: "How katha costs are decided" }, path: "/guide/bhagwat-katha-kharcha" }],
      },
    ],
    faq: [
      { q: { hi: "राम कथा कितने दिन की होती है?", en: "How many days is a Ram Katha?" }, a: { hi: "परंपरागत रूप से नौ दिन (नवाह्न), पर पाँच या सात दिन की कथा भी होती है।", en: "Traditionally nine days (navah), though five- and seven-day kathas are also held." } },
      { q: { hi: "राम कथा में राम विवाह किस दिन होता है?", en: "On which day is Ram's wedding celebrated?" }, a: { hi: "नौ दिन की कथा में प्रायः पाँचवें दिन। कथा वाचक से पुष्टि करें।", en: "In a nine-day katha usually on day five. Confirm with your kathavachak." } },
      { q: { hi: "राम कथा कराने का सबसे अच्छा समय कौन-सा है?", en: "When is the best time for a Ram Katha?" }, a: { hi: "रामनवमी, नवरात्र, दशहरा और विवाह पंचमी के आसपास का समय विशेष माना जाता है, पर कथा किसी भी समय हो सकती है।", en: "Around Ram Navami, Navratri, Dussehra and Vivah Panchami is held special, but a katha can be held at any time." } },
      { q: { hi: "राम कथा और रामायण पाठ में क्या अंतर है?", en: "How is a Ram Katha different from a Ramayan path?" }, a: { hi: "रामायण पाठ में ग्रंथ का मूल पाठ होता है, जबकि राम कथा में कथा वाचक प्रसंगों की व्याख्या, भजन और जीवन से जुड़े संदेश के साथ कथा कहते हैं।", en: "A Ramayan path is a recitation of the text itself, while in a Ram Katha the kathavachak explains the episodes with bhajans and lessons for daily life." } },
      { q: { hi: "क्या राम कथा घर पर करा सकते हैं?", en: "Can a Ram Katha be held at home?" }, a: { hi: "हाँ, छोटे रूप में। घर की कथा में संगीत मंडली छोटी और अवधि कम रखी जा सकती है; कथा वाचक से पहले बात कर लें।", en: "Yes, on a smaller scale. A home katha can have a smaller music group and fewer days; discuss it with the kathavachak first." } },
      { q: { hi: "राम कथा के लिए कथा वाचक कैसे बुलाएँ?", en: "How do we invite a kathavachak for a Ram Katha?" }, a: { hi: "समिति अपनी संभावित तिथियाँ, स्थान, कथा की अवधि और अनुमानित श्रोता संख्या तय करे, फिर कथा वाचक के कार्यालय से संपर्क करे। बाल व्यास मानस जी महाराज की राम कथा के लिए इस वेबसाइट के कथा आयोजन पेज से अनुरोध भेजें।", en: "The committee should settle its likely dates, venue, length of katha and expected audience, then contact the kathavachak's office. For a Ram Katha by Bal Vyas Manas Ji Maharaj, send a request from this site's booking page." } },
    ],
    related: ["ram-katha-ya-bhagwat-katha", "bhagwat-katha-aayojan-kaise-karen", "bhagwat-katha-samapan-bhandara"],
  },
  {
    slug: "bhagwat-katha-nimantran-card",
    kind: "practical",
    approved: true,
    updated: "2026-12-23",
    title: { hi: "भागवत कथा निमंत्रण कार्ड और संदेश: हिंदी में नमूने और ज़रूरी बातें", en: "Bhagwat Katha invitation card and message: samples in Hindi and what to include" },
    description: {
      hi: "भागवत कथा निमंत्रण कार्ड में क्या लिखें? हिंदी में निमंत्रण पत्र का नमूना, WhatsApp निमंत्रण संदेश, कार्ड में ज़रूरी जानकारी और डिज़ाइन व छपाई की सलाह।",
      en: "What to write on a Bhagwat Katha invitation card: a sample Hindi invitation, a WhatsApp message, the details every card needs, and tips on design and printing.",
    },
    summary: {
      hi: "निमंत्रण कार्ड कथा का पहला परिचय है। अच्छा कार्ड पढ़ते ही लोग जान जाते हैं कि कथा कौन-सी है, कहाँ और कब है, कथा वाचक कौन हैं, और कलश यात्रा व भंडारा कब है। यहाँ निमंत्रण पत्र और WhatsApp संदेश के नमूने हैं, जिन्हें आप अपने आयोजन के अनुसार बदल सकते हैं।",
      en: "The invitation card is the katha's first introduction. A good card tells readers at a glance which katha it is, where and when, who the kathavachak is, and when the kalash yatra and bhandara take place. Here are samples of a card and a WhatsApp message that you can adapt to your event.",
    },
    blocks: [
      {
        h: { hi: "निमंत्रण कार्ड में ज़रूरी जानकारी", en: "What every card must include" },
        list: [
          { hi: "कथा का नाम: श्रीमद्भागवत कथा ज्ञान यज्ञ, या श्रीराम कथा।", en: "The katha's name: Shrimad Bhagwat Katha Gyan Yagna, or Shri Ram Katha." },
          { hi: "कथा वाचक का पूरा नाम, जैसे बाल व्यास मानस जी महाराज, और यदि हो तो उनका चित्र।", en: "The kathavachak's full name, e.g. Bal Vyas Manas Ji Maharaj, and their photo if available." },
          { hi: "तिथियाँ: आरंभ और समापन की तारीख़, दिन सहित।", en: "Dates: start and end, with weekdays." },
          { hi: "कथा का रोज़ का समय, जैसे दोपहर 2 बजे से शाम 6 बजे तक।", en: "Daily timing, e.g. 2 pm to 6 pm." },
          { hi: "कलश यात्रा की तिथि, समय और आरंभ स्थल।", en: "The kalash yatra's date, time and starting point." },
          { hi: "हवन, पूर्णाहुति और भंडारे की तिथि और समय।", en: "The date and time of the havan, purnahuti and bhandara." },
          { hi: "कथा स्थल का पूरा पता, नज़दीकी पहचान चिह्न और संभव हो तो गूगल मैप का QR कोड।", en: "The venue's full address, a nearby landmark and, if possible, a QR code for Google Maps." },
          { hi: "आयोजक या यजमान परिवार का नाम, और संपर्क के लिए दो फ़ोन नंबर।", en: "The name of the organisers or host family, and two contact numbers." },
          { hi: "लाइव प्रसारण का चैनल या लिंक, ताकि दूर के लोग जुड़ सकें।", en: "The live stream channel or link, so people far away can join." },
        ],
      },
      {
        h: { hi: "निमंत्रण पत्र का नमूना (हिंदी)", en: "Sample invitation wording" },
        p: [
          { hi: "॥ श्री गणेशाय नमः ॥ ॥ श्री राधाकृष्णाभ्यां नमः ॥", en: "॥ Shri Ganeshaya Namah ॥ ॥ Shri Radhakrishnabhyam Namah ॥" },
          { hi: "सादर आमंत्रण। प्रभु की असीम कृपा और पूर्वजों के आशीर्वाद से हमारे यहाँ श्रीमद्भागवत कथा ज्ञान यज्ञ का आयोजन [आरंभ तिथि] से [समापन तिथि] तक किया जा रहा है। कथा का अमृतपान परम पूज्य बाल व्यास मानस जी महाराज के श्रीमुख से होगा। आप सपरिवार, इष्ट-मित्रों सहित पधारकर कथा श्रवण करें और पुण्य के भागी बनें।", en: "A humble invitation. By the Lord's boundless grace and our ancestors' blessings, a Shrimad Bhagwat Katha Gyan Yagna will be held at our place from [start date] to [end date]. The nectar of the katha will flow from Param Pujya Bal Vyas Manas Ji Maharaj. Please come with your family and friends to hear the katha and share in its merit." },
          { hi: "कलश यात्रा: [तिथि], प्रातः [समय], [स्थान] से। कथा का समय: प्रतिदिन दोपहर [समय] से सायं [समय] तक। हवन, पूर्णाहुति एवं भंडारा: [तिथि], [समय]। कथा स्थल: [पूरा पता]। निवेदक: [यजमान परिवार / आयोजन समिति का नाम], संपर्क: [फ़ोन नंबर]।", en: "Kalash yatra: [date], [time] in the morning, from [place]. Katha timings: daily from [time] to [time]. Havan, purnahuti and bhandara: [date], [time]. Venue: [full address]. With respect: [host family / organising committee], contact: [phone]." },
        ],
      },
      {
        h: { hi: "WhatsApp निमंत्रण संदेश का नमूना", en: "Sample WhatsApp message" },
        p: [{ hi: "🙏 जय श्री कृष्ण 🙏 आपको सपरिवार सादर आमंत्रित करते हुए हर्ष हो रहा है। [गाँव/स्थान] में [तिथि] से [तिथि] तक श्रीमद्भागवत कथा का आयोजन है। कथा व्यास: बाल व्यास मानस जी महाराज। कलश यात्रा: [तिथि, समय]। कथा: प्रतिदिन [समय]। भंडारा: [तिथि]। स्थान: [पता] (मैप: [लिंक])। जो नहीं आ सकें, लाइव देखें: [लिंक]। निवेदक: [नाम, फ़ोन]।", en: "🙏 Jai Shri Krishna 🙏 We are delighted to invite you and your family. A Shrimad Bhagwat Katha will be held at [village/place] from [date] to [date]. Katha vyas: Bal Vyas Manas Ji Maharaj. Kalash yatra: [date, time]. Katha: daily [time]. Bhandara: [date]. Venue: [address] (map: [link]). If you cannot come, watch live: [link]. With respect: [name, phone]." }],
      },
      {
        h: { hi: "डिज़ाइन की सलाह", en: "Design tips" },
        list: [
          { hi: "पीला, केसरिया और लाल रंग कथा के कार्ड में सबसे अधिक प्रचलित हैं; पढ़ने में साफ़ अक्षर रखें।", en: "Yellow, saffron and red are the most common colours for katha cards; keep the lettering easy to read." },
          { hi: "ऊपर भगवान का चित्र (राधा-कृष्ण या राम दरबार), बीच में कथा वाचक का चित्र, नीचे कार्यक्रम।", en: "God's image at the top (Radha-Krishna or the Ram darbar), the kathavachak's photo in the middle, the programme below." },
          { hi: "कथा वाचक का चित्र और नाम उनके कार्यालय से अनुमति लेकर और सही रूप में ही छापें।", en: "Print the kathavachak's photo and name only with their office's permission, and in the correct form." },
          { hi: "भगवान के चित्र वाले कार्ड इधर-उधर न फेंके जाएँ, इसलिए बहुत अधिक कार्ड न छापें; डिजिटल निमंत्रण का भी उपयोग करें।", en: "Cards with God's image should not end up thrown away, so do not over-print; use digital invitations as well." },
          { hi: "छपाई से पहले दो लोगों से तिथि, समय, पता और नाम की वर्तनी जाँच करवाएँ।", en: "Before printing, have two people check the dates, times, address and the spelling of names." },
        ],
      },
      {
        h: { hi: "कितने कार्ड और कब बाँटें", en: "How many cards and when to send them" },
        p: [{ hi: "कार्ड कथा से तीन-चार सप्ताह पहले बाँटना शुरू करें। रिश्तेदारों और प्रमुख लोगों को व्यक्तिगत रूप से कार्ड देना परंपरा और सम्मान दोनों है। बाकी के लिए WhatsApp निमंत्रण, गाँव में बैनर, और कथा से एक दिन पहले मुनादी या ऑटो से प्रचार पर्याप्त है। सोशल मीडिया के लिए एक चौकोर (1:1) और एक स्टोरी (9:16) आकार का डिजिटल कार्ड अलग से बनवा लें।", en: "Start handing out cards three or four weeks before the katha. Giving cards in person to relatives and prominent people is both tradition and respect. For everyone else, a WhatsApp invitation, banners in the village and an announcement by loudspeaker or auto the day before are enough. For social media, have a square (1:1) and a story-size (9:16) digital card made separately." }],
      },
      {
        h: { hi: "बैनर और होर्डिंग", en: "Banners and hoardings" },
        p: [{ hi: "मुख्य सड़क, चौराहे और कथा स्थल के प्रवेश पर बैनर लगाएँ। बैनर पर जानकारी कम और बड़े अक्षरों में रखें: कथा का नाम, कथा वाचक, तिथि और स्थान। सार्वजनिक स्थानों पर बैनर लगाने के लिए स्थानीय नियम और अनुमति का ध्यान रखें, और कथा के बाद बैनर हटा दें।", en: "Put up banners on the main road, at crossings and at the venue entrance. Keep banner text short and large: the katha's name, the kathavachak, the dates and the place. Respect local rules and permissions for public spaces, and take the banners down after the katha." }],
      },
      {
        h: { hi: "विदेश में रहने वाले परिवारों के लिए", en: "For families abroad" },
        p: [{ hi: "जो परिवार भारत से बाहर कथा करा रहे हैं, उनके लिए अंग्रेज़ी और हिंदी, दोनों में निमंत्रण उपयोगी होता है, क्योंकि नई पीढ़ी अंग्रेज़ी अधिक पढ़ती है। अंग्रेज़ी में निमंत्रण के नमूने हमारे अंग्रेज़ी लेख में दिए गए हैं।", en: "For families holding a katha outside India, an invitation in both English and Hindi helps, since the younger generation reads English more. English samples are in our English article on invitation wording." }],
      },
      {
        h: { hi: "निमंत्रण के साथ विनम्र अनुरोध", en: "Polite requests to add" },
        list: [
          { hi: "समय से पधारें और पूरी कथा सुनें।", en: "Please arrive on time and stay for the whole katha." },
          { hi: "कथा स्थल पर नशा और धूम्रपान वर्जित है।", en: "Intoxicants and smoking are not allowed at the venue." },
          { hi: "वाहन निर्धारित पार्किंग में ही खड़ा करें।", en: "Please park only in the marked parking area." },
        ],
        links: [{ label: { hi: "भागवत कथा के नियम", en: "Bhagwat Katha rules" }, path: "/guide/bhagwat-katha-ke-niyam" }],
      },
      {
        h: { hi: "निमंत्रण में होने वाली आम गलतियाँ", en: "Common mistakes on invitations" },
        list: [
          { hi: "तिथि के साथ दिन का गलत नाम: छपाई से पहले कैलेंडर से मिलान करें।", en: "The wrong weekday beside a date: check against a calendar before printing." },
          { hi: "केवल गाँव का नाम, पूरा पता नहीं: बाहर से आने वालों के लिए ज़िला, थाना और पहचान चिह्न लिखें।", en: "Only the village name, not the full address: for visitors, add the district, police station area and a landmark." },
          { hi: "कथा वाचक के नाम या उपाधि की गलत वर्तनी: उनके कार्यालय से सही रूप पूछें।", en: "Misspelling the kathavachak's name or title: ask their office for the correct form." },
          { hi: "कलश यात्रा और भंडारे का समय न लिखना: यही दो कार्यक्रम सबसे अधिक लोग पूछते हैं।", en: "Leaving out the kalash yatra and bhandara times: these are the two things people ask about most." },
          { hi: "केवल एक फ़ोन नंबर: वह व्यस्त या बंद हो तो लोग संपर्क नहीं कर पाते; दो नंबर दें।", en: "Only one phone number: if it is busy or off, nobody can get through; give two." },
        ],
      },
      {
        h: { hi: "छोटा निमंत्रण संदेश (एक पंक्ति)", en: "A one-line reminder" },
        p: [{ hi: "कथा से एक दिन पहले और कलश यात्रा की सुबह एक छोटा याद दिलाने वाला संदेश भेजें: “जय श्री कृष्ण! कल प्रातः [समय] बजे [स्थान] से कलश यात्रा और दोपहर [समय] बजे से श्रीमद्भागवत कथा आरंभ। आप सादर आमंत्रित हैं।” ऐसे छोटे संदेश लंबे निमंत्रण से अधिक पढ़े जाते हैं।", en: "Send a short reminder the day before the katha and on the morning of the kalash yatra: “Jai Shri Krishna! Tomorrow at [time] the kalash yatra sets out from [place], and the Shrimad Bhagwat Katha begins at [time]. You are warmly invited.” Short messages like this get read more than long invitations." }],
      },
      {
        h: { hi: "डिजिटल निमंत्रण और QR कोड", en: "Digital invitations and QR codes" },
        p: [{ hi: "आज अधिकतर निमंत्रण मोबाइल पर ही पढ़े जाते हैं। डिजिटल कार्ड का आकार छोटा रखें, ताकि WhatsApp पर जल्दी खुले, और उसमें कथा स्थल का गूगल मैप लिंक अवश्य दें। छपे कार्ड पर दो QR कोड उपयोगी हैं: एक स्थान के नक्शे का और एक लाइव प्रसारण का। QR कोड छापने से पहले मोबाइल से स्कैन करके जाँच लें कि वह सही पेज खोलता है। कार्ड को PDF के साथ-साथ फ़ोटो रूप में भी बनवाएँ, क्योंकि कई बुज़ुर्ग PDF नहीं खोल पाते।", en: "Most invitations are now read on phones. Keep the digital card's file size small so it opens quickly on WhatsApp, and always include a Google Maps link to the venue. On a printed card, two QR codes help: one for the venue map and one for the live stream. Before printing, scan each code with a phone to check it opens the right page. Have the card made as an image as well as a PDF, because many elders cannot open PDFs." }],
      },
    ],
    faq: [
      { q: { hi: "भागवत कथा निमंत्रण कार्ड में क्या लिखें?", en: "What should a Bhagwat Katha invitation card say?" }, a: { hi: "कथा का नाम, कथा वाचक, तिथियाँ, रोज़ का समय, कलश यात्रा, हवन और भंडारे का समय, पूरा पता, आयोजक का नाम और संपर्क नंबर।", en: "The katha's name, the kathavachak, the dates, daily timing, the kalash yatra, havan and bhandara times, the full address, the organisers' name and contact numbers." } },
      { q: { hi: "निमंत्रण कार्ड कितने दिन पहले बाँटें?", en: "How early should cards go out?" }, a: { hi: "कथा से तीन-चार सप्ताह पहले, ताकि दूर के रिश्तेदार योजना बना सकें।", en: "Three to four weeks before the katha, so relatives from far away can plan." } },
      { q: { hi: "क्या केवल WhatsApp निमंत्रण पर्याप्त है?", en: "Is a WhatsApp invitation enough?" }, a: { hi: "अधिकतर लोगों के लिए हाँ। पर बड़ों और प्रमुख रिश्तेदारों को व्यक्तिगत रूप से कार्ड देना सम्मानजनक माना जाता है।", en: "For most people, yes. But handing cards in person to elders and close relatives is seen as respectful." } },
      { q: { hi: "क्या कार्ड पर कथा वाचक का चित्र छाप सकते हैं?", en: "Can we print the kathavachak's photo on the card?" }, a: { hi: "हाँ, पर उनके कार्यालय से अनुमति लेकर और उनके द्वारा दिया गया आधिकारिक चित्र ही उपयोग करें।", en: "Yes, but with their office's permission, and only using the official photo they provide." } },
      { q: { hi: "निमंत्रण कार्ड अंग्रेज़ी में भी बनवाएँ?", en: "Should we also make the card in English?" }, a: { hi: "यदि बहुत से रिश्तेदार विदेश या बड़े शहरों में हैं, तो हिंदी के साथ अंग्रेज़ी डिजिटल कार्ड उपयोगी है। छपा कार्ड हिंदी में ही रखना अधिक प्रचलित है।", en: "If many relatives live abroad or in big cities, an English digital card alongside the Hindi one helps. The printed card is usually kept in Hindi." } },
      { q: { hi: "निमंत्रण कार्ड की भाषा कैसी हो?", en: "What tone should the invitation take?" }, a: { hi: "विनम्र, सरल और आदरपूर्ण। भारी शब्दों के बजाय ऐसी भाषा रखें जिसे गाँव के बुज़ुर्ग और शहर के युवा, दोनों आसानी से पढ़ सकें। ऊपर मंगल श्लोक और नीचे निवेदक का नाम परंपरा का हिस्सा है।", en: "Humble, simple and respectful. Rather than heavy words, use language that village elders and city youth can both read easily. An auspicious verse at the top and the hosts' names at the bottom are part of the tradition." } },
    ],
    related: ["bhagwat-katha-aayojan-kaise-karen", "bhagwat-katha-kalash-yatra", "ghar-par-bhagwat-katha"],
  },
  {
    slug: "bhagwat-katha-samapan-bhandara",
    kind: "practical",
    approved: true,
    updated: "2026-12-23",
    title: { hi: "भागवत कथा समापन: हवन, पूर्णाहुति, विदाई और भंडारा कैसे करें", en: "Closing a Bhagwat Katha: havan, purnahuti, farewell and bhandara" },
    description: {
      hi: "भागवत कथा का समापन कैसे होता है? अंतिम दिन का हवन, पूर्णाहुति, कथा वाचक की विदाई, दक्षिणा, और हज़ारों लोगों के भंडारे की योजना, चरण दर चरण।",
      en: "How a Bhagwat Katha closes: the last day's havan, purnahuti, farewell to the kathavachak, dakshina, and planning a bhandara for thousands, step by step.",
    },
    summary: {
      hi: "कथा का अंतिम दिन सबसे भावुक और सबसे व्यस्त होता है। इस दिन कथा पूर्ण होती है, हवन और पूर्णाहुति होती है, कथा वाचक की विदाई होती है, और प्रायः सबसे बड़ा भंडारा भी। अच्छी योजना से यह दिन सुंदर बनता है; बिना योजना के यही दिन सबसे अधिक अव्यवस्था वाला होता है।",
      en: "The katha's last day is the most emotional and the busiest. The katha is completed, the havan and purnahuti are held, the kathavachak is seen off, and usually the biggest bhandara takes place. With good planning the day is beautiful; without it, it is the most chaotic of all.",
    },
    blocks: [
      {
        h: { hi: "अंतिम दिन का सामान्य क्रम", en: "The usual order of the last day" },
        list: [
          { hi: "सुबह: मूल पाठ की पूर्णता और पोथी पूजन।", en: "Morning: completion of the recitation and worship of the pothi." },
          { hi: "दोपहर: अंतिम दिन की कथा, सुदामा चरित्र और परीक्षित मोक्ष के प्रसंग।", en: "Afternoon: the final katha, with Sudama's story and Parikshit's liberation." },
          { hi: "कथा के बाद या अगली सुबह: हवन और पूर्णाहुति।", en: "After the katha or the next morning: havan and purnahuti." },
          { hi: "हवन के बाद: कथा वाचक, आचार्य और संगीत मंडली का सम्मान और विदाई।", en: "After the havan: honouring and seeing off the kathavachak, acharya and musicians." },
          { hi: "अंत में: भंडारा और प्रसाद वितरण।", en: "Finally: the bhandara and distribution of prasad." },
        ],
        p: [{ hi: "हवन उसी दिन होगा या अगले दिन, यह पहले से तय कर लें और निमंत्रण पत्र में स्पष्ट लिखें।", en: "Decide in advance whether the havan is the same day or the next, and say so clearly on the invitation." }],
      },
      {
        h: { hi: "हवन और पूर्णाहुति", en: "The havan and purnahuti" },
        p: [{ hi: "हवन में कथा के सात दिनों के ज्ञान यज्ञ को अग्नि को समर्पित किया जाता है। यजमान परिवार हवन कुंड के पास बैठता है और आचार्य जी मंत्रों के साथ आहुतियाँ दिलवाते हैं। अंत में सूखे नारियल (गोले) में घी और सामग्री भरकर पूर्णाहुति दी जाती है, जिसके साथ यज्ञ पूर्ण माना जाता है। हवन कुंड के आसपास बहुत अधिक भीड़ न होने दें; बच्चों को आग से दूर रखें और पास में पानी या रेत की बाल्टी रखें।", en: "In the havan, the seven days' yagna of knowledge is offered into the sacred fire. The host family sits by the havan kund and the acharya leads the offerings with mantras. At the end, a dry coconut filled with ghee and samagri is offered as the purnahuti, which completes the yagna. Do not let the crowd press around the kund; keep children away from the fire and a bucket of water or sand nearby." }],
        links: [{ label: { hi: "हवन सामग्री सूची", en: "Havan samagri list" }, path: "/guide/bhagwat-katha-samagri-list" }],
      },
      {
        h: { hi: "कथा वाचक की विदाई और दक्षिणा", en: "Farewell and dakshina for the kathavachak" },
        p: [{ hi: "विदाई कथा का भावुक क्षण होता है। यजमान परिवार कथा वाचक को वस्त्र, फल और दक्षिणा अर्पित करता है। दक्षिणा और यात्रा-व्यवस्था की बातें कथा से पहले ही स्पष्ट रूप से तय कर लें, ताकि अंतिम दिन कोई असमंजस न रहे। संगीत मंडली, आचार्य जी और सहायकों का सम्मान भी न भूलें; उन्होंने सात दिन कथा को संभाला है। कथा वाचक की वापसी यात्रा का समय और वाहन पहले से पक्का रखें।", en: "The farewell is an emotional moment. The host family offers the kathavachak cloth, fruit and dakshina. Settle the dakshina and travel arrangements clearly before the katha so there is no confusion on the last day. Do not forget to honour the musicians, the acharya and the helpers, who carried the katha for seven days. Confirm the time and vehicle for the kathavachak's return journey in advance." }],
        links: [{ label: { hi: "खर्च कैसे तय होता है", en: "How costs are decided" }, path: "/guide/bhagwat-katha-kharcha" }],
      },
      {
        h: { hi: "भंडारा कैसे करें: योजना", en: "Planning the bhandara" },
        p: [{ hi: "भंडारे की सफलता का पहला नियम है सही अनुमान। पिछले दिनों की भीड़ देखकर संख्या का अनुमान लगाएँ और उसमें लगभग 20 प्रतिशत जोड़ें, क्योंकि अंतिम दिन लोग अधिक आते हैं। मेन्यू सरल और सात्त्विक रखें, जैसे पूड़ी, सब्ज़ी, खीर या बूँदी, या क्षेत्र के अनुसार दाल-भात। अनुभवी हलवाई से लिखित में तय करें कि वह कितने लोगों का भोजन, किस समय तक, किन बर्तनों के साथ देगा।", en: "The first rule of a successful bhandara is a good estimate. Judge numbers from the earlier days' crowds and add about 20 percent, because more people come on the last day. Keep the menu simple and sattvic, such as puri, a vegetable, kheer or boondi, or dal and rice as is the custom in your region. Agree in writing with an experienced cook how many people they will serve, by what time and with which utensils." }],
      },
      {
        h: { hi: "भंडारे में बैठने और परोसने की व्यवस्था", en: "Seating and serving" },
        list: [
          { hi: "पंगत (भूमि पर बैठाकर) या बुफ़े: गाँव में पंगत अधिक सम्मानजनक और व्यवस्थित रहती है।", en: "Rows on the ground (pangat) or buffet: in villages the pangat is more respectful and orderly." },
          { hi: "पहले कथा वाचक की टीम, संत, ब्राह्मण और कन्याओं को भोजन कराने की परंपरा है।", en: "Custom is to feed the kathavachak's team, saints, Brahmins and young girls first." },
          { hi: "महिलाओं और बुज़ुर्गों के लिए अलग पंगत रखें।", en: "Keep separate rows for women and the elderly." },
          { hi: "परोसने वाले स्वयंसेवक टोपी या एक रंग का गमछा पहनें, ताकि पहचान रहे।", en: "Volunteers serving food should wear caps or the same coloured scarf, so they are easy to spot." },
          { hi: "हाथ धोने, पीने के पानी और कूड़ेदान की पर्याप्त व्यवस्था रखें।", en: "Provide plenty of hand-washing points, drinking water and bins." },
        ],
      },
      {
        h: { hi: "भोजन की स्वच्छता और बचे भोजन का उपयोग", en: "Food hygiene and leftovers" },
        p: [{ hi: "भोजन बनाने की जगह ढकी हुई हो, पानी साफ़ हो, और बना भोजन ढककर रखा जाए। गर्मी के मौसम में दूध से बनी चीज़ें जल्दी खराब होती हैं; उन्हें समय पर ही बनाएँ। बचा भोजन फेंकने के बजाय गौशाला, अनाथालय या ज़रूरतमंद परिवारों तक उसी दिन पहुँचाएँ। पत्तल-दोने और कचरे को इकट्ठा करके सही तरह से निपटाएँ; कथा स्थल को उसी रात साफ़ कर देना पूरे गाँव पर अच्छा प्रभाव छोड़ता है।", en: "Keep the cooking area covered, the water clean and cooked food covered. In summer, milk-based dishes spoil quickly, so make them close to serving time. Instead of throwing leftovers away, take them the same day to a gaushala, an orphanage or families in need. Collect leaf plates and waste and dispose of them properly; cleaning the venue that same night leaves a good impression on the whole village." }],
      },
      {
        h: { hi: "हिसाब और धन्यवाद", en: "Accounts and thanks" },
        p: [{ hi: "समापन के एक सप्ताह के भीतर समिति की बैठक करें, जिसमें पूरे आयोजन का आय-व्यय सबके सामने रखा जाए। जो राशि बचे, उसका उपयोग समिति के निर्णय से गौ सेवा, मंदिर, या अगले आयोजन के लिए करें। दानदाताओं, स्वयंसेवकों, हलवाई, टेंट और साउंड वालों को धन्यवाद दें; एक छोटा धन्यवाद संदेश और कथा की कुछ तस्वीरें WhatsApp पर साझा करें। यही पारदर्शिता अगली कथा का विश्वास बनाती है।", en: "Within a week of the closing, hold a committee meeting that puts the full income and expenses before everyone. Use any surplus, by committee decision, for gau seva, the temple or the next event. Thank donors, volunteers, the caterer, tent and sound suppliers; share a short thank-you note and some photos of the katha on WhatsApp. That openness builds trust for the next katha." }],
        links: [{ label: { hi: "गौ अभियान", en: "Gau abhiyan" }, path: "/gau-abhiyan" }],
      },
      {
        h: { hi: "कथा के बाद पोथी और कलश", en: "The pothi and kalash afterwards" },
        p: [{ hi: "यदि यजमान ने अपनी पोथी रखी थी, तो उसे घर के पूजा स्थान में सम्मान से रखें और समय-समय पर पाठ करें। मुख्य कलश का जल आचार्य जी के निर्देश से पौधों या तुलसी में अर्पित करें, और नारियल को प्रसाद के रूप में बाँटें या पवित्र जल में प्रवाहित करें, जैसी स्थानीय परंपरा हो।", en: "If the host kept a pothi of their own, place it respectfully in the home shrine and read from it from time to time. Offer the main kalash water to plants or the tulsi as the acharya directs, and share the coconut as prasad or immerse it in sacred water, as local custom has it." }],
      },
      {
        h: { hi: "अंतिम दिन की समय-सारणी का उदाहरण", en: "A sample timetable for the last day" },
        p: [{ hi: "हर आयोजन का समय अलग होता है, पर एक उदाहरण से योजना आसान होती है। मान लीजिए हवन अगले दिन सुबह है: सातवें दिन दोपहर 2 से 6 बजे अंतिम कथा, शाम को आरती और प्रसाद; अगले दिन सुबह 8 बजे हवन आरंभ, 10 बजे पूर्णाहुति, 10:30 बजे कथा वाचक और टीम का सम्मान, और 11 बजे से भंडारा। हलवाई को भंडारे का भोजन सुबह 10 बजे तक तैयार रखने के लिए कहें, ताकि पूर्णाहुति के बाद प्रतीक्षा न करनी पड़े।", en: "Every event keeps its own times, but an example makes planning easier. Say the havan is the next morning: on day seven the final katha from 2 to 6 pm, then aarti and prasad; the next day the havan starts at 8 am, purnahuti at 10, the kathavachak and team are honoured at 10:30, and the bhandara starts at 11. Ask the cook to have the food ready by 10, so nobody waits after the purnahuti." }],
      },
      {
        h: { hi: "भंडारे के लिए स्वयंसेवकों की टीम", en: "Volunteer teams for the bhandara" },
        list: [
          { hi: "परोसने वाली टीम: हर पंगत के लिए चार-पाँच लोग, जिनमें एक पानी और एक पूड़ी-रोटी देने वाला हो।", en: "Serving team: four or five people per row, including one for water and one for puris or rotis." },
          { hi: "रसोई सहायक: हलवाई के साथ सामान पहुँचाने और बर्तन सँभालने के लिए।", en: "Kitchen helpers: to carry supplies and handle vessels with the cook." },
          { hi: "स्वागत और व्यवस्था: लोगों को पंगत तक पहुँचाना, बुज़ुर्गों की सहायता।", en: "Welcome and order: guiding people to the rows and helping the elderly." },
          { hi: "सफ़ाई टीम: पत्तल उठाना, कचरा इकट्ठा करना और अंत में स्थल की सफ़ाई।", en: "Cleaning team: clearing leaf plates, collecting waste and cleaning the venue at the end." },
        ],
      },
      {
        h: { hi: "समापन के बाद श्रोताओं से जुड़े रहें", en: "Staying connected after the katha" },
        p: [{ hi: "कथा समाप्त होने के बाद भी उसका प्रभाव बना रहे, इसके लिए कई समितियाँ हर महीने एक दिन सत्संग या भजन संध्या रखती हैं। कथा के दौरान बने WhatsApp समूह को सक्रिय रखें, उसमें कथा के वीडियो लिंक साझा करें, और अगले आयोजन की सूचना वहीं दें। कथा की रिकॉर्डिंग बाद में देखने के लिए इस वेबसाइट पर भी उपलब्ध रहती है।", en: "To keep the katha's effect alive after it ends, many committees hold a satsang or bhajan evening one day each month. Keep the WhatsApp group formed during the katha active, share links to the katha videos there, and announce the next event in it. Recordings of kathas also remain on this site to watch later." }],
        links: [{ label: { hi: "कथाओं की रिकॉर्डिंग", en: "Katha recordings" }, path: "/events" }],
      },
    ],
    faq: [
      { q: { hi: "भागवत कथा का समापन कैसे होता है?", en: "How does a Bhagwat Katha close?" }, a: { hi: "अंतिम दिन कथा पूर्ण होने के बाद हवन और पूर्णाहुति होती है, फिर कथा वाचक की विदाई और भंडारा।", en: "After the final day's katha comes the havan and purnahuti, then the farewell to the kathavachak and the bhandara." } },
      { q: { hi: "भंडारे में कितने लोगों का भोजन बनवाएँ?", en: "How many people should the bhandara cater for?" }, a: { hi: "पिछले दिनों की भीड़ के आधार पर अनुमान लगाएँ और लगभग 20 प्रतिशत अधिक रखें। बचा भोजन ज़रूरतमंदों तक पहुँचाएँ।", en: "Estimate from earlier days' crowds and add about 20 percent. Send any leftovers to people in need." } },
      { q: { hi: "क्या हवन कथा के अगले दिन हो सकता है?", en: "Can the havan be held the day after the katha?" }, a: { hi: "हाँ, कई स्थानों पर हवन अगले दिन सुबह होता है। यह कथा वाचक और आचार्य जी से पहले तय कर लें।", en: "Yes, in many places it is held the next morning. Settle this with the kathavachak and acharya in advance." } },
      { q: { hi: "भंडारे में क्या बनवाएँ?", en: "What should be served at the bhandara?" }, a: { hi: "सरल और सात्त्विक भोजन, बिना प्याज़-लहसुन: जैसे पूड़ी, सब्ज़ी, खीर या बूँदी, या क्षेत्र की परंपरा के अनुसार दाल-भात।", en: "Simple sattvic food without onion or garlic, such as puri, a vegetable, kheer or boondi, or dal and rice as your region prefers." } },
      { q: { hi: "कथा के बाद बची दान राशि का क्या करें?", en: "What should we do with leftover donations?" }, a: { hi: "समिति की बैठक में सबकी सहमति से उसका उपयोग गौ सेवा, मंदिर, विद्यालय या अगले आयोजन के लिए करें, और हिसाब सार्वजनिक रखें।", en: "Decide together at a committee meeting to use it for gau seva, the temple, a school or the next event, and keep the accounts public." } },
      { q: { hi: "कथा वाचक की विदाई में क्या भेंट करें?", en: "What should we offer the kathavachak at the farewell?" }, a: { hi: "परंपरा में वस्त्र, फल, मिठाई और पहले से तय दक्षिणा भेंट की जाती है। सबसे बड़ी भेंट सम्मान और कृतज्ञता है; विदाई जल्दबाज़ी में न करें, और संगीत मंडली को भी उतने ही आदर से विदा करें।", en: "By custom: cloth, fruit, sweets and the dakshina agreed in advance. The greatest offering is respect and gratitude; do not rush the farewell, and see off the musicians with equal honour." } },
    ],
    related: ["bhagwat-katha-samagri-list", "bhagwat-katha-7-din-ki-kyon", "bhagwat-katha-aayojan-kaise-karen"],
  },
  {
    slug: "manas-ji-maharaj-kaun-hain",
    kind: "practical",
    approved: true,
    updated: "2026-12-24",
    title: { hi: "मानस जी महाराज कौन हैं? बाल व्यास मानस जी महाराज की सही पहचान", en: "Who is Manas Ji Maharaj? Identifying Bal Vyas Manas Ji Maharaj" },
    description: {
      hi: "मानस जी महाराज नाम से कई वक्ता जाने जाते हैं। बाल व्यास मानस जी महाराज कौन हैं, उनकी उपाधियाँ, कथाएँ, आधिकारिक चैनल और संपर्क, ताकि आप सही व्यक्ति तक पहुँचें।",
      en: "Several speakers are known by the name Manas Ji Maharaj. Who Bal Vyas Manas Ji Maharaj is, his titles, kathas, official channel and contact, so you reach the right person.",
    },
    summary: {
      hi: "इंटरनेट पर “मानस जी महाराज” खोजने पर एक से अधिक संत और कथा वाचक दिखते हैं, जिनके नाम मिलते-जुलते हैं। यह पृष्ठ बताता है कि बाल व्यास मानस जी महाराज कौन हैं, उन्हें कैसे पहचानें, और उनसे आधिकारिक रूप से कैसे संपर्क करें। यह वेबसाइट केवल बाल व्यास मानस जी महाराज की आधिकारिक वेबसाइट है।",
      en: "Searching for “Manas Ji Maharaj” online brings up more than one saint and kathavachak with similar names. This page explains who Bal Vyas Manas Ji Maharaj is, how to recognise him, and how to reach him officially. This is the official website of Bal Vyas Manas Ji Maharaj only.",
    },
    blocks: [
      {
        h: { hi: "एक नाम, अलग-अलग व्यक्ति", en: "One name, different people" },
        p: [
          { hi: "“मानस” शब्द श्रीरामचरितमानस से जुड़ा है, इसलिए कथा जगत में बहुत से संतों और वक्ताओं के नाम में यह शब्द आता है। उदाहरण के लिए, आचार्य श्री मानस जी महाराज, जिनका YouTube चैनल “SHRI MANAS JI MAHARAJ” (@shrimanasjimaharaj102) है, एक अलग व्यक्ति हैं, और बाल व्यास मानस जी महाराज अलग, जिनका आधिकारिक चैनल “bal vyas manas ji” (@balvyasmanasji) है। दोनों के कार्य, कथाएँ और संपर्क अलग हैं। हम सभी संतों और कथा वाचकों के प्रति पूर्ण सम्मान रखते हैं; यह पृष्ठ केवल इसलिए है ताकि श्रद्धालु और आयोजक सही व्यक्ति तक पहुँच सकें।", en: "The word “Manas” comes from the Shri Ramcharitmanas, so many saints and speakers in the katha world carry it in their names. For example, Acharya Shri Manas Ji Maharaj, whose YouTube channel is “SHRI MANAS JI MAHARAJ” (@shrimanasjimaharaj102), is a different person from Bal Vyas Manas Ji Maharaj, whose official channel is “bal vyas manas ji” (@balvyasmanasji). Their work, kathas and contacts are separate. We hold every saint and kathavachak in full respect; this page exists only so that devotees and organisers reach the right person." },
          { hi: "यदि आप बाल व्यास मानस जी महाराज की कथा सुनना, उनकी लाइव कथा देखना या उनकी कथा अपने यहाँ कराना चाहते हैं, तो नीचे दी गई पहचान और आधिकारिक संपर्क ही उपयोग करें।", en: "If you want to hear Bal Vyas Manas Ji Maharaj, watch his live kathas or invite him for a katha, use only the identity and official contacts below." },
        ],
      },
      {
        h: { hi: "बाल व्यास मानस जी महाराज कौन हैं", en: "Who Bal Vyas Manas Ji Maharaj is" },
        p: [{ hi: "बाल व्यास मानस जी महाराज गुरुकुल परंपरा में पले-बढ़े कथा व्यास हैं, जो श्रीमद्भागवत कथा, श्रीराम कथा, शिव महापुराण कथा और प्रवचन करते हैं। मध्य प्रदेश के एक गाँव से निकलकर उन्होंने दिल्ली, हरिद्वार और वाराणसी के गुरुकुलों में शिक्षा पाई, पूरी श्रीमद्भगवद्गीता कंठस्थ की, और शास्त्री व आचार्य की उपाधियाँ प्राप्त कीं। 2009 में गीता प्रवचन के लिए ब्रज के विद्वानों ने उन्हें “बाल व्यास” की उपाधि दी, और तभी से वे बाल व्यास मानस जी महाराज के नाम से जाने जाते हैं। उनका जन्म नाम मानस तिवारी है।", en: "Bal Vyas Manas Ji Maharaj is a katha vyas raised in the gurukul tradition, who gives Shrimad Bhagwat Katha, Shri Ram Katha, Shiv Mahapuran Katha and pravachan. From a village in Madhya Pradesh he went on to study in gurukuls in Delhi, Haridwar and Varanasi, learned the whole Bhagavad Gita by heart, and earned Shastri and Acharya degrees. In 2009 Braj scholars gave him the title “Bal Vyas” for his Gita pravachan, and he has been known as Bal Vyas Manas Ji Maharaj ever since. His birth name is Manas Tiwari." }],
        links: [{ label: { hi: "पूरा जीवन परिचय", en: "Full biography" }, path: "/about" }],
      },
      {
        h: { hi: "उनकी उपाधियाँ", en: "His titles" },
        p: [{ hi: "बाल व्यास मानस जी महाराज के नाम के साथ कई उपाधियाँ जुड़ी हैं, जो उनकी कथा, सेवा और युवाओं से जुड़ाव को दर्शाती हैं:", en: "Several titles are attached to Bal Vyas Manas Ji Maharaj's name, reflecting his katha, his service and his bond with young people:" }],
        list: [
          { hi: "बाल व्यास: कम आयु में व्यासपीठ के योग्य वक्ता; 2009 में ब्रज के विद्वानों द्वारा।", en: "Bal Vyas: a speaker worthy of the vyaspeeth at a young age; given by Braj scholars in 2009." },
          { hi: "धर्म रक्षक: अनेक संत सभाओं द्वारा दी गई उपाधि।", en: "Dharma Rakshak: a title from many assemblies of saints." },
          { hi: "मानस मर्मज्ञ: श्रीरामचरितमानस के मर्म, यानी गहरे अर्थ को जानने वाले।", en: "Manas Marmagya: one who knows the inner meaning of the Shri Ramcharitmanas." },
          { hi: "भागवत रसिक और भागवत भ्रमर: श्रीमद्भागवत के रस में डूबे रहने वाले, जैसे भ्रमर फूल के रस में।", en: "Bhagwat Rasik and Bhagwat Bhramar: one immersed in the Bhagwat's nectar, as a bee is drawn to a flower." },
          { hi: "यूथ गुरु जी और यूथ आइकन: युवाओं को संस्कृति और राष्ट्रप्रेम से जोड़ने के लिए।", en: "Youth Guru Ji and Youth Icon: for bringing young people to culture and love of country." },
          { hi: "सिंगरौली रत्न और व्रज रत्न: सिंगरौली और व्रज क्षेत्र से मिला सम्मान।", en: "Singrauli Ratna and Vraj Ratna: honours from the Singrauli and Braj regions." },
        ],
      },
      {
        h: { hi: "उन्हें कैसे पहचानें: आधिकारिक माध्यम", en: "How to recognise him: official channels" },
        list: [
          { hi: "आधिकारिक वेबसाइट: manasjimaharaj.com (यही वेबसाइट)।", en: "Official website: manasjimaharaj.com (this website)." },
          { hi: "आधिकारिक YouTube चैनल: @balvyasmanasji, जहाँ उनकी कथाएँ लाइव आती हैं और पूरी रिकॉर्डिंग रहती है।", en: "Official YouTube channel: @balvyasmanasji, where his kathas stream live and full recordings are kept." },
          { hi: "कार्यालय फ़ोन और WhatsApp: +91 62027 21229।", en: "Office phone and WhatsApp: +91 62027 21229." },
          { hi: "कथा बुकिंग: केवल इस वेबसाइट के कथा आयोजन पेज या कार्यालय नंबर से।", en: "Katha booking: only through this site's booking page or the office number." },
        ],
        p: [{ hi: "यदि कोई अन्य नंबर, पेज या व्यक्ति बाल व्यास मानस जी महाराज के नाम से कथा बुकिंग या दान माँगे, तो पहले कार्यालय से पुष्टि करें।", en: "If any other number, page or person asks for katha bookings or donations in Bal Vyas Manas Ji Maharaj's name, confirm with the office first." }],
        links: [
          { label: { hi: "संपर्क", en: "Contact" }, path: "/contact" },
          { label: { hi: "कथा आयोजन हेतु संपर्क", en: "Book a katha" }, path: "/katha-aayojan" },
        ],
      },
      {
        h: { hi: "उनकी कथाएँ और कार्य", en: "His kathas and work" },
        p: [{ hi: "2021 से अब तक उनकी 32 कथाओं की दिन-प्रतिदिन रिकॉर्डिंग इस वेबसाइट पर है: बिहार, उत्तर प्रदेश, मध्य प्रदेश, दिल्ली, हरियाणा, राजस्थान और उत्तराखंड में। वृंदावन, महाकाल उज्जैन, विंध्याचल धाम, टपकेश्वर देहरादून और नाथद्वारा जैसे तीर्थों में उनकी कथाएँ हुई हैं। विदेश में वे नीदरलैंड, इंडोनेशिया, मॉरीशस, सूरीनाम, वियतनाम और लंदन में कथा-प्रवचन कर चुके हैं।", en: "Day-by-day recordings of 32 of his kathas since 2021 are on this site, across Bihar, Uttar Pradesh, Madhya Pradesh, Delhi, Haryana, Rajasthan and Uttarakhand. He has given katha at tirths such as Vrindavan, Mahakal in Ujjain, Vindhyachal Dham, Tapkeshwar in Dehradun and Nathdwara. Abroad, he has spoken in the Netherlands, Indonesia, Mauritius, Suriname, Vietnam and London." }],
        links: [{ label: { hi: "सभी कथाएँ", en: "All kathas" }, path: "/events" }],
      },
      {
        h: { hi: "भारत गाथा और सेवा", en: "Bharat Gatha and service" },
        p: [{ hi: "कथा के साथ बाल व्यास मानस जी महाराज ने “भारत गाथा” के रूप में स्वतंत्रता सेनानियों की कथा कही, भारत की सीमाओं पर सैनिकों को सुनाई, और श्रीनगर के लाल चौक पर तिरंगा फहराया। 2016 से 2020 तक उन्होंने वृंदावन में अनाथाश्रम चलाया, जिसके लिए राष्ट्रपति जी ने उन्हें सम्मानित किया। वे गौ सेवा अभियान भी चलाते हैं।", en: "Alongside katha, Bal Vyas Manas Ji Maharaj told the stories of India's freedom fighters as “Bharat Gatha”, took them to soldiers at the borders, and raised the Tricolour at Lal Chowk in Srinagar. From 2016 to 2020 he ran an orphanage in Vrindavan, for which the President of India honoured him. He also leads a campaign for the care of cows." }],
        links: [
          { label: { hi: "भारत गाथा", en: "Bharat Gatha" }, path: "/guide/bharat-gatha-swatantrata-senani" },
          { label: { hi: "गौ अभियान", en: "Gau abhiyan" }, path: "/gau-abhiyan" },
          { label: { hi: "सेवा प्रकल्प", en: "Seva projects" }, path: "/seva" },
        ],
      },
      {
        h: { hi: "नाम लिखने के अलग-अलग तरीके", en: "Different ways people write his name" },
        p: [{ hi: "हिंदी और अंग्रेज़ी में लोग उनका नाम कई तरह से लिखते और खोजते हैं: बाल व्यास मानस जी महाराज, बालव्यास मानस जी महाराज, मानस जी महाराज, मानस महाराज, Bal Vyas Manas Ji Maharaj, Balvyas Manas Ji Maharaj, Manasji Maharaj, Manas Maharaj या Manas Ji Maharaj। जल्दी में टाइप करते समय “Manaji Maharaj” या “Balvyas Manaji” जैसी वर्तनी भी बन जाती है। ये सभी नाम इसी पृष्ठ पर बताए गए एक ही व्यक्ति के लिए हैं, जब उनके साथ “बाल व्यास” लिखा हो या YouTube चैनल @balvyasmanasji हो। केवल “मानस जी महाराज” लिखे होने पर, खासकर “आचार्य” या किसी दूसरे उपनाम के साथ, वह कोई दूसरे वक्ता भी हो सकते हैं।", en: "In Hindi and English people write and search his name in many ways: Bal Vyas Manas Ji Maharaj, Balvyas Manas Ji Maharaj, Manas Ji Maharaj, Manas Maharaj, Manasji Maharaj, or the Hindi forms बाल व्यास मानस जी महाराज and मानस जी महाराज. Typing in a hurry also produces spellings such as “Manaji Maharaj” or “Balvyas Manaji”. All of these refer to the one person described on this page when “Bal Vyas” goes with the name or the YouTube channel is @balvyasmanasji. Where only “Manas Ji Maharaj” appears, especially with “Acharya” or another prefix, it may be a different speaker." }],
      },
      {
        h: { hi: "आयोजकों के लिए जाँच सूची", en: "A checklist for organisers" },
        p: [{ hi: "कथा का निमंत्रण देने से पहले कुछ बातें जाँच लेना हर आयोजक के लिए उपयोगी है, ताकि बाद में भ्रम न हो:", en: "Before sending a katha invitation, a few checks help every organiser avoid confusion later:" }],
        list: [
          { hi: "पोस्टर, बैनर और निमंत्रण पत्र पर पूरा नाम “बाल व्यास मानस जी महाराज” लिखें, केवल “मानस जी महाराज” नहीं।", en: "Write the full name “Bal Vyas Manas Ji Maharaj” on posters, banners and invitation cards, not just “Manas Ji Maharaj”." },
          { hi: "बात केवल आधिकारिक कार्यालय नंबर पर करें, और तिथि की पुष्टि वहीं से लें।", en: "Speak only to the official office number, and confirm the dates there." },
          { hi: "यदि आपने किसी वीडियो को देखकर संपर्क किया है, तो देख लें कि वह @balvyasmanasji चैनल का है।", en: "If you got in touch after watching a video, check that it is from the @balvyasmanasji channel." },
          { hi: "लाइव प्रसारण के लिए भी आधिकारिक चैनल का ही लिंक साझा करें, ताकि श्रद्धालु सही कथा तक पहुँचें।", en: "For live streams, share only the official channel's link, so devotees reach the right katha." },
          { hi: "किसी भी अग्रिम राशि या दान से पहले कार्यालय से फ़ोन पर पुष्टि करें।", en: "Confirm by phone with the office before paying any advance or donation." },
        ],
      },
      {
        h: { hi: "सम्मान के साथ अलग पहचान", en: "A separate identity, with respect" },
        p: [{ hi: "कथा परंपरा में एक जैसे नाम होना स्वाभाविक है, क्योंकि बहुत से संत अपने नाम में भगवान, ग्रंथ या गुरु का नाम जोड़ते हैं। इसमें किसी की तुलना या किसी को छोटा-बड़ा बताने की बात नहीं है। हर वक्ता अपनी साधना और अपने श्रोताओं के साथ अपना कार्य करता है। यह पृष्ठ केवल इतना स्पष्ट करता है कि manasjimaharaj.com, YouTube चैनल @balvyasmanasji और कार्यालय नंबर +91 62027 21229 बाल व्यास मानस जी महाराज के हैं, और किसी अन्य “मानस जी महाराज” से इनका कोई संबंध नहीं है।", en: "Similar names are natural in the katha tradition, because many saints add the name of God, a scripture or their guru to their own. This is not about comparing anyone or ranking anyone above another. Every speaker does their own work with their own sadhana and listeners. This page only makes clear that manasjimaharaj.com, the YouTube channel @balvyasmanasji and the office number +91 62027 21229 belong to Bal Vyas Manas Ji Maharaj, and have no connection with any other “Manas Ji Maharaj”." }],
      },
    ],
    faq: [
      { q: { hi: "क्या आचार्य मानस जी महाराज और बाल व्यास मानस जी महाराज एक ही हैं?", en: "Are Acharya Manas Ji Maharaj and Bal Vyas Manas Ji Maharaj the same person?" }, a: { hi: "नहीं, ये दो अलग व्यक्ति हैं। “SHRI MANAS JI MAHARAJ” (@shrimanasjimaharaj102) चैनल बाल व्यास मानस जी महाराज का नहीं है; उनका आधिकारिक चैनल @balvyasmanasji है। यह वेबसाइट केवल बाल व्यास मानस जी महाराज की आधिकारिक वेबसाइट है।", en: "No, they are two different people. The “SHRI MANAS JI MAHARAJ” channel (@shrimanasjimaharaj102) is not Bal Vyas Manas Ji Maharaj's; his official channel is @balvyasmanasji. This website is the official website of Bal Vyas Manas Ji Maharaj only." } },
      { q: { hi: "बाल व्यास मानस जी महाराज का YouTube चैनल कौन-सा है?", en: "Which is Bal Vyas Manas Ji Maharaj's YouTube channel?" }, a: { hi: "उनका आधिकारिक चैनल @balvyasmanasji है। उनकी लाइव कथा और पुरानी कथाओं की रिकॉर्डिंग वहीं आती है।", en: "His official channel is @balvyasmanasji. His live kathas and past recordings are posted there." } },
      { q: { hi: "बाल व्यास मानस जी महाराज से कथा के लिए कैसे संपर्क करें?", en: "How do I contact Bal Vyas Manas Ji Maharaj for a katha?" }, a: { hi: "इस वेबसाइट के कथा आयोजन पेज पर फ़ॉर्म भरें, या कार्यालय के नंबर +91 62027 21229 पर फ़ोन या WhatsApp करें।", en: "Fill in the form on this site's booking page, or call or WhatsApp the office on +91 62027 21229." } },
      { q: { hi: "बाल व्यास मानस जी महाराज का असली नाम क्या है?", en: "What is Bal Vyas Manas Ji Maharaj's real name?" }, a: { hi: "उनका जन्म नाम मानस तिवारी है। 2009 में “बाल व्यास” की उपाधि मिलने के बाद से वे बाल व्यास मानस जी महाराज के नाम से जाने जाते हैं।", en: "His birth name is Manas Tiwari. Since receiving the title “Bal Vyas” in 2009 he has been known as Bal Vyas Manas Ji Maharaj." } },
      { q: { hi: "बाल व्यास मानस जी महाराज कौन-कौन सी कथाएँ करते हैं?", en: "Which kathas does Bal Vyas Manas Ji Maharaj give?" }, a: { hi: "वे श्रीमद्भागवत कथा, श्रीराम कथा, शिव महापुराण कथा और प्रवचन करते हैं, और स्वतंत्रता सेनानियों पर भारत गाथा भी कह चुके हैं। उनकी सभी रिकॉर्ड की गई कथाएँ इस वेबसाइट के कथा पेज पर दिन-प्रतिदिन देखी जा सकती हैं।", en: "He gives Shrimad Bhagwat Katha, Shri Ram Katha, Shiv Mahapuran Katha and pravachan, and has also told Bharat Gatha about India's freedom fighters. All his recorded kathas can be watched day by day on this website's events page, with each katha's place and dates." } },
    ],
    related: ["bal-vyas-kaun-hote-hain", "bharat-gatha-swatantrata-senani", "sabse-achha-kathavachak-kaun"],
  },
  {
    slug: "bharat-gatha-swatantrata-senani",
    kind: "practical",
    approved: true,
    updated: "2026-12-24",
    title: { hi: "भारत गाथा: स्वतंत्रता सेनानियों की कथा, बाल व्यास मानस जी महाराज", en: "Bharat Gatha: the katha of India's freedom fighters by Bal Vyas Manas Ji Maharaj" },
    description: {
      hi: "भारत गाथा क्या है? बाल व्यास मानस जी महाराज द्वारा चंद्रशेखर आज़ाद, भगत सिंह, सुखदेव, राजगुरु और रामप्रसाद बिस्मिल की गाथा, कथा की शैली में। सीमा से लाल चौक तक।",
      en: "What is Bharat Gatha? The stories of Chandrashekhar Azad, Bhagat Singh, Sukhdev, Rajguru and Ramprasad Bismil, told like a katha by Bal Vyas Manas Ji Maharaj.",
    },
    summary: {
      hi: "जिस प्रकार भागवत कथा, राम कथा और शिव महापुराण की कथा होती है, उसी प्रकार बाल व्यास मानस जी महाराज ने देश के स्वतंत्रता सेनानियों के लिए “भारत गाथा” का आयोजन किया। 2019 से 2023 के बीच उन्होंने यह गाथा जगह-जगह, भारत की सीमाओं पर सैनिकों के बीच, और श्रीनगर के लाल चौक तक पहुँचाई। यह पृष्ठ भारत गाथा का परिचय और उन वीरों की संक्षिप्त कथा है।",
      en: "Just as there are kathas of the Bhagwat, the Ramayana and the Shiv Mahapuran, Bal Vyas Manas Ji Maharaj created “Bharat Gatha” for India's freedom fighters. Between 2019 and 2023 he took it from place to place, to soldiers at India's borders and all the way to Lal Chowk in Srinagar. This page introduces Bharat Gatha and the heroes whose stories it tells.",
    },
    blocks: [
      {
        h: { hi: "भारत गाथा क्या है", en: "What Bharat Gatha is" },
        p: [
          { hi: "भारत गाथा स्वतंत्रता सेनानियों के जीवन, त्याग और बलिदान की कथा है, जो उसी भाव और शैली में कही जाती है जैसे भगवान की कथा: प्रसंग, भजन, देशभक्ति गीत और श्रोताओं के साथ संवाद। बाल व्यास मानस जी महाराज का लक्ष्य है कि भारत में संस्कृति, सभ्यता और राष्ट्रप्रेम की भावना प्रत्येक व्यक्ति के हृदय में सदा बनी रहे। भारत गाथा इसी लक्ष्य का एक रूप है।", en: "Bharat Gatha is the story of the lives, sacrifice and martyrdom of India's freedom fighters, told in the spirit and style of a katha of God: episodes, bhajans, patriotic songs and conversation with the audience. Bal Vyas Manas Ji Maharaj's aim is that love of culture, civilisation and country lives on in every Indian heart. Bharat Gatha is one form of that aim." },
          { hi: "इंटरनेट पर “भारत गाथा” नाम से पुस्तकें, झाँकियाँ और गीत भी मिलते हैं। यह पृष्ठ विशेष रूप से बाल व्यास मानस जी महाराज की भारत गाथा के बारे में है।", en: "Online you will also find books, tableaux and songs named “Bharat Gatha”. This page is specifically about Bal Vyas Manas Ji Maharaj's Bharat Gatha." },
        ],
      },
      {
        h: { hi: "सीमा से लाल चौक तक", en: "From the borders to Lal Chowk" },
        p: [{ hi: "बाल व्यास मानस जी महाराज भारत गाथा को जगह-जगह लेकर गए, और भारत की सीमाओं पर तैनात सैनिकों को भी यह गाथा सुनाई। श्रीनगर के लाल चौक पर लगभग एक हज़ार लोगों के बीच उन्होंने तिरंगा फहराकर प्रवचन किया और “वंदे मातरम्” सहित देशभक्ति गीत गाए। उनके लिए राष्ट्रसेवा और धर्मसेवा अलग नहीं हैं; दोनों एक ही संस्कार से निकलती हैं।", en: "Bal Vyas Manas Ji Maharaj took Bharat Gatha from place to place, and told it to soldiers posted at India's borders. At Lal Chowk in Srinagar, before a crowd of about a thousand, he raised the Tricolour, gave a pravachan and sang patriotic songs including “Vande Mataram”. For him, service to the nation and service to dharma are not separate; both grow from the same values." }],
        links: [{ label: { hi: "उनका जीवन परिचय", en: "His biography" }, path: "/about" }],
      },
      {
        h: { hi: "चंद्रशेखर आज़ाद", en: "Chandrashekhar Azad" },
        p: [{ hi: "चंद्रशेखर आज़ाद का जन्म 23 जुलाई 1906 को मध्य प्रदेश के भाबरा गाँव में हुआ, जिसे आज चंद्रशेखर आज़ाद नगर कहते हैं। किशोर आयु में असहयोग आंदोलन में गिरफ़्तार होने पर उन्होंने अदालत में अपना नाम “आज़ाद” बताया, और यही नाम उनकी पहचान बन गया। वे हिंदुस्तान सोशलिस्ट रिपब्लिकन एसोसिएशन के प्रमुख नेता बने। उन्होंने प्रण लिया था कि वे कभी जीवित अंग्रेज़ों के हाथ नहीं आएँगे। 27 फ़रवरी 1931 को प्रयागराज के अल्फ़्रेड पार्क में, जो अब चंद्रशेखर आज़ाद पार्क है, घिर जाने पर उन्होंने अंतिम क्षण तक संघर्ष किया और अपना प्रण निभाया।", en: "Chandrashekhar Azad was born on 23 July 1906 in Bhabra village in Madhya Pradesh, now called Chandrashekhar Azad Nagar. Arrested as a teenager during the Non-Cooperation Movement, he gave his name in court as “Azad”, free, and the name stayed with him. He became a leading figure of the Hindustan Socialist Republican Association. He had vowed never to be taken alive by the British. On 27 February 1931, surrounded in Alfred Park in Prayagraj, now Chandrashekhar Azad Park, he fought to the last and kept his vow." }],
      },
      {
        h: { hi: "भगत सिंह", en: "Bhagat Singh" },
        p: [{ hi: "भगत सिंह का जन्म 28 सितंबर 1907 को पंजाब के लायलपुर ज़िले के बंगा गाँव में हुआ, जो अब पाकिस्तान में है। 1919 के जलियाँवाला बाग़ हत्याकांड ने बालक भगत सिंह के मन पर गहरी छाप छोड़ी। 8 अप्रैल 1929 को उन्होंने बटुकेश्वर दत्त के साथ दिल्ली की केंद्रीय विधानसभा में बम फेंककर “इंक़लाब ज़िंदाबाद” का नारा लगाया और स्वयं गिरफ़्तारी दी, ताकि अदालत को अपने विचारों का मंच बना सकें। 23 मार्च 1931 को लाहौर जेल में उन्हें सुखदेव और राजगुरु के साथ फाँसी दी गई। यह दिन आज शहीद दिवस के रूप में याद किया जाता है।", en: "Bhagat Singh was born on 28 September 1907 in Banga village in Lyallpur district of Punjab, now in Pakistan. The Jallianwala Bagh massacre of 1919 left a deep mark on the boy. On 8 April 1929, with Batukeshwar Dutt, he threw a bomb in the Central Legislative Assembly in Delhi, raised the cry “Inquilab Zindabad” and courted arrest, so that he could turn the court into a platform for his ideas. On 23 March 1931 he was hanged in Lahore jail with Sukhdev and Rajguru. The day is remembered as Shaheed Diwas, Martyrs' Day." }],
      },
      {
        h: { hi: "सुखदेव और राजगुरु", en: "Sukhdev and Rajguru" },
        p: [{ hi: "सुखदेव थापर का जन्म 15 मई 1907 को लुधियाना में हुआ। वे लाहौर में क्रांतिकारी संगठन के प्रमुख आयोजकों में थे और युवाओं को आंदोलन से जोड़ते थे। शिवराम हरि राजगुरु का जन्म 24 अगस्त 1908 को महाराष्ट्र के खेड़ में हुआ, जिसे अब राजगुरुनगर कहते हैं। दोनों भगत सिंह के अभिन्न साथी थे, और 23 मार्च 1931 को तीनों ने एक साथ हँसते हुए फाँसी का फंदा स्वीकार किया। भारत गाथा में इन तीनों की मित्रता और एक-दूसरे के लिए त्याग की कथा युवाओं को विशेष रूप से प्रेरित करती है।", en: "Sukhdev Thapar was born on 15 May 1907 in Ludhiana. He was among the key organisers of the revolutionary movement in Lahore and drew young people into it. Shivaram Hari Rajguru was born on 24 August 1908 in Khed in Maharashtra, now called Rajgurunagar. Both were inseparable comrades of Bhagat Singh, and on 23 March 1931 the three went to the gallows together, smiling. In Bharat Gatha, the story of their friendship and sacrifice for one another inspires young people especially." }],
      },
      {
        h: { hi: "रामप्रसाद बिस्मिल", en: "Ramprasad Bismil" },
        p: [{ hi: "रामप्रसाद बिस्मिल का जन्म 11 जून 1897 को उत्तर प्रदेश के शाहजहाँपुर में हुआ। वे क्रांतिकारी होने के साथ एक संवेदनशील कवि थे, और “बिस्मिल” उनका काव्य नाम था। 9 अगस्त 1925 को उन्होंने अशफ़ाक़ उल्ला ख़ाँ और साथियों के साथ काकोरी में अंग्रेज़ी ख़ज़ाने वाली ट्रेन को रोककर ख़ज़ाना अपने अधिकार में लिया, जिसे काकोरी कांड कहा जाता है। 19 दिसंबर 1927 को गोरखपुर जेल में उन्हें फाँसी दी गई। उनकी कविताएँ आज भी देशभक्ति का स्वर बनकर गाई जाती हैं।", en: "Ramprasad Bismil was born on 11 June 1897 in Shahjahanpur in Uttar Pradesh. A revolutionary and also a sensitive poet, he wrote under the pen name “Bismil”. On 9 August 1925, with Ashfaqulla Khan and comrades, he stopped a train carrying British treasury money at Kakori and seized it, in what is known as the Kakori action. He was hanged in Gorakhpur jail on 19 December 1927. His poems are still sung as the voice of patriotism." }],
      },
      {
        h: { hi: "काकोरी के साथी: अशफ़ाक़ उल्ला ख़ाँ", en: "Bismil's comrade at Kakori: Ashfaqulla Khan" },
        p: [{ hi: "रामप्रसाद बिस्मिल की कथा उनके घनिष्ठ मित्र अशफ़ाक़ उल्ला ख़ाँ के बिना अधूरी है। अशफ़ाक़ का जन्म 22 अक्टूबर 1900 को शाहजहाँपुर में हुआ। वे भी कवि थे और काकोरी कांड में बिस्मिल के साथ थे। 19 दिसंबर 1927 को, जिस दिन बिस्मिल को गोरखपुर में फाँसी हुई, उसी दिन अशफ़ाक़ को फ़ैज़ाबाद जेल में फाँसी दी गई। दो अलग धर्मों के दो मित्रों का एक ही देश के लिए एक ही दिन बलिदान, भारत की एकता की सबसे सुंदर कथाओं में से एक है।", en: "The story of Ramprasad Bismil is incomplete without his close friend Ashfaqulla Khan. Ashfaqulla was born on 22 October 1900 in Shahjahanpur. He too was a poet, and stood with Bismil in the Kakori action. On 19 December 1927, the day Bismil was hanged in Gorakhpur, Ashfaqulla was hanged in Faizabad jail. Two friends of two faiths giving their lives for one country on the same day is one of the most beautiful stories of India's unity." }],
      },
      {
        h: { hi: "कथा परंपरा और राष्ट्रप्रेम", en: "The katha tradition and love of country" },
        p: [{ hi: "रामायण और भागवत की कथाएँ धर्म की रक्षा के लिए त्याग का संदेश देती हैं: श्रीराम का वनवास, भरत का त्याग, हनुमान जी की निष्ठा। स्वतंत्रता सेनानियों का जीवन उसी भाव का आधुनिक रूप है, जहाँ व्यक्ति अपने सुख से बड़ा देश को मानता है। इसलिए एक कथा व्यास जब स्वतंत्रता सेनानियों की गाथा कहता है, तो वह कथा परंपरा से बाहर नहीं जाता, बल्कि उसी परंपरा को आज के जीवन से जोड़ता है। श्रोता समझते हैं कि धर्म केवल पूजा नहीं, कर्तव्य भी है।", en: "The kathas of the Ramayana and the Bhagwat carry the message of sacrifice to protect dharma: Shri Ram's exile, Bharat's renunciation, Hanuman ji's devotion. The lives of the freedom fighters are a modern form of the same spirit, where a person holds the country above personal comfort. So when a katha vyas tells the gatha of the freedom fighters, he does not step outside the katha tradition; he connects that tradition to life today. Listeners understand that dharma is not only worship but also duty." }],
      },
      {
        h: { hi: "भारत गाथा क्यों ज़रूरी है", en: "Why Bharat Gatha matters" },
        p: [{ hi: "आज के बच्चे और युवा स्वतंत्रता सेनानियों के नाम पाठ्यपुस्तकों में पढ़ते हैं, पर उनके जीवन की भावना तक कम पहुँच पाते हैं। कथा की शैली में कही गई गाथा इतिहास को जीवित कर देती है: श्रोता आज़ाद के प्रण, भगत सिंह के विचार और बिस्मिल की कविता को अपने भीतर अनुभव करते हैं। बाल व्यास मानस जी महाराज मानते हैं कि भारत अपनी सांस्कृतिक और गौरवशाली परंपरा के लिए जाना जाता है, और इस गौरव की रक्षा करना हर भारतीय का कर्तव्य है। भारत गाथा उसी कर्तव्य की याद दिलाती है।", en: "Children and young people today read the names of freedom fighters in textbooks but rarely reach the spirit of their lives. A gatha told in the style of a katha brings history alive: listeners feel Azad's vow, Bhagat Singh's ideas and Bismil's poetry within themselves. Bal Vyas Manas Ji Maharaj believes India is known for its cultural and glorious heritage, and that protecting this pride is every Indian's duty. Bharat Gatha is a reminder of that duty." }],
      },
      {
        h: { hi: "भारत गाथा का आयोजन", en: "Hosting a Bharat Gatha" },
        list: [
          { hi: "अवसर: स्वतंत्रता दिवस, गणतंत्र दिवस, शहीद दिवस (23 मार्च), या किसी सेनानी की जयंती।", en: "Occasions: Independence Day, Republic Day, Shaheed Diwas (23 March), or a freedom fighter's birth anniversary." },
          { hi: "स्थान: विद्यालय, महाविद्यालय, सैन्य या पुलिस परिसर, मंदिर प्रांगण या गाँव का सार्वजनिक स्थल।", en: "Venues: schools, colleges, army or police campuses, temple grounds or a village's public space." },
          { hi: "श्रोता: विशेषकर बच्चे और युवा; पूर्व सैनिकों और उनके परिवारों को सम्मान से आमंत्रित करें।", en: "Audience: especially children and young people; invite ex-servicemen and their families with honour." },
          { hi: "व्यवस्था: तिरंगा, सेनानियों के चित्र, अच्छा साउंड, और देशभक्ति गीतों के लिए संगीत मंडली।", en: "Arrangements: the Tricolour, portraits of the freedom fighters, good sound and a music group for patriotic songs." },
        ],
        links: [{ label: { hi: "आयोजन हेतु संपर्क", en: "Ask about hosting" }, path: "/katha-aayojan" }],
      },
    ],
    faq: [
      { q: { hi: "भारत गाथा क्या है?", en: "What is Bharat Gatha?" }, a: { hi: "स्वतंत्रता सेनानियों के जीवन और बलिदान की कथा, जिसे बाल व्यास मानस जी महाराज ने कथा की शैली में 2019 से 2023 के बीच जगह-जगह प्रस्तुत किया।", en: "The story of the lives and sacrifice of India's freedom fighters, presented in the style of a katha by Bal Vyas Manas Ji Maharaj from place to place between 2019 and 2023." } },
      { q: { hi: "भारत गाथा में किन स्वतंत्रता सेनानियों की कथा है?", en: "Which freedom fighters does Bharat Gatha cover?" }, a: { hi: "चंद्रशेखर आज़ाद, भगत सिंह, सुखदेव, राजगुरु और रामप्रसाद बिस्मिल जैसे वीरों की।", en: "Heroes such as Chandrashekhar Azad, Bhagat Singh, Sukhdev, Rajguru and Ramprasad Bismil." } },
      { q: { hi: "क्या विद्यालय में भारत गाथा कराई जा सकती है?", en: "Can a school host a Bharat Gatha?" }, a: { hi: "हाँ। विद्यालय और महाविद्यालय इसके लिए सबसे उपयुक्त स्थान हैं। कार्यालय से संपर्क करके तिथि और व्यवस्था पर बात करें।", en: "Yes. Schools and colleges are the most fitting venues. Contact the office to discuss dates and arrangements." } },
      { q: { hi: "भारत गाथा के वीडियो कहाँ देखें?", en: "Where can I watch Bharat Gatha videos?" }, a: { hi: "बाल व्यास मानस जी महाराज के आधिकारिक YouTube चैनल @balvyasmanasji पर उनकी कथाएँ और प्रवचन आते हैं। किसी विशेष कार्यक्रम की रिकॉर्डिंग के लिए कार्यालय से पूछें।", en: "Bal Vyas Manas Ji Maharaj's kathas and talks are posted on his official YouTube channel, @balvyasmanasji. For the recording of a particular programme, ask the office, who can point you to the right video or tell you whether one exists." } },
    ],
    related: ["manas-ji-maharaj-kaun-hain", "bal-vyas-kaun-hote-hain", "kathavachak-kaise-bane"],
  },
];
