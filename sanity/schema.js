// Content model for the Sanity Studio at https://manas-baba.sanity.studio (project 19qpshhp, dataset production).
// The Studio is managed by Sanity; this file is the source of truth for its schema and is
// deployed as-is (plain object literals, no imports). Field pairs ending in Hi / En are the
// Hindi and English versions; Hindi is required, English falls back to Hindi when empty.

{
  name: 'event',
  title: 'Katha event / कथा आयोजन',
  type: 'document',
  groups: [
    { name: 'basic', title: 'Basics', default: true },
    { name: 'place', title: 'Place and time' },
    { name: 'poster', title: 'Poster and programme' },
    { name: 'home', title: 'Home page' },
  ],
  fields: [
    { name: 'titleHi', group: 'basic', title: 'Title (Hindi)', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'titleEn', group: 'basic', title: 'Title (English)', type: 'string' },
    { name: 'slug', group: 'basic', title: 'Web address', type: 'slug', description: 'Click Generate. Used in the page link, e.g. 2027-01-jaipur-ram-katha', options: { source: 'titleEn', maxLength: 80 }, validation: (Rule) => Rule.required() },
    { name: 'featured', group: 'home', title: 'Feature on home page', type: 'boolean', description: 'Shows a large spotlight with the poster on the home and events pages while the event is upcoming. A banner placed on the home page takes priority over this.', initialValue: false },
    { name: 'featureFrom', group: 'home', title: 'Feature from', type: 'datetime', description: 'Optional. Leave empty to start featuring right away.', hidden: ({ document }) => !document?.featured },
    { name: 'featureUntil', group: 'home', title: 'Feature until', type: 'datetime', description: 'Optional. Leave empty to feature until the last day of the event.', hidden: ({ document }) => !document?.featured },
    { name: 'start', group: 'place', title: 'First day', type: 'date', validation: (Rule) => Rule.required() },
    { name: 'end', group: 'place', title: 'Last day', type: 'date', validation: (Rule) => Rule.required() },
    { name: 'katha', group: 'basic', type: 'string', options: { list: [
      { title: 'श्रीराम कथा / Shri Ram Katha', value: 'shri-ram-katha' },
      { title: 'श्रीमद्भागवत कथा / Shrimad Bhagwat Katha', value: 'shrimad-bhagwat-katha' },
      { title: 'शिव महापुराण कथा / Shiv Mahapuran Katha', value: 'shiv-mahapuran-katha' },
      { title: 'प्रवचन एवं सत्संग / Pravachan and Satsang', value: 'pravachan-satsang' },
    ] }, validation: (Rule) => Rule.required() },
    { name: 'state', group: 'place', type: 'string', options: { list: [
      { title: 'उत्तर प्रदेश', value: 'uttar-pradesh' }, { title: 'बिहार', value: 'bihar' },
      { title: 'राजस्थान', value: 'rajasthan' }, { title: 'मध्य प्रदेश', value: 'madhya-pradesh' },
      { title: 'हरियाणा', value: 'haryana' }, { title: 'दिल्ली', value: 'delhi' },
      { title: 'झारखंड', value: 'jharkhand' }, { title: 'उत्तराखंड', value: 'uttarakhand' },
      { title: 'छत्तीसगढ़', value: 'chhattisgarh' }, { title: 'गुजरात', value: 'gujarat' },
      { title: 'महाराष्ट्र', value: 'maharashtra' }, { title: 'पंजाब', value: 'punjab' },
      { title: 'पश्चिम बंगाल', value: 'west-bengal' },
    ] }, validation: (Rule) => Rule.required() },
    { name: 'cityHi', group: 'place', title: 'City (Hindi)', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'cityEn', group: 'place', title: 'City (English)', type: 'string' },
    { name: 'venueHi', group: 'place', title: 'Venue (Hindi)', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'venueEn', group: 'place', title: 'Venue (English)', type: 'string' },
    { name: 'timeHi', group: 'place', title: 'Timing line (Hindi)', type: 'string', description: 'e.g. प्रतिदिन संध्या 3 बजे से कथा', validation: (Rule) => Rule.required() },
    { name: 'timeEn', group: 'place', title: 'Timing line (English)', type: 'string', description: 'e.g. Katha daily from 3 pm' },
    { name: 'travelHi', group: 'place', title: 'Travel and stay (Hindi)', type: 'text', rows: 3, description: 'Optional. Nearest station or airport, parking, stay for devotees. Only what the organiser has confirmed.' },
    { name: 'travelEn', group: 'place', title: 'Travel and stay (English)', type: 'text', rows: 3 },
    { name: 'startTime', group: 'place', title: 'First session time', type: 'string', description: '24-hour HH:MM, e.g. 15:00. Used for the countdown and Google.', validation: (Rule) => Rule.regex(/^([01][0-9]|2[0-3]):[0-5][0-9]$/) },
    { name: 'summaryHi', group: 'basic', title: 'Short description (Hindi)', type: 'text', rows: 3 },
    { name: 'summaryEn', group: 'basic', title: 'Short description (English)', type: 'text', rows: 3 },
    { name: 'poster', group: 'poster', type: 'image', options: { hotspot: true }, fields: [
      { name: 'altHi', title: 'What the poster says (Hindi)', type: 'string' },
      { name: 'altEn', title: 'What the poster says (English)', type: 'string' },
    ] },
    { name: 'programme', group: 'poster', title: 'Programme', type: 'array', description: 'One row per activity. Set a date for one-day items such as the kalash yatra; leave it empty for daily items.', of: [{
      type: 'object', name: 'programmeItem', fields: [
        { name: 'whatHi', title: 'Activity (Hindi)', type: 'string', validation: (Rule) => Rule.required() },
        { name: 'whatEn', title: 'Activity (English)', type: 'string' },
        { name: 'whenHi', title: 'When (Hindi)', type: 'string', description: 'e.g. प्रतिदिन प्रातः 9 बजे से' },
        { name: 'whenEn', title: 'When (English)', type: 'string', description: 'e.g. Daily from 9 am' },
        { name: 'on', title: 'Only on this date', type: 'date' },
        { name: 'at', title: 'Start time (HH:MM)', type: 'string', validation: (Rule) => Rule.regex(/^([01][0-9]|2[0-3]):[0-5][0-9]$/) },
      ],
    }] },
    { name: 'guests', group: 'poster', title: 'Other saints or guests', type: 'array', of: [{
      type: 'object', name: 'guest', fields: [
        { name: 'nameHi', title: 'Name (Hindi)', type: 'string', validation: (Rule) => Rule.required() },
        { name: 'nameEn', title: 'Name (English)', type: 'string' },
        { name: 'roleHi', title: 'Role (Hindi)', type: 'string' },
        { name: 'roleEn', title: 'Role (English)', type: 'string' },
      ],
    }] },
    { name: 'organiserHi', group: 'basic', title: 'Organiser (Hindi)', type: 'string' },
    { name: 'organiserEn', group: 'basic', title: 'Organiser (English)', type: 'string' },
    { name: 'contact', group: 'basic', title: 'Organiser mobile', type: 'string', description: '10 digits, without +91', validation: (Rule) => Rule.regex(/^[6-9][0-9]{9}$/) },
    { name: 'hidden', group: 'basic', title: 'Hide from website / वेबसाइट से छुपाएँ', type: 'boolean', initialValue: false, description: 'Switch on to take the event off the website without deleting it.' },
    { name: 'liveUrl', group: 'basic', title: 'Live stream link', type: 'url', description: 'Paste the YouTube live link, or the channel link ending in /live. A red "Live now" button then shows across the site on each katha day, from the first session time for 4 hours.' },
  ],
  orderings: [{ title: 'First day, newest', name: 'startDesc', by: [{ field: 'start', direction: 'desc' }] }],
}

