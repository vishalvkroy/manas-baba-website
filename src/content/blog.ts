/**
 * English articles for Hindu families and temple committees outside India (global SEO plan, Dec 2026).
 * Each answers a search seen in Google/YouTube autocomplete abroad. Same review gate as the guides:
 * `approved: false` keeps a post out of search (noindex, not in the sitemap) until Maharaj ji's office
 * has read it. Posts that explain scripture start unapproved; practical ones make no scriptural claims.
 * No prices, visa rules or numbers that are not sourced: visa questions link to official pages.
 */
export type PostBlock = {
  h: string; p?: string[]; list?: string[]; table?: { head: string[]; rows: string[][]; note?: string };
  /** Show the IST offset table (timeZones) here. */
  tz?: boolean;
};
export type Post = {
  slug: string;
  title: string;
  description: string;
  summary: string;
  updated: string;
  kind: "practical" | "religious";
  approved: boolean;
  blocks: PostBlock[];
  faq: { q: string; a: string }[];
  related: string[];
};

/** Official government visa pages, linked rather than paraphrased (checked Dec 2026). */
export const visaLinks: { country: string; label: string; url: string }[] = [
  { country: "United Kingdom", label: "GOV.UK: check if you need a UK visa", url: "https://www.gov.uk/check-uk-visa" },
  { country: "United States", label: "U.S. Department of State: visitor visas", url: "https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html" },
  { country: "Canada", label: "Government of Canada: visit Canada", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada.html" },
  { country: "Australia", label: "Australian Home Affairs: visa finder", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-finder" },
  { country: "Netherlands", label: "Netherlands Worldwide: visa for the Netherlands", url: "https://www.netherlandsworldwide.nl/visa-the-netherlands" },
  { country: "New Zealand", label: "Immigration New Zealand: visas", url: "https://www.immigration.govt.nz/new-zealand-visas" },
  { country: "Mauritius", label: "Passport and Immigration Office, Mauritius", url: "https://passport.govmu.org" },
  { country: "United Arab Emirates", label: "UAE Government: visa and Emirates ID", url: "https://u.ae/en/information-and-services/visa-and-emirates-id" },
];

/** How far each place is from Indian Standard Time (UTC+5:30). Standard / summer time. */
export const timeZones: [string, string, string][] = [
  ["London, Leicester, Birmingham", "5 h 30 min behind (GMT)", "4 h 30 min behind (BST, late Mar–late Oct)"],
  ["Amsterdam, Den Haag", "4 h 30 min behind (CET)", "3 h 30 min behind (CEST, late Mar–late Oct)"],
  ["New York, New Jersey, Toronto", "10 h 30 min behind (EST)", "9 h 30 min behind (EDT, Mar–Nov)"],
  ["Houston, Edmonton*", "11 h 30 min behind (CST) / 12 h 30 min (MST)", "10 h 30 min / 11 h 30 min behind in summer"],
  ["Paramaribo (Suriname)", "8 h 30 min behind", "no summer time"],
  ["Port Louis (Mauritius)", "1 h 30 min behind", "no summer time"],
  ["Dubai", "1 h 30 min behind", "no summer time"],
  ["Sydney, Melbourne", "4 h 30 min ahead (AEST)", "5 h 30 min ahead (AEDT, Oct–Apr)"],
  ["Auckland", "6 h 30 min ahead (NZST)", "7 h 30 min ahead (NZDT, Sep–Apr)"],
];

export const posts: Post[] = [
  {
    slug: "host-bhagwat-katha-abroad",
    kind: "practical",
    approved: true,
    updated: "2026-12-12",
    title: "How to host a Bhagwat Katha abroad: a step-by-step guide for temple committees",
    description: "Planning a Bhagwat Katha or Ram Katha in the UK, USA, Canada, Australia or Europe? Committee, venue, invitation letter, visa, travel, stage, sound and live stream, step by step.",
    summary: "Hosting a katha outside India takes the same devotion as at home and a few extra months of planning: an invitation letter, visas, flights and a venue that suits a week of evening sessions. Here is the whole path, in order.",
    blocks: [
      {
        h: "1. Form a small committee and agree the purpose",
        p: [
          "Most kathas abroad are hosted by a mandir, a Hindu association or a group of families. Before contacting any katha vachak, agree three things in writing: why you are holding the katha (a mandir anniversary, a family sankalp, a festival, a community seva), who signs on behalf of the hosts, and who handles money.",
          "Keep the core group small: a coordinator, a treasurer, someone for the venue and stage, someone for food and volunteers, and someone for publicity and the live stream. One person should be the single contact for the katha vachak's office.",
        ],
      },
      {
        h: "2. Choose the katha and the length",
        p: [
          "A Shrimad Bhagwat Katha is traditionally a Bhagwat Saptah: seven days. Ram Katha is often seven or nine days. Shiv Mahapuran Katha and Gita pravachan can be shorter. Abroad, where people work during the day, sessions usually run in the evening on weekdays and longer on weekends.",
          "If seven full days are not practical, ask the office what a shorter programme would look like rather than squeezing a seven-day katha into a weekend.",
        ],
      },
      {
        h: "3. Pick dates early, with two options",
        p: [
          "International travel needs a long runway. Visa appointments, flights and leave from work all take time, so start the conversation several months before your preferred dates and always offer a second option.",
          "Check your local calendar too: school holidays and long weekends bring families, while big festivals at your own mandir may clash with volunteers' time.",
        ],
      },
      {
        h: "4. Book a venue that suits a week of evenings",
        list: [
          "Seating for your expected audience, on chairs and on the floor, with space for a vyaspeeth (raised stage) and the musicians.",
          "A kitchen or caterer for prasad and bhandara, and the hall's rules on cooking, lamps, incense and noise.",
          "Parking and public transport for older devotees, and step-free access.",
          "Fire safety rules for diyas and havan: many halls abroad forbid open flames, so ask before planning an aarti or havan.",
          "Permission to film and stream, and a strong internet connection or a mobile hotspot.",
        ],
      },
      {
        h: "5. Send an enquiry to the office",
        p: [
          "Use the enquiry form with your country selected, or WhatsApp. Give the katha, both date options, the city and venue, the expected audience, and who you are. The office replies with availability and talks you through travel, stay and the size of the team.",
        ],
      },
      {
        h: "6. Invitation letter and visa",
        p: [
          "Visitors who travel to give a religious discourse usually need an invitation letter from the host on letterhead: the purpose of the visit, the dates and venue, who the speaker and team are, and who pays for travel and stay. Your local mandir or charity is normally the right host.",
          "Visa rules differ by country and change often, so we never summarise them here. Read the official government page for your country before you fix dates, and follow it exactly, including what visitors may and may not be paid for.",
        ],
      },
      {
        h: "7. Travel, stay and food",
        list: [
          "Return flights for the speaker and team, booked once visas are granted.",
          "A quiet place to stay close to the venue, with a kitchen for sattvik food if the team cooks for itself.",
          "Local transport every day, and someone to meet the team at the airport.",
          "Time to recover from jet lag before the first session, especially across five or more hours.",
        ],
      },
      {
        h: "8. Stage, sound and live stream",
        p: [
          "Ask the office for the stage and sound needs early: the vyaspeeth, seating for musicians, microphones and monitors. A clean sound feed into the live stream makes the recording worth keeping.",
          "Many families abroad follow every day online, and relatives in India join too. Stream on one channel, give the daily start time in local time and in Indian time, and pin the link in your community WhatsApp groups.",
        ],
      },
      {
        h: "9. Money, donations and records",
        p: [
          "Keep every donation, sponsorship and expense in the host organisation's account, with receipts. If your mandir is a registered charity, follow its rules for donations and for gifts to visiting speakers. Clear records protect the hosts, the donors and the katha vachak.",
        ],
      },
      {
        h: "10. Bring the community, and the next generation",
        p: [
          "Publicise through mandir notices, community WhatsApp groups and local Hindu associations. Children and young people born abroad connect best when part of each session is explained in English and when they have a role: welcome desk, aarti, volunteering at the bhandara.",
        ],
      },
    ],
    faq: [
      { q: "How far ahead should we plan a katha abroad?", a: "Several months. Visas, flights and leave all take time, so contact the office early and offer two date options." },
      { q: "Who should send the invitation letter?", a: "The hosting mandir, charity or association, on its letterhead, signed by an office bearer, with the dates, venue, purpose and who pays for travel and stay." },
      { q: "Can the katha be streamed live?", a: "Yes. Plan a good sound feed and a stable connection, and give the start time in both local and Indian time." },
      { q: "Does Maharaj ji give katha outside India?", a: "He has given katha and pravachan in the Netherlands, Indonesia, Mauritius, Suriname, Vietnam and London. Send an enquiry with your dates and the office will reply." },
    ],
    related: ["bhagwat-katha-cost-abroad", "watch-bhagwat-katha-live-abroad", "bhagwat-saptah-invitation-wording"],
  },
  {
    slug: "bhagwat-katha-cost-abroad",
    kind: "practical",
    approved: true,
    updated: "2026-12-12",
    title: "What does hosting a katha cost? Every item organisers budget for",
    description: "Bhagwat Katha cost abroad and in India: the items every organiser budgets for, from venue, travel and stay to sound, stream, prasad and dakshina. A checklist, without guesswork prices.",
    summary: "Ask any committee what a katha costs and the honest answer is: it depends on the place, the length and the size of the gathering. What does not change is the list of items. Budget for each one and there are no surprises.",
    blocks: [
      {
        h: "Why we do not publish prices",
        p: [
          "Costs differ from London to Leicester to Mauritius, and from a hall of 200 to a marquee of 2,000. Any single figure would mislead you. Use the list below to get local quotes, add them up, and add a margin for the unexpected.",
          "Dakshina and the speaker's travel are discussed directly with the office once your dates and place are clear.",
        ],
      },
      {
        h: "The full budget checklist",
        table: {
          head: ["Item", "What it covers", "Who to ask for a quote"],
          rows: [
            ["Venue", "Hall or marquee for all days, set-up and clean-up time, insurance the venue requires", "Mandir, community centre, school hall"],
            ["Stage and decoration", "Vyaspeeth, backdrop, flowers, seating for musicians", "Local decorators, volunteers"],
            ["Sound and lighting", "Microphones, speakers, monitors for musicians, a sound operator", "Sound hire company"],
            ["Live stream and recording", "Cameras, internet, an operator, a clean audio feed", "Your media volunteers or a local crew"],
            ["Travel", "Return flights for the speaker and team, airport transfers, daily local transport", "Discuss with the office; travel agent"],
            ["Visas", "Application fees and any appointment or courier costs", "Official government page for your country"],
            ["Stay and food", "Accommodation near the venue, sattvik meals", "Host families, nearby hotels"],
            ["Prasad and bhandara", "Daily prasad, a bhandara on the final day", "Caterers, mandir kitchen"],
            ["Puja items", "Kalash, pothi (scripture), puja samagri, aarti", "Mandir priest"],
            ["Publicity", "Posters, social media, printed invitations", "Volunteers, local printer"],
            ["Dakshina", "Offering to the katha vachak and the musicians", "Discuss with the office"],
          ],
          note: "Add a margin for things that always come up late: extra chairs, a longer hall booking, last-minute transport.",
        },
      },
      {
        h: "Ways communities share the cost",
        list: [
          "Daily yajman (sponsor) for each day of the katha, announced from the stage.",
          "Separate sponsors for prasad, flowers, the bhandara or the live stream.",
          "A donation box and online donations to the host charity's own account, with receipts.",
          "Several mandirs in one region sharing one visit across different weekends, which spreads the travel cost.",
        ],
      },
    ],
    faq: [
      { q: "What does a Bhagwat Katha cost?", a: "It depends on the city, the length and the size of the gathering. Use the checklist to get local quotes; dakshina and travel are discussed with the office once dates and place are clear." },
      { q: "Can several mandirs share one visit?", a: "Yes. Mention it in your enquiry; nearby communities on different dates can share the travel." },
      { q: "Should donations go to a personal account?", a: "No. Keep all donations and expenses in the host organisation's account, with receipts." },
    ],
    related: ["host-bhagwat-katha-abroad", "bhagwat-saptah-seven-days", "katha-for-children-abroad"],
  },
  {
    slug: "watch-bhagwat-katha-live-abroad",
    kind: "practical",
    approved: true,
    updated: "2026-12-12",
    title: "Watch Bhagwat Katha live from the UK, USA, Europe or Australia: times in your zone",
    description: "How to watch Bal Vyas Manas Ji Maharaj's katha live from abroad, with Indian time converted for London, Amsterdam, New York, Toronto, Mauritius, Dubai and Sydney.",
    summary: "Every katha is streamed live on Maharaj ji's official YouTube channel, and the recordings stay there day by day. The only hard part from abroad is the time difference. This page sorts that out.",
    blocks: [
      {
        h: "Where to watch",
        p: [
          "Kathas are streamed live on the official YouTube channel, @balvyasmanasji, and the full recordings stay on the channel, one video per day. Subscribe and turn on notifications to be told when a stream starts.",
          "The katha times for each event are on its page on this website, in Indian Standard Time.",
        ],
      },
      {
        h: "Indian time in your city",
        p: ["Indian Standard Time (IST) is UTC+5:30 all year; India has no summer time. Your offset changes when your country switches its clocks."],
        tz: true,
      },
      {
        h: "Worked examples",
        list: [
          "A session at 2:00 pm IST is 8:30 am in London in winter, 9:30 am in summer.",
          "A session at 7:00 pm IST is 1:30 pm in London in winter and 2:30 pm in Amsterdam in winter.",
          "A session at 2:00 pm IST is 3:30 am in New York in winter: watch the recording later in the day.",
          "A session at 2:00 pm IST is 7:30 pm in Sydney during Australian summer time.",
        ],
      },
      {
        h: "Following a full Bhagwat Saptah from abroad",
        p: [
          "If the live time falls in the middle of your night, follow the recordings in order, one day's katha each evening, so the story unfolds as it does for the listeners in the pandal. Many families watch together on the television and keep the aarti at the end.",
        ],
      },
    ],
    faq: [
      { q: "Is the katha live on YouTube?", a: "Yes, on the official channel @balvyasmanasji, with full recordings kept afterwards." },
      { q: "What is IST in London time?", a: "London is 5 hours 30 minutes behind IST in winter (GMT) and 4 hours 30 minutes behind in summer (BST)." },
      { q: "What is IST in New York time?", a: "New York is 10 hours 30 minutes behind IST in winter (EST) and 9 hours 30 minutes behind in summer (EDT)." },
    ],
    related: ["host-bhagwat-katha-abroad", "bhagwat-saptah-seven-days", "what-is-a-kathavachak"],
  },
  {
    slug: "bhagwat-saptah-invitation-wording",
    kind: "practical",
    approved: true,
    updated: "2026-12-12",
    title: "Bhagwat Saptah invitation wording in English and Hindi, with templates",
    description: "Ready-to-use Shrimad Bhagwat Katha (Bhagwat Saptah) invitation wording in English and Hindi for families and mandirs: card text, WhatsApp message and a short poster line.",
    summary: "A katha invitation should say three things clearly: what, when and where, with the warmth of an invitation to a sacred occasion. Copy these templates, fill in the details and print or share.",
    blocks: [
      {
        h: "What every invitation needs",
        list: [
          "The katha: Shrimad Bhagwat Katha (Bhagwat Saptah), Shri Ram Katha or Shiv Mahapuran Katha.",
          "The speaker's name as the office confirms it.",
          "Dates and daily times, with the time zone if guests are joining online from India.",
          "Venue with full address and postcode, and parking notes.",
          "Special days: kalash yatra, Krishna janmotsav, the final day's purnahuti and bhandara.",
          "Host names and a contact number; the live stream link for those who cannot come.",
        ],
      },
      {
        h: "English card wording",
        p: [
          "With the blessings of Shri Radha Krishna, [host family / mandir] cordially invites you and your family to Shrimad Bhagwat Katha (Bhagwat Saptah) by Bal Vyas Manas Ji Maharaj, from [start date] to [end date], daily [time] at [venue, address]. Kalash yatra: [date and time]. Purnahuti and bhandara: [date]. Your presence will make this sacred occasion complete. With regards, [names, phone].",
        ],
      },
      {
        h: "Hindi card wording",
        p: [
          "श्री राधा कृष्ण की असीम कृपा से [परिवार/मंदिर का नाम] द्वारा श्रीमद्भागवत कथा (भागवत सप्ताह) का आयोजन किया जा रहा है। कथा व्यास: बाल व्यास मानस जी महाराज। दिनांक [आरंभ] से [समापन] तक, प्रतिदिन [समय], स्थान: [पता]। कलश यात्रा: [दिनांक, समय]। पूर्णाहुति एवं भंडारा: [दिनांक]। आप सपरिवार पधारकर कथा श्रवण का पुण्य लाभ लें। निवेदक: [नाम, फ़ोन]।",
        ],
      },
      {
        h: "WhatsApp message",
        p: [
          "🙏 Jai Shri Krishna! You are warmly invited to Shrimad Bhagwat Katha by Bal Vyas Manas Ji Maharaj, [dates], daily [time], at [venue]. Kalash yatra on [date]. Can't come? Watch live: [link]. [Host name, phone]",
        ],
      },
      {
        h: "Short poster line",
        p: ["Shrimad Bhagwat Katha · Bal Vyas Manas Ji Maharaj · [dates] · [venue] · All welcome · Live on YouTube @balvyasmanasji"],
      },
    ],
    faq: [
      { q: "What is a Bhagwat Saptah invitation called in Gujarati?", a: "Families often call it a kankotri. The same details apply: katha, speaker, dates, times, venue and hosts." },
      { q: "Should the invitation give Indian time?", a: "Give local time first; add Indian time if relatives in India will join the live stream." },
    ],
    related: ["host-bhagwat-katha-abroad", "bhagwat-saptah-seven-days", "watch-bhagwat-katha-live-abroad"],
  },
  {
    slug: "what-is-a-kathavachak",
    kind: "practical",
    approved: true,
    updated: "2026-12-12",
    title: "What is a kathavachak? A guide for the next generation abroad",
    description: "Kathavachak meaning in English: who a katha vachak (katha vyas) is, how they train, what a katha is like, and how young Hindus abroad can connect with it.",
    summary: "A kathavachak is a storyteller of the scriptures: someone who recites and explains texts like the Shrimad Bhagwat or the Ramcharitmanas to a gathering, over days, with music, story and teaching. Here is what that means, for anyone growing up outside India.",
    blocks: [
      {
        h: "The word",
        p: [
          "Katha means a sacred story or narration; vachak means one who speaks or recites. A kathavachak (also katha vachak) is a reciter and explainer of sacred stories. The person seated on the vyaspeeth, the raised seat of the speaker, is also called the katha vyas, after Maharishi Ved Vyas, to whom the Puranas are traditionally attributed.",
          "In English you will see \"spiritual storyteller\", \"discourse speaker\" or \"preacher\"; none is exact. A katha is not a lecture: it mixes recitation, explanation, story, music and devotion.",
        ],
      },
      {
        h: "How a kathavachak trains",
        p: [
          "Traditionally through years in a gurukul: Sanskrit grammar, memorising texts, studying the Puranas, the Ramayana and the Gita under a guru, and learning how to speak to a gathering. Bal Vyas Manas Ji Maharaj, for example, studied in gurukuls in Delhi, Haridwar and Varanasi, learned the whole Bhagavad Gita by heart, and later studied at JNU as well.",
        ],
      },
      {
        h: "What happens at a katha",
        list: [
          "It opens with prayers and the scripture placed with reverence on the vyaspeeth.",
          "The speaker recites verses and explains them in everyday language, with stories and examples from life.",
          "Bhajans and kirtan are woven through, often with live musicians.",
          "Special moments are celebrated: Krishna's birth in a Bhagwat Katha, Ram's wedding in a Ram Katha.",
          "Each day ends with aarti and prasad.",
        ],
      },
      {
        h: "Connecting if you grew up abroad",
        list: [
          "Start with one day of a recorded katha on YouTube rather than all seven.",
          "Ask parents or grandparents to explain one story you heard; most of these stories run in families.",
          "Volunteer at a katha in your city: the welcome desk, the stream, the bhandara.",
          "Read a short English summary of the story before each session so the Hindi is easier to follow.",
        ],
      },
    ],
    faq: [
      { q: "What is kathavachak in English?", a: "A reciter and explainer of sacred stories, such as the Shrimad Bhagwat or the Ramcharitmanas. Also called a katha vyas." },
      { q: "What is the difference between a kathavachak and a pandit?", a: "A pandit commonly performs rituals and pujas; a kathavachak recites and explains scripture to a gathering over days. Some people do both." },
    ],
    related: ["watch-bhagwat-katha-live-abroad", "katha-for-children-abroad", "bharat-gatha"],
  },
  {
    slug: "katha-for-children-abroad",
    kind: "practical",
    approved: true,
    updated: "2026-12-12",
    title: "Keeping children connected: making a katha work for young Hindus abroad",
    description: "Practical ideas for mandirs and families abroad to help children and teenagers enjoy a Bhagwat Katha or Ram Katha: English summaries, roles, timing and follow-up.",
    summary: "Children born outside India often find a week of Hindi discourse hard to follow. A few simple changes by the organisers make the katha theirs too.",
    blocks: [
      {
        h: "Before the katha",
        list: [
          "Share a one-page English summary of each day's story with parents a week ahead.",
          "Hold a short storytelling session for children on the weekend before.",
          "Invite young people to design the poster or run the social media.",
        ],
      },
      {
        h: "During the katha",
        list: [
          "Give children real roles: welcome desk, shoe area, aarti thali, serving prasad.",
          "Seat families with young children near an exit so they can step out without disturbing others.",
          "Put up a printed outline of the day's story at the entrance.",
          "Celebrate the festive moments, such as Krishna janmotsav, with the children at the front.",
        ],
      },
      {
        h: "After the katha",
        list: [
          "Ask each child to tell one story they remember at home that evening.",
          "Keep the recordings and replay one story at the next family gathering.",
          "Start a monthly youth satsang at the mandir that carries the stories forward.",
        ],
      },
    ],
    faq: [
      { q: "Is a katha suitable for children?", a: "Yes. The stories of Krishna, Ram, Dhruv and Prahlad are much loved by children; a short English summary helps them follow." },
    ],
    related: ["what-is-a-kathavachak", "host-bhagwat-katha-abroad", "bhagwat-saptah-seven-days"],
  },
  {
    slug: "bharat-gatha",
    kind: "practical",
    approved: true,
    updated: "2026-12-12",
    title: "Bharat Gatha: a katha for India's freedom fighters",
    description: "Bharat Gatha by Bal Vyas Manas Ji Maharaj (2019–2023): the stories of Chandrashekhar Azad, Bhagat Singh, Sukhdev, Rajguru and Ramprasad Bismil, told like a katha, from India's borders to Lal Chowk.",
    summary: "Just as there is a Bhagwat Katha and a Ram Katha, Maharaj ji created a gatha for the heroes of India's freedom struggle, and for four years carried it across the country.",
    blocks: [
      {
        h: "Why a gatha",
        p: [
          "Maharaj ji has said that his aim is for love of culture, civilisation and country to live on in every Indian heart. Between 2019 and 2023 he gave that aim a form of its own: Bharat Gatha, the stories of India's freedom fighters told the way a katha is told.",
        ],
      },
      {
        h: "Whose stories",
        p: [
          "The gatha tells of Chandrashekhar Azad, Bhagat Singh, Sukhdev, Rajguru and Ramprasad Bismil, and others who gave their lives for India's freedom.",
        ],
      },
      {
        h: "Where it was told",
        p: [
          "He took Bharat Gatha from place to place, and to soldiers at India's borders. At Lal Chowk in Srinagar, before a crowd of about a thousand, he raised the Tricolour, gave a pravachan and sang patriotic songs including \"Vande Mataram\".",
        ],
      },
      {
        h: "Bharat Gatha abroad",
        p: [
          "For Indian communities abroad, Bharat Gatha is a way to share the freedom struggle with children who learned history elsewhere. Mandirs and associations that would like to host it can send an enquiry, as for any katha.",
        ],
      },
    ],
    faq: [
      { q: "What is Bharat Gatha?", a: "A katha-style telling of the lives of India's freedom fighters, created and presented by Bal Vyas Manas Ji Maharaj between 2019 and 2023." },
    ],
    related: ["what-is-a-kathavachak", "host-bhagwat-katha-abroad", "katha-for-children-abroad"],
  },
  {
    slug: "bhagwat-saptah-seven-days",
    kind: "religious",
    approved: false,
    updated: "2026-12-12",
    title: "Bhagwat Saptah: what happens on each of the seven days",
    description: "Bhagwat Saptah meaning and the seven days of a Shrimad Bhagwat Katha: why seven days, the story of King Parikshit, and the episodes commonly told on each day.",
    summary: "A Bhagwat Saptah is the recitation and explanation of the Shrimad Bhagwat Mahapuran over seven days. Here is why it lasts seven days, and the order of stories most kathas follow.",
    blocks: [
      {
        h: "Why seven days",
        p: [
          "The Shrimad Bhagwat itself is framed as a seven-day katha. King Parikshit, told he had seven days to live, sat on the bank of the Ganga and listened to Shukadev ji recite the Bhagwat. Listening with full attention, he was freed from fear of death. A Bhagwat Saptah recalls those seven days.",
          "The Bhagwat Mahatmya, read on the first day, tells the story of Gokarna and Dhundhukari to show the power of hearing the Bhagwat with devotion.",
        ],
      },
      {
        h: "The text",
        p: ["The Shrimad Bhagwat Mahapuran, attributed to Maharishi Ved Vyas, has twelve skandhas (books) and about eighteen thousand shlokas. Its heart is the life and leelas of Shri Krishna, told in the tenth skandha."],
      },
      {
        h: "The seven days, as commonly told",
        table: {
          head: ["Day", "Episodes commonly told"],
          rows: [
            ["1", "Bhagwat Mahatmya; Parikshit's curse; Shukadev ji's arrival"],
            ["2", "Creation; Kapil Muni's teaching to Mata Devahuti; Sati and Dhruv"],
            ["3", "Jad Bharat; Ajamil; Prahlad and Narsingh avatar"],
            ["4", "Gajendra moksha; Vaman avatar; Ram katha in brief; Krishna's birth (Nandotsav)"],
            ["5", "Bal leelas; Makhan chori; Govardhan puja and Chhappan bhog"],
            ["6", "Raas leela; Mathura and Kansa; Rukmini vivah"],
            ["7", "Sudama charitra; Uddhav; Parikshit's moksha; purnahuti and havan"],
          ],
          note: "The order varies by tradition and by katha vyas. The katha vyas decides the exact plan for each katha.",
        },
      },
    ],
    faq: [
      { q: "What is the meaning of Bhagwat Saptah?", a: "Saptah means a week. A Bhagwat Saptah is the seven-day recitation and explanation of the Shrimad Bhagwat Mahapuran." },
      { q: "On which day is Krishna's birth celebrated in a Bhagwat Katha?", a: "Usually on the fourth day, with Nandotsav, though the order varies." },
    ],
    related: ["gita-and-bhagwat-difference", "benefits-of-bhagwat-katha", "watch-bhagwat-katha-live-abroad"],
  },
  {
    slug: "gita-and-bhagwat-difference",
    kind: "religious",
    approved: false,
    updated: "2026-12-12",
    title: "Bhagavad Gita and Shrimad Bhagwat: how they differ",
    description: "The difference between the Bhagavad Gita and the Shrimad Bhagwat (Bhagwat Katha): where each comes from, how long each is, who speaks, and why both are central to Sanatan Dharma.",
    summary: "The names sound alike and both centre on Shri Krishna, so they are often confused. They are two different texts, with different settings, lengths and purposes.",
    blocks: [
      {
        h: "At a glance",
        table: {
          head: ["", "Bhagavad Gita", "Shrimad Bhagwat Mahapuran"],
          rows: [
            ["What it is", "A dialogue within the Mahabharata", "One of the eighteen Mahapuranas"],
            ["Length", "700 shlokas in 18 chapters", "About 18,000 shlokas in 12 skandhas"],
            ["Setting", "The battlefield of Kurukshetra, before the war", "The bank of the Ganga, King Parikshit's last seven days"],
            ["Who speaks", "Shri Krishna to Arjun", "Shukadev ji to King Parikshit"],
            ["Heart of it", "Duty, knowledge, devotion and selfless action", "Devotion, through the avatars and Shri Krishna's leelas"],
            ["How it is shared", "Gita path and Gita pravachan", "Bhagwat Katha, usually as a seven-day saptah"],
          ],
        },
      },
      {
        h: "How they fit together",
        p: [
          "The Gita gives Shri Krishna's teaching in a few hundred verses; the Bhagwat shows his life and the life of devotion at length. Many kathavachaks speak on both. Bal Vyas Manas Ji Maharaj learned the whole Gita by heart in the gurukul and gives Gita pravachan as well as Bhagwat Katha.",
        ],
      },
    ],
    faq: [
      { q: "Is the Bhagavad Gita part of the Bhagwat?", a: "No. The Gita is part of the Mahabharata; the Shrimad Bhagwat is a separate Mahapuran." },
      { q: "Which should I read first?", a: "Many start with the Gita because it is short, then hear the Bhagwat as a katha. Ask your guru or katha vyas for guidance." },
    ],
    related: ["bhagwat-saptah-seven-days", "benefits-of-bhagwat-katha", "what-is-a-kathavachak"],
  },
  {
    slug: "benefits-of-bhagwat-katha",
    kind: "religious",
    approved: false,
    updated: "2026-12-12",
    title: "Why listen to Shrimad Bhagwat Katha: what the tradition says",
    description: "Shrimad Bhagwat Katha benefits as the tradition describes them: the Bhagwat Mahatmya, Parikshit's freedom from fear, devotion, and what families say a katha brings to a home and community.",
    summary: "People have gathered to hear the Bhagwat for centuries. The text itself, and the Mahatmya read before it, say why.",
    blocks: [
      {
        h: "What the Bhagwat says of itself",
        p: [
          "The Bhagwat Mahatmya tells how Dhundhukari, who had lived a wrong life, was freed by hearing the Bhagwat over seven days, arranged by his brother Gokarna. The lesson the tradition draws is that sincere listening, shravan, is itself a path of devotion.",
          "In the frame story, King Parikshit hears the Bhagwat in the last seven days of his life and is freed from the fear of death.",
        ],
      },
      {
        h: "Shravan: listening as devotion",
        p: ["Shravan is the first of the nine forms of bhakti listed in the Bhagwat. A katha gives a family a week to practise it together, away from daily distraction."],
      },
      {
        h: "What families and communities notice",
        list: [
          "A week in which the family eats, prays and listens together.",
          "Children hear the stories their grandparents grew up with.",
          "A mandir community comes together around seva: cooking, cleaning, welcoming.",
          "The recordings become part of family life long after the katha ends.",
        ],
      },
    ],
    faq: [
      { q: "What are the benefits of listening to Bhagwat Katha?", a: "The tradition holds that sincere listening (shravan) is itself devotion; the Bhagwat Mahatmya tells of Dhundhukari's liberation and Parikshit's freedom from fear through hearing it." },
    ],
    related: ["bhagwat-saptah-seven-days", "gita-and-bhagwat-difference", "watch-bhagwat-katha-live-abroad"],
  },
  {
    slug: "sundarkand-path-at-home",
    kind: "religious",
    approved: false,
    updated: "2026-12-12",
    title: "Sundarkand Path at home: meaning, duration and how to hold one",
    description: "Sundarkand path meaning, how long it takes and how to hold a Sundarkand path at home or in a mandir abroad: what you need, the order, and tips for families.",
    summary: "Sundarkand is the fifth chapter of Goswami Tulsidas ji's Shri Ramcharitmanas, the story of Hanuman ji's journey to Lanka. Families around the world gather to recite it together.",
    blocks: [
      {
        h: "What Sundarkand tells",
        p: [
          "Hanuman ji crosses the ocean, finds Mata Sita in the Ashok Vatika, gives her Shri Ram's ring, meets Ravan, sets Lanka alight and returns with Sita ji's message. It is loved as the story of devotion, courage and service.",
        ],
      },
      {
        h: "How long it takes",
        p: ["A group recitation with music usually takes about two to three hours, depending on the pace and the bhajans added. Reading alone is quicker."],
      },
      {
        h: "What you need",
        list: [
          "A copy of the Ramcharitmanas or a Sundarkand book, ideally one per family.",
          "A picture of Shri Ram darbar or Hanuman ji, a lamp, flowers and prasad.",
          "Musical instruments if you have them: harmonium, dholak, manjira.",
          "Hanuman Chalisa and aarti sheets for guests.",
        ],
      },
      {
        h: "A simple order",
        list: [
          "Ganesh vandana and a short prayer.",
          "Hanuman Chalisa.",
          "Sundarkand recitation, doha by doha, together.",
          "Hanuman ji's aarti and Ramayan ji's aarti.",
          "Prasad.",
        ],
      },
    ],
    faq: [
      { q: "How long does a Sundarkand path take?", a: "About two to three hours as a group recitation with music; less when read alone." },
      { q: "Which day is best for Sundarkand?", a: "Many families choose Tuesdays or Saturdays, days associated with Hanuman ji." },
    ],
    related: ["what-is-a-kathavachak", "bhagwat-saptah-seven-days", "host-bhagwat-katha-abroad"],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const indexablePosts = () => posts.filter((p) => p.approved);
