/*
 * Admin panel languages. The panel is written in Hindi; EN maps each Hindi phrase to English.
 * A phrase missing here simply stays Hindi. Shared by server pages and client forms.
 */
export const LANG_COOKIE = "mj_admin_lang";

export type T = ((hi: string) => string) & { en: boolean; locale: string; pick: (o: { hi: string; en?: string }) => string };

export function translator(en: boolean): T {
  const t = ((hi: string) => (en ? EN[hi] ?? undo(hi) ?? hi : hi)) as T;
  t.en = en;
  t.locale = en ? "en-IN" : "hi-IN";
  t.pick = (o) => (en ? o.en || o.hi : o.hi);
  return t;
}

const UNDO = "↩ वापस किया: ";
const undo = (hi: string) => (hi.startsWith(UNDO) ? `↩ Undone: ${EN[hi.slice(UNDO.length)] ?? hi.slice(UNDO.length)}` : undefined);

const EN: Record<string, string> = {
  // Home tiles and headings
  "जय श्री राधे 🙏": "Jai Shri Radhe 🙏",
  "नया कार्यक्रम जोड़ें": "Add a new event", "कथा की तिथि, स्थान और पोस्टर": "Katha dates, place and poster",
  "कार्यक्रम": "Events", "बदलें, छुपाएँ या दिखाएँ": "Edit, hide or show",
  "अभी लाइव हैं": "Live now", "वेबसाइट पर लाइव पट्टी चालू/बंद": "Turn the website's live strip on or off",
  "सूचना / बैनर": "Notices / banners", "घोषणा और विज्ञापन": "Announcements and promotions",
  "संदेश": "Messages", "महाराज जी का वीडियो या संदेश": "A video or message from Maharaj ji",
  "वीडियो": "Videos", "YouTube के कथा वीडियो": "Katha videos from YouTube",
  "फ़ोटो": "Photos", "कथा की फ़ोटो जोड़ें या छुपाएँ": "Add or hide katha photos",
  "बुकिंग अनुरोध": "Booking requests", "कथा आयोजन के अनुरोध": "Requests to host a katha",
  "बदलावों की सूची": "Change history", "किसने क्या बदला, और वापस करें": "Who changed what, and undo",
  "नए": "new", "लॉग आउट": "Log out", "वापस": "Back", "मुख्य पेज": "Home",
  "📅 कार्यक्रम": "📅 Events", "📢 सूचना / बैनर": "📢 Notices / banners", "🔴 अभी लाइव हैं": "🔴 Live now",
  "🎙️ संदेश": "🎙️ Messages", "▶️ वीडियो": "▶️ Videos", "🖼️ फ़ोटो": "🖼️ Photos", "🕘 बदलावों की सूची": "🕘 Change history",
  "📢 बैनर": "📢 Banner", "🔴 लाइव पट्टी": "🔴 Live strip",
  "➕ नया कार्यक्रम": "➕ New event", "➕ नया कार्यक्रम जोड़ें": "➕ Add a new event", "✏️ कार्यक्रम बदलें": "✏️ Edit event",
  "➕ नया बैनर": "➕ New banner", "✏️ बैनर बदलें": "✏️ Edit banner",
  "➕ नया संदेश": "➕ New message", "✏️ संदेश बदलें": "✏️ Edit message",
  "➕ वीडियो जोड़ें": "➕ Add a video", "➕ YouTube वीडियो जोड़ें": "➕ Add a YouTube video", "✏️ वीडियो बदलें": "✏️ Edit video",

  // Shared status and buttons
  "⏳ वेबसाइट अपडेट हो रही है (लगभग 5 मिनट)": "⏳ Website is updating (about 5 minutes)",
  "✓ वेबसाइट अप-टू-डेट है": "✓ Website is up to date",
  "⚠ पिछला अपडेट नहीं हो पाया, फिर से सहेजें": "⚠ The last update failed, please save again",
  "✓ हो गया!": "✓ Done!", "बदलाव लगभग 5 मिनट में वेबसाइट पर दिखेगा।": "The change will show on the website in about 5 minutes.",
  "सहेज लिया गया।": "Saved.", "सेटअप बाकी है": "Setup pending",
  "Sanity की चाबी नहीं है: अभी बदलाव सहेजे नहीं जा सकते।": "No Sanity key: changes can't be saved yet.",
  "GH_DEPLOY_TOKEN नहीं है: बदलाव सहेजे जाएँगे, पर वेबसाइट पर अगली तैनाती के बाद दिखेंगे।": "No GH_DEPLOY_TOKEN: changes are saved but show on the website only after the next deploy.",
  "✏️ बदलें": "✏️ Edit", "👁 दिखाएँ": "👁 Show", "🙈 छुपाएँ": "🙈 Hide", "छुपा हुआ": "Hidden", "होम पेज पर": "On home page",
  "सहेजा जा रहा है…": "Saving…", "✓ सहेजें": "✓ Save", "सहेजें": "Save", "✓ बदलाव सहेजें": "✓ Save changes",
  "कोई नहीं": "None", "ऐसा दिखेगा": "Preview", "वेबसाइट पर ऐसा दिखेगा": "How it will look on the website",
  "शीर्षक": "Title", "शीर्षक *": "Title *", "तिथि": "Date", "स्थान": "Place", "कथा": "Katha", "दिन": "days", "या": "or", "तक": "until",
  "किस कथा का? (वैकल्पिक)": "Which katha is it from? (optional)",
  "चुनने पर यह उस कार्यक्रम के पेज पर भी दिखेगा।": "If chosen, it also shows on that event's page.",
  "गैलरी या कैमरे से": "From gallery or camera", "फ़ोटो चुनें": "Choose a photo", "दूसरी फ़ोटो चुनें": "Choose another photo", "तैयार हो रहा है…": "Preparing…",
  "इंटरनेट रुक गया।": "The internet connection dropped.",

  // Login
  "कार्यालय": "Office", "कथा बुकिंग अनुरोध": "Katha booking requests", "आपका नाम": "Your name", "जैसे: रमेश जी": "e.g. Ramesh ji",
  "बदलावों की सूची में दिखेगा कि किसने क्या बदला।": "The change history shows who changed what.",
  "पासवर्ड": "Password", "जाँच हो रही है…": "Checking…", "लॉग इन करें": "Log in",
  "पासवर्ड सही नहीं है।": "Wrong password.", "बहुत बार गलत पासवर्ड। 15 मिनट बाद प्रयास करें।": "Too many wrong passwords. Try again in 15 minutes.",
  "डैशबोर्ड अभी चालू नहीं है: Cloudflare में ADMIN_PASSWORD secret जोड़ें।": "The dashboard isn't switched on yet: add the ADMIN_PASSWORD secret in Cloudflare.",
  "फिर से लॉग इन करें।": "Please log in again.",

  // Events
  "कार्यक्रम अभी लोड नहीं हो पाए।": "Couldn't load events right now.", "आने वाले कार्यक्रम (": "Upcoming events (",
  "अभी कोई आने वाला कार्यक्रम नहीं है।": "No upcoming events yet.", "पिछले कार्यक्रम (": "Past events (", "लाइव लिंक": "Live link",
  "1. कौन सी कथा है? *": "1. Which katha? *", "2. कब है?": "2. When?", "3. कहाँ है?": "3. Where?",
  "4. पोस्टर (वैकल्पिक)": "4. Poster (optional)", "5. और जानकारी (वैकल्पिक)": "5. More details (optional)",
  "पहला दिन *": "First day *", "अंतिम दिन *": "Last day *", "कथा किस समय शुरू होती है?": "What time does the katha start?",
  "लाइव पट्टी और उलटी गिनती इसी समय से चलती है।": "The live strip and countdown run from this time.",
  "राज्य": "State", "राज्य *": "State *", "राज्य चुनें": "Choose a state", "शहर या गाँव *": "City or village *", "जैसे: औरंगाबाद": "e.g. Aurangabad",
  "कथा स्थल *": "Venue *", "जैसे: गांधी मैदान, स्टेशन रोड": "e.g. Gandhi Maidan, Station Road", "पुराना पोस्टर हटाएँ": "Remove the old poster",
  "आयोजक / समिति": "Organiser / committee", "आयोजक का मोबाइल": "Organiser's mobile", "10 अंक": "10 digits",
  "YouTube लाइव लिंक": "YouTube live link", "YouTube लाइव लिंक *": "YouTube live link *",
  "कथा के दिनों में तय समय पर वेबसाइट पर लाल \"लाइव\" पट्टी अपने आप दिखेगी।": "On katha days a red \"Live\" strip shows on the website by itself at the set time.",
  "संक्षिप्त जानकारी": "Short description", "होम पेज पर बड़ा दिखाएँ": "Feature big on the home page",
  "अपने आप बनेगा": "Made automatically", "खाली छोड़ें तो अपने आप बनेगा:": "Leave empty and it's made automatically:", "कथा, शहर": "Katha, city",
  "English (वैकल्पिक: अंग्रेज़ी पेज के लिए)": "English (optional: for the English pages)", "✓ कार्यक्रम सहेजें": "✓ Save event",
  "सेटअप बाकी है: अभी सहेजा नहीं जा सकता।": "Setup pending: can't save yet.", "सेटअप बाकी है।": "Setup pending.",
  "कार्यक्रम पहचाना नहीं गया।": "Event not recognised.", "कौन सी कथा है, चुनें।": "Choose which katha.",
  "पहले दिन की तिथि चुनें।": "Choose the first day's date.", "अंतिम दिन, पहले दिन के बाद का होना चाहिए।": "The last day must be after the first day.",
  "कथा का समय सही नहीं है।": "The katha time isn't valid.", "राज्य चुनें।": "Choose a state.", "शहर या गाँव का नाम लिखें।": "Enter the city or village.",
  "कथा स्थल (पंडाल, मंदिर, मैदान) लिखें।": "Enter the venue (pandal, temple, ground).",
  "आयोजक का मोबाइल 10 अंकों का होना चाहिए।": "The organiser's mobile must have 10 digits.",
  "लाइव लिंक YouTube का होना चाहिए (https://youtube.com/…).": "The live link must be a YouTube link (https://youtube.com/…).",
  "सहेजा नहीं जा सका। इंटरनेट देखकर फिर से कोशिश करें।": "Couldn't save. Check the internet and try again.",
  "सहेजा नहीं जा सका। फिर से कोशिश करें।": "Couldn't save. Please try again.",
  "फ़ोटो JPG, PNG या WebP होनी चाहिए।": "The photo must be JPG, PNG or WebP.", "फ़ोटो 8 MB से छोटी होनी चाहिए।": "The photo must be under 8 MB.",

  // Live strip
  "आज के कार्यक्रम में लाइव लिंक है, इसलिए पट्टी अपने आप दिखेगी:": "Today's event has a live link, so the strip shows by itself:",
  "{time} बजे से 4 घंटे": "4 hours from {time}", "अलग समय पर लाइव हों तो नीचे से चालू करें।": "If you go live at another time, switch it on below.",
  "🔴 लाइव पट्टी चालू है": "🔴 The live strip is on", "मानस जी महाराज लाइव": "Manas Ji Maharaj live", "⏹ लाइव पट्टी बंद करें": "⏹ Turn the live strip off",
  "बदलाव वेबसाइट पर लगभग 5 मिनट में दिखता है, इसलिए लाइव शुरू होने से थोड़ा पहले चालू करें।": "Changes take about 5 minutes to show, so switch it on a little before going live.",
  "चैनल का लिंक जिसके अंत में /live हो, या उस दिन के लाइव वीडियो का लिंक।": "The channel link ending in /live, or the link to that day's live video.",
  "पट्टी पर क्या लिखें? (वैकल्पिक)": "What should the strip say? (optional)", "जैसे: श्रीराम कथा, औरंगाबाद (दिन 3)": "e.g. Shri Ram Katha, Aurangabad (day 3)",
  "कितनी देर लाइव रहेंगे?": "How long will you be live?", "घंटे": "hours", "इतने समय बाद पट्टी अपने आप हट जाएगी।": "After this the strip goes away by itself.",
  "चालू हो रहा है…": "Switching on…", "🔴 लाइव पट्टी चालू करें": "🔴 Turn the live strip on",
  "YouTube का लिंक डालें (https://youtube.com/…).": "Enter a YouTube link (https://youtube.com/…).", "कितनी देर लाइव रहेंगे, चुनें।": "Choose how long you'll be live.",
  "संपर्क विवरण (settings) नहीं मिला।": "Contact details (settings) not found.",

  // Banners
  "होम पेज पर बड़ा बैनर": "Big banner on the home page", "कार्यक्रम पेज पर बड़ा बैनर": "Big banner on the events page", "हर पेज के ऊपर पतली पट्टी": "Thin strip on top of every page",
  "बैनर अभी लोड नहीं हो पाए।": "Couldn't load banners right now.", "अभी कोई बैनर नहीं है।": "No banners yet.",
  "चालू": "On", "बंद": "Off", "समय खत्म": "Ended", "अभी": "now", "आगे": "onwards", "⏸ बंद करें": "⏸ Turn off", "▶ चालू करें": "▶ Turn on",
  "जैसे: श्रीराम कथा, औरंगाबाद में 10 जनवरी से": "e.g. Shri Ram Katha in Aurangabad from 10 January",
  "एक पंक्ति और (वैकल्पिक)": "One more line (optional)", "जैसे: आप सभी सादर आमंत्रित हैं": "e.g. All are warmly invited",
  "कहाँ दिखाएँ? *": "Where to show it? *", "बड़े बैनर में फ़ोटो चाहिए; पतली पट्टी में सिर्फ़ शीर्षक दिखता है।": "A big banner needs a photo; the thin strip shows only the title.",
  "फ़ोटो या पोस्टर": "Photo or poster", "पुरानी फ़ोटो हटाएँ": "Remove the old photo", "किस कार्यक्रम के बारे में? (वैकल्पिक)": "About which event? (optional)",
  "चुनने पर बैनर में तिथि, स्थान और कॉल बटन अपने आप आ जाते हैं।": "If chosen, the banner gets the dates, place and a call button by itself.",
  "कब से दिखाएँ": "Show from", "खाली = अभी से": "Empty = from now", "कब तक दिखाएँ": "Show until", "खाली = जब तक बंद न करें": "Empty = until you turn it off",
  "और विकल्प": "More options", "लिंक (कार्यक्रम न चुना हो तब)": "Link (when no event is chosen)", "https://… या tel:+91…": "https://… or tel:+91…",
  "बैनर चालू रखें": "Keep the banner on", "✓ बैनर सहेजें": "✓ Save banner",
  "बैनर पहचाना नहीं गया।": "Banner not recognised.", "बैनर पर क्या लिखना है, शीर्षक लिखें।": "Enter the banner's title.",
  "कहाँ दिखाना है, कम से कम एक जगह चुनें।": "Choose at least one place to show it.", "तिथियाँ सही नहीं हैं।": "The dates aren't valid.",
  "लिंक https:// से शुरू होना चाहिए (या tel:+91…).": "The link must start with https:// (or tel:+91…).",

  // Messages
  "संदेश अभी लोड नहीं हो पाए।": "Couldn't load messages right now.", "अभी कोई संदेश नहीं है।": "No messages yet.",
  "🎥 वीडियो": "🎥 Video", "📝 शब्द": "📝 Text", "जैसे: नववर्ष पर महाराज जी का संदेश": "e.g. Maharaj ji's New Year message",
  "पहले वाला वीडियो लगा है": "The earlier video is attached", "वीडियो चुनें": "Choose a video", "दूसरा वीडियो चुनें": "Choose another video",
  "अपलोड हो रहा है…": "Uploading…", "अपलोड हो गया": "uploaded", "फ़ोन से, 50 MB तक (लगभग 2 मिनट)": "From your phone, up to 50 MB (about 2 minutes)",
  "वीडियो 50 MB से बड़ा है। लंबे वीडियो YouTube पर डालकर लिंक लगाएँ।": "The video is over 50 MB. Put long videos on YouTube and add the link.",
  "वीडियो अपलोड नहीं हो पाया।": "The video didn't upload.", "इंटरनेट रुक गया। फिर से वीडियो चुनें।": "The internet connection dropped. Choose the video again.",
  "या YouTube लिंक": "Or a YouTube link", "वीडियो अपलोड न किया हो, तब यह दिखेगा।": "Shown when no video is uploaded.",
  "संदेश के शब्द (वैकल्पिक)": "Message text (optional)", "वीडियो न हो तो सिर्फ़ यही संदेश दिखेगा।": "Without a video, only this text is shown.",
  "कवर फ़ोटो (वैकल्पिक)": "Cover photo (optional)", "पुरानी कवर फ़ोटो हटाएँ": "Remove the old cover photo",
  "होम पेज पर दिखाएँ": "Show on the home page", "होम पेज पर कब तक": "On the home page until", "खाली = जब तक नया संदेश न आए": "Empty = until a newer message comes",
  "✓ संदेश सहेजें": "✓ Save message", "संदेश पहचाना नहीं गया।": "Message not recognised.", "संदेश का शीर्षक लिखें।": "Enter the message title.",
  "YouTube लिंक सही नहीं है।": "The YouTube link isn't valid.", "तिथि सही नहीं है।": "The date isn't valid.",
  "वीडियो, YouTube लिंक या संदेश के शब्द, कम से कम एक डालें।": "Add a video, a YouTube link or some text.",
  "वीडियो MP4, MOV या WebM होना चाहिए।": "The video must be MP4, MOV or WebM.",
  "वीडियो 50 MB से छोटा हो। लंबे वीडियो के लिए YouTube लिंक डालें।": "The video must be under 50 MB. For long videos add a YouTube link.",
  "वीडियो नहीं मिला।": "No video received.", "वीडियो अपलोड नहीं हो पाया। फिर से कोशिश करें।": "The video didn't upload. Please try again.",

  // Videos
  "वीडियो अभी लोड नहीं हो पाए।": "Couldn't load videos right now.", "अभी कोई वीडियो नहीं जुड़ा है।": "No videos added yet.",
  "YouTube लिंक *": "YouTube link *", "YouTube ऐप में वीडियो खोलें → Share → Copy link, फिर यहाँ लगाएँ।": "Open the video in the YouTube app → Share → Copy link, then paste it here.",
  "वीडियो का नाम": "Video title", "खाली छोड़ें तो YouTube वाला नाम अपने आप आ जाएगा।": "Leave empty to use the title from YouTube.",
  "किस तरह का वीडियो?": "What kind of video?", "कौन सी कथा? (वैकल्पिक)": "Which katha? (optional)", "✓ वीडियो सहेजें": "✓ Save video",
  "प्रवचन": "Pravachan", "भजन": "Bhajan", "छोटी क्लिप": "Short clip",
  "वीडियो पहचाना नहीं गया।": "Video not recognised.", "YouTube का लिंक डालें (YouTube ऐप में Share → Copy link)।": "Enter a YouTube link (in the YouTube app: Share → Copy link).",
  "वीडियो का नाम लिखें।": "Enter the video title.", "यह वीडियो पहले से जुड़ा है।": "This video is already added.",

  // Photos
  "फ़ोटो अभी लोड नहीं हो पाईं।": "Couldn't load photos right now.", "अभी कोई फ़ोटो नहीं है।": "No photos yet.", "सब फ़ोटो (": "All photos (",
  "फ़ोटो के बारे में": "About the photo", "फ़ोटो चुनें (एक साथ कई)": "Choose photos (several at once)", "{n} फ़ोटो चुनी गईं": "{n} photos chosen",
  "फ़ोटो के बारे में एक पंक्ति": "One line about the photos", "जैसे: श्रीराम कथा, गया, दूसरा दिन": "e.g. Shri Ram Katha, Gaya, day 2",
  "सब चुनी गई फ़ोटो पर लगेगी। खाली = \"महाराज जी की कथा से\"": "Applies to all chosen photos. Empty = \"From Maharaj ji's katha\"",
  "किस तरह की फ़ोटो?": "What kind of photos?", "दर्शन": "Darshan", "महाराज जी": "Maharaj ji",
  "अपलोड हो रही है:": "Uploading:", "कृपया रुकें…": "Please wait…", "✓ {n} फ़ोटो जोड़ें": "✓ Add {n} photos", "⚠ ये फ़ोटो नहीं जुड़ पाईं:": "⚠ These photos weren't added:",
  "फ़ोटो नहीं मिली।": "No photo received.", "महाराज जी की कथा से": "From Maharaj ji's katha",

  // History
  "गलती से कुछ बदल गया हो तो \"↩ वापस करें\" दबाएँ: वह चीज़ पहले जैसी हो जाएगी। नई जोड़ी गई चीज़ वापस करने पर वेबसाइट से छुप जाती है, मिटती नहीं।":
    "If something was changed by mistake, press \"↩ Undo\": it goes back to how it was. Undoing something newly added hides it from the website; nothing is deleted.",
  "सूची अभी लोड नहीं हो पाई।": "Couldn't load the list right now.", "अभी कोई बदलाव नहीं हुआ है।": "No changes yet.", "↩ वापस करें": "↩ Undo",
  "नया कार्यक्रम": "New event", "कार्यक्रम बदला": "Event edited", "कार्यक्रम छुपाया": "Event hidden", "कार्यक्रम दिखाया": "Event shown",
  "नया बैनर": "New banner", "बैनर बदला": "Banner edited", "बैनर चालू": "Banner on", "बैनर बंद": "Banner off", "लाइव चालू": "Live on", "लाइव बंद": "Live off",
  "नया संदेश": "New message", "संदेश बदला": "Message edited", "संदेश छुपाया": "Message hidden", "संदेश दिखाया": "Message shown",
  "नया वीडियो": "New video", "वीडियो बदला": "Video edited", "वीडियो छुपाया": "Video hidden", "वीडियो दिखाया": "Video shown",
  "नई फ़ोटो": "New photo", "फ़ोटो बदली": "Photo edited", "फ़ोटो छुपाई": "Photo hidden", "फ़ोटो दिखाई": "Photo shown",

  // Enquiries
  "नया": "New", "संपर्क हुआ": "Contacted", "तय": "Confirmed", "अस्वीकृत": "Declined", "आज फ़ॉलो-अप": "Follow up today", "सभी": "All",
  "डेटाबेस से जुड़ नहीं पाए।": "Couldn't connect to the database.", "कुछ देर बाद पेज रीलोड करें।": "Reload the page in a little while.",
  "स्थिति": "Status", "नाम, मोबाइल, शहर, संदर्भ…": "Name, mobile, city, reference…", "खोजें": "Search", "सभी कथाएँ": "All kathas", "सभी राज्य": "All states",
  "इस सूची में अभी कोई अनुरोध नहीं है।": "No requests in this list yet.", "• फ़ॉलो-अप": "• Follow up", "श्रोता": "Audience", "ठहराव": "Stay", "यात्रा": "Travel",
  "भाषा": "Language", "हिन्दी": "Hindi", "कार्यालय नोट": "Office note", "फ़ॉलो-अप तिथि": "Follow-up date",
};