{
  name: 'photo',
  title: 'Gallery photo',
  type: 'document',
  fields: [
    { name: 'altHi', title: 'Caption (Hindi)', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'altEn', title: 'Caption (English)', type: 'string' },
    { name: 'image', type: 'image', options: { hotspot: true }, validation: (Rule) => Rule.required() },
    { name: 'kind', type: 'string', options: { list: [
      { title: 'Katha', value: 'katha' }, { title: 'Darshan', value: 'darshan' }, { title: 'Portrait', value: 'portrait' },
    ], layout: 'radio' }, initialValue: 'katha' },
    { name: 'order', title: 'Position', type: 'number', description: 'Lower numbers show first. Leave empty to show newest first after numbered photos.' },
    { name: 'event', title: 'From which katha? (optional)', type: 'reference', to: [{ type: 'event' }], description: 'Pick the event and the photo also shows in its gallery on the event page.' },
    { name: 'hidden', title: 'Hide from website / वेबसाइट से छुपाएँ', type: 'boolean', initialValue: false },
  ],
  orderings: [{ title: 'Position', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
}

{
  name: 'video',
  title: 'Video',
  type: 'document',
  fields: [
    { name: 'titleHi', title: 'Title (Hindi)', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'titleEn', title: 'Title (English)', type: 'string' },
    { name: 'youtubeUrl', title: 'YouTube link', type: 'url', validation: (Rule) => Rule.required() },
    { name: 'katha', type: 'string', options: { list: [
      { title: 'श्रीराम कथा', value: 'shri-ram-katha' }, { title: 'श्रीमद्भागवत कथा', value: 'shrimad-bhagwat-katha' },
      { title: 'शिव महापुराण कथा', value: 'shiv-mahapuran-katha' }, { title: 'प्रवचन एवं सत्संग', value: 'pravachan-satsang' },
    ] } },
    { name: 'kind', title: 'Type of video', type: 'string', options: { list: [ { title: 'कथा / Katha', value: 'katha' }, { title: 'प्रवचन / Pravachan', value: 'pravachan' }, { title: 'भजन / Bhajan', value: 'bhajan' }, { title: 'छोटी क्लिप / Short clip', value: 'short' } ], layout: 'radio', direction: 'horizontal' }, description: 'Used for the category filters in the media library.' },
    { name: 'order', title: 'Position', type: 'number', description: 'Lower numbers show first.' },
    { name: 'event', title: 'Recording of which katha? (optional)', type: 'reference', to: [{ type: 'event' }], description: 'Pick the event and the video shows under Recordings on the event page.' },
    { name: 'hidden', title: 'Hide from website / वेबसाइट से छुपाएँ', type: 'boolean', initialValue: false },
  ],
}

{
  name: 'settings',
  title: 'Contact and donation details',
  type: 'document',
  fields: [
    { name: 'label', type: 'string', initialValue: 'Contact details', readOnly: true },
    { name: 'phone', title: 'Office mobile', type: 'string', description: '10 digits, without +91', validation: (Rule) => Rule.required().regex(/^[6-9][0-9]{9}$/) },
    { name: 'whatsapp', title: 'WhatsApp number', type: 'string', description: '10 digits, without +91. Leave empty to use the office mobile.', validation: (Rule) => Rule.regex(/^[6-9][0-9]{9}$/) },
    { name: 'email', type: 'string', validation: (Rule) => Rule.email() },
    { name: 'addressHi', title: 'Office address (Hindi)', type: 'string' },
    { name: 'addressEn', title: 'Office address (English)', type: 'string' },
    { name: 'upi', title: 'UPI ID for donations', type: 'string', description: 'e.g. name@sbi. Shows a scan-to-pay QR with amount buttons on the seva, gau abhiyan and contact pages.', validation: (Rule) => Rule.regex(/^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z][a-zA-Z0-9]{2,64}$/) },
    { name: 'upiName', title: 'Name on the UPI account', type: 'string', description: 'Shown in the payment app, e.g. Shri Manas Seva Trust.' },
    { name: 'youtube', title: 'YouTube channel link', type: 'url', description: 'e.g. https://www.youtube.com/@channelname. The latest videos then appear on the site by themselves.' },
    { name: 'facebook', title: 'Facebook page link', type: 'url' },
    { name: 'instagram', title: 'Instagram link', type: 'url' },
    { name: 'liveNowUrl', title: 'Live now: YouTube link', type: 'url', description: 'Set from the admin panel (Abhi live hain). Shows the red live bar until the time below.' },
    { name: 'liveNowTitle', title: 'Live now: text on the bar', type: 'string' },
    { name: 'liveNowUntil', title: 'Live now: until', type: 'datetime' },
  ],
}

{
  name: 'promo',
  title: 'Banner / ad / विज्ञापन',
  type: 'document',
  groups: [
    { name: 'content', title: 'What it says', default: true },
    { name: 'where', title: 'Where and when' },
  ],
  fields: [
    { name: 'titleHi', group: 'content', title: 'Heading (Hindi)', type: 'string', validation: (Rule) => Rule.required().max(90) },
    { name: 'titleEn', group: 'content', title: 'Heading (English)', type: 'string', validation: (Rule) => Rule.max(90) },
    { name: 'textHi', group: 'content', title: 'One line (Hindi)', type: 'string', description: 'Shown under the heading. On the thin strip only the heading is shown.' },
    { name: 'textEn', group: 'content', title: 'One line (English)', type: 'string' },
    { name: 'image', group: 'content', title: 'Poster or banner image', type: 'image', description: 'Needed for the home and events page banners. Any size; posters look best.', options: { hotspot: true } },
    { name: 'event', group: 'content', title: 'About a katha event?', type: 'reference', to: [{ type: 'event' }], description: 'Pick the event and the banner shows its dates, venue, programme and a call button, and links to its page.' },
    { name: 'link', group: 'content', title: 'Or link to', type: 'url', description: 'Any web page, or tel:+91XXXXXXXXXX to call. Ignored when an event is picked.', validation: (Rule) => Rule.uri({ allowRelative: true, scheme: ['http', 'https', 'tel'] }) },
    { name: 'active', group: 'where', title: 'Show this banner', type: 'boolean', initialValue: true, description: 'Switch off to hide it at once without deleting it.' },
    { name: 'placement', group: 'where', title: 'Where to show', type: 'array', of: [{ type: 'string' }], options: { list: [
      { title: 'Home page: big banner below the top', value: 'home' },
      { title: 'Events page: big banner at the top', value: 'events' },
      { title: 'Thin announcement strip on every page', value: 'strip' },
    ] }, validation: (Rule) => Rule.required().min(1) },
    { name: 'showFrom', group: 'where', title: 'Show from', type: 'datetime', description: 'Leave empty to show right away.' },
    { name: 'showUntil', group: 'where', title: 'Show until', type: 'datetime', description: 'Leave empty to keep showing. Banners about an event stop by themselves after its last day.' },
    { name: 'priority', group: 'where', title: 'Priority', type: 'number', initialValue: 0, description: 'When several banners are live in the same place, the highest number shows first.' },
  ],
}

{
  name: 'enquiry',
  title: 'Katha booking enquiry / बुकिंग अनुरोध',
  type: 'document',
  fields: [
    { name: 'status', title: 'Status', type: 'string', initialValue: 'new', options: { list: [
      { title: 'New / नया', value: 'new' }, { title: 'Called / संपर्क हुआ', value: 'contacted' },
      { title: 'Confirmed / तय', value: 'confirmed' }, { title: 'Declined / अस्वीकृत', value: 'declined' },
    ], layout: 'radio', direction: 'horizontal' } },
    { name: 'notes', title: 'Office notes', type: 'text', rows: 3, description: 'Only the office sees this.' },
    { name: 'title', title: 'Summary', type: 'string', readOnly: true },
    { name: 'ref', title: 'Reference', type: 'string', readOnly: true },
    { name: 'name', title: 'Name', type: 'string', readOnly: true },
    { name: 'phone', title: 'Mobile', type: 'string', readOnly: true },
    { name: 'email', title: 'Email', type: 'string', readOnly: true },
    { name: 'org', title: 'Organisation', type: 'string', readOnly: true },
    { name: 'katha', title: 'Katha', type: 'string', readOnly: true },
    { name: 'date1', title: 'Preferred start date', type: 'date', readOnly: true },
    { name: 'date2', title: 'Second choice date', type: 'date', readOnly: true },
    { name: 'state', title: 'State', type: 'string', readOnly: true },
    { name: 'city', title: 'City', type: 'string', readOnly: true },
    { name: 'venue', title: 'Venue', type: 'string', readOnly: true },
    { name: 'audience', title: 'Expected audience', type: 'string', readOnly: true },
    { name: 'message', title: 'Message', type: 'text', readOnly: true },
    { name: 'locale', title: 'Site language', type: 'string', readOnly: true },
    { name: 'receivedAt', title: 'Received', type: 'datetime', readOnly: true },
    { name: 'days', type: 'number', title: 'Number of days', readOnly: true },
    { name: 'stay', type: 'string', title: 'Accommodation', readOnly: true },
    { name: 'travel', type: 'string', title: 'Travel', readOnly: true },
    { name: 'consentAt', type: 'datetime', title: 'Consent given', readOnly: true },
  ],
  orderings: [{ title: 'Newest first', name: 'receivedDesc', by: [{ field: 'receivedAt', direction: 'desc' }] }],
}

{
  name: 'message',
  title: 'Message / update — संदेश',
  type: 'document',
  fields: [
    { name: 'titleHi', title: 'Heading (Hindi)', type: 'string', validation: (Rule) => Rule.required().max(120) },
    { name: 'titleEn', title: 'Heading (English)', type: 'string', validation: (Rule) => Rule.max(120) },
    { name: 'video', title: 'Video', type: 'file', options: { accept: 'video/mp4,video/quicktime,video/webm' }, description: 'Upload straight from the phone (MP4 or MOV, best under 2 minutes and 50 MB). For long videos use a YouTube link instead.' },
    { name: 'youtubeUrl', title: 'Or a YouTube link', type: 'url', description: 'Used when no video is uploaded.' },
    { name: 'cover', title: 'Cover picture (optional)', type: 'image', description: 'Shown before the video plays. Leave empty to use the first frame.' },
    { name: 'textHi', title: 'Message text (Hindi)', type: 'text', rows: 4, description: 'A few lines of what Maharaj ji says, or the update itself if there is no video.' },
    { name: 'textEn', title: 'Message text (English)', type: 'text', rows: 4 },
    { name: 'event', title: 'About a katha event?', type: 'reference', to: [{ type: 'event' }], description: 'Pick the event and the message also shows on its page.' },
    { name: 'date', title: 'Date', type: 'datetime', initialValue: () => new Date().toISOString(), validation: (Rule) => Rule.required() },
    { name: 'pinHome', title: 'Show on home page', type: 'boolean', initialValue: true, description: 'The newest message with this on shows on the home page.' },
    { name: 'showUntil', title: 'Show on home page until', type: 'datetime', description: 'Optional. It stays on the media page and event page after this.', hidden: ({ document }) => !document?.pinHome },
    { name: 'hidden', title: 'Hide from website / वेबसाइट से छुपाएँ', type: 'boolean', initialValue: false },
  ],
  orderings: [{ title: 'Newest first', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] }],
}

