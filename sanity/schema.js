// Content model for the Sanity Studio at https://manas-baba.sanity.studio (project 19qpshhp, dataset production).
// The Studio is managed by Sanity; this file is the source of truth for its schema and is
// deployed as-is (plain object literals, no imports). Field pairs ending in Hi / En are the
// Hindi and English versions; Hindi is required, English falls back to Hindi when empty.

{
  name: 'event',
  title: 'Katha event',
  type: 'document',
  fields: [
    { name: 'titleHi', title: 'Title (Hindi)', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'titleEn', title: 'Title (English)', type: 'string' },
    { name: 'slug', title: 'Web address', type: 'slug', description: 'Click Generate. Used in the page link, e.g. 2027-01-jaipur-ram-katha', options: { source: 'titleEn', maxLength: 80 }, validation: (Rule) => Rule.required() },
    { name: 'featured', title: 'Feature on home page', type: 'boolean', description: 'Shows a large spotlight with the poster while the event is upcoming.', initialValue: false },
    { name: 'start', title: 'First day', type: 'date', validation: (Rule) => Rule.required() },
    { name: 'end', title: 'Last day', type: 'date', validation: (Rule) => Rule.required() },
    { name: 'katha', type: 'string', options: { list: [
      { title: 'श्रीराम कथा / Shri Ram Katha', value: 'shri-ram-katha' },
      { title: 'श्रीमद्भागवत कथा / Shrimad Bhagwat Katha', value: 'shrimad-bhagwat-katha' },
      { title: 'शिव महापुराण कथा / Shiv Mahapuran Katha', value: 'shiv-mahapuran-katha' },
      { title: 'प्रवचन एवं सत्संग / Pravachan and Satsang', value: 'pravachan-satsang' },
    ] }, validation: (Rule) => Rule.required() },
    { name: 'state', type: 'string', options: { list: [
      { title: 'उत्तर प्रदेश', value: 'uttar-pradesh' }, { title: 'बिहार', value: 'bihar' },
      { title: 'राजस्थान', value: 'rajasthan' }, { title: 'मध्य प्रदेश', value: 'madhya-pradesh' },
      { title: 'हरियाणा', value: 'haryana' }, { title: 'दिल्ली', value: 'delhi' },
      { title: 'झारखंड', value: 'jharkhand' }, { title: 'उत्तराखंड', value: 'uttarakhand' },
      { title: 'छत्तीसगढ़', value: 'chhattisgarh' }, { title: 'गुजरात', value: 'gujarat' },
      { title: 'महाराष्ट्र', value: 'maharashtra' }, { title: 'पंजाब', value: 'punjab' },
      { title: 'पश्चिम बंगाल', value: 'west-bengal' },
    ] }, validation: (Rule) => Rule.required() },
    { name: 'cityHi', title: 'City (Hindi)', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'cityEn', title: 'City (English)', type: 'string' },
    { name: 'venueHi', title: 'Venue (Hindi)', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'venueEn', title: 'Venue (English)', type: 'string' },
    { name: 'timeHi', title: 'Timing line (Hindi)', type: 'string', description: 'e.g. प्रतिदिन संध्या 3 बजे से कथा', validation: (Rule) => Rule.required() },
    { name: 'timeEn', title: 'Timing line (English)', type: 'string', description: 'e.g. Katha daily from 3 pm' },
    { name: 'startTime', title: 'First session time', type: 'string', description: '24-hour HH:MM, e.g. 15:00. Used for the countdown and Google.', validation: (Rule) => Rule.regex(/^([01][0-9]|2[0-3]):[0-5][0-9]$/) },
    { name: 'summaryHi', title: 'Short description (Hindi)', type: 'text', rows: 3 },
    { name: 'summaryEn', title: 'Short description (English)', type: 'text', rows: 3 },
    { name: 'poster', type: 'image', options: { hotspot: true }, fields: [
      { name: 'altHi', title: 'What the poster says (Hindi)', type: 'string' },
      { name: 'altEn', title: 'What the poster says (English)', type: 'string' },
    ] },
    { name: 'programme', title: 'Programme', type: 'array', description: 'One row per activity. Set a date for one-day items such as the kalash yatra; leave it empty for daily items.', of: [{
      type: 'object', name: 'programmeItem', fields: [
        { name: 'whatHi', title: 'Activity (Hindi)', type: 'string', validation: (Rule) => Rule.required() },
        { name: 'whatEn', title: 'Activity (English)', type: 'string' },
        { name: 'whenHi', title: 'When (Hindi)', type: 'string', description: 'e.g. प्रतिदिन प्रातः 9 बजे से' },
        { name: 'whenEn', title: 'When (English)', type: 'string', description: 'e.g. Daily from 9 am' },
        { name: 'on', title: 'Only on this date', type: 'date' },
        { name: 'at', title: 'Start time (HH:MM)', type: 'string', validation: (Rule) => Rule.regex(/^([01][0-9]|2[0-3]):[0-5][0-9]$/) },
      ],
    }] },
    { name: 'guests', title: 'Other saints or guests', type: 'array', of: [{
      type: 'object', name: 'guest', fields: [
        { name: 'nameHi', title: 'Name (Hindi)', type: 'string', validation: (Rule) => Rule.required() },
        { name: 'nameEn', title: 'Name (English)', type: 'string' },
        { name: 'roleHi', title: 'Role (Hindi)', type: 'string' },
        { name: 'roleEn', title: 'Role (English)', type: 'string' },
      ],
    }] },
    { name: 'organiserHi', title: 'Organiser (Hindi)', type: 'string' },
    { name: 'organiserEn', title: 'Organiser (English)', type: 'string' },
    { name: 'contact', title: 'Organiser mobile', type: 'string', description: '10 digits, without +91', validation: (Rule) => Rule.regex(/^[6-9][0-9]{9}$/) },
    { name: 'liveUrl', title: 'Live stream link', type: 'url' },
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
    { name: 'order', title: 'Position', type: 'number', description: 'Lower numbers show first.' },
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
    { name: 'upi', title: 'UPI ID for donations', type: 'string' },
    { name: 'youtube', title: 'YouTube channel link', type: 'url' },
    { name: 'facebook', title: 'Facebook page link', type: 'url' },
    { name: 'instagram', title: 'Instagram link', type: 'url' },
  ],
}