{
  name: 'teaching',
  title: 'Teaching / शिक्षा',
  type: 'document',
  fields: [
    { name: 'titleHi', title: 'Title (Hindi)', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'titleEn', title: 'Title (English)', type: 'string' },
    { name: 'slug', title: 'Web address', type: 'slug', options: { source: 'titleEn', maxLength: 80 }, description: 'Click Generate after writing the English title.', validation: (Rule) => Rule.required() },
    { name: 'scripture', title: 'From which scripture?', type: 'string', options: { list: [
      { title: 'श्रीमद्भागवत / Bhagwat', value: 'bhagwat' }, { title: 'श्रीरामचरितमानस / Ramcharitmanas', value: 'manas' },
      { title: 'श्रीमद्भगवद्गीता / Bhagavad Gita', value: 'gita' }, { title: 'शिव महापुराण / Shiv Mahapuran', value: 'shiv' },
      { title: 'जीवन एवं संस्कार / Life and values', value: 'life' },
    ], layout: 'radio' }, validation: (Rule) => Rule.required() },
    { name: 'verse', title: 'Verse or chaupai (optional)', type: 'text', rows: 3, description: 'The original line in Sanskrit or Awadhi, exactly as in the scripture.' },
    { name: 'summaryHi', title: 'One-line summary (Hindi)', type: 'string', validation: (Rule) => Rule.required().max(160) },
    { name: 'summaryEn', title: 'One-line summary (English)', type: 'string' },
    { name: 'bodyHi', title: 'Teaching (Hindi)', type: 'text', rows: 12, description: 'Leave an empty line between paragraphs.', validation: (Rule) => Rule.required() },
    { name: 'bodyEn', title: 'Teaching (English)', type: 'text', rows: 12 },
    { name: 'youtubeUrl', title: 'Video of this pravachan (optional)', type: 'url' },
    { name: 'publishedAt', title: 'Date', type: 'date', initialValue: '2026-12-06' },
  ],
  orderings: [{ title: 'Newest first', name: 'dateDesc', by: [{ field: 'publishedAt', direction: 'desc' }] }],
}
