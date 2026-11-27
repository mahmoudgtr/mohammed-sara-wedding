// =====================================================================
//  WEDDING SETTINGS — this is the ONLY file you need to edit
//  (plus the .env file for Supabase, and the photos/song in /public)
// =====================================================================

export const wedding = {
  // ---------- Couple names ----------
  groomAr: 'مُحَمَّدٖ',
  brideAr: 'سَارَّةُ',
  groomEn: 'Mohammed',
  brideEn: 'Sara',

  // Initials shown in the round emblem
  monogramAr: 'م & س',
  monogramEn: 'M & S',

  // ---------- Date & time ----------
  // Used by the live countdown. Format: YYYY-MM-DDTHH:MM:SS+timezone
  // Egypt = +02:00, Kuwait/Saudi = +03:00, UAE = +04:00
  dateTimeISO: '2027-01-06T19:00:00+02:00',
  year: '2027',

  // How the date is written on the invitation
  dateAr: 'الأربعاء، ٦ يناير ٢٠٢٧',
  timeAr: 'الساعة ٧:٠٠ مساءً',
  dateEn: 'Wednesday, January 6, 2027',
  timeEn: '7:00 PM',

  // ---------- Venue ----------
  venueAr: 'قاعه الرحاب - مسجد المشير طنطاوي',
  venueEn: 'Rehab Hall - Al-Moshir Tantawy Mosque',
  cityAr: 'القاهرة',
  cityEn: 'Cairo',
  addressAr: 'محور المشير طنطاوي، الحي العاشر / التجمع الخامس',
  addressEn: 'El-Moshir Tantawy Axis, Al Hay Al Asher, Nasr City, Cairo Governorate',
  hallTagAr: 'قاعه الرحاب',
  hallTagEn: 'Rehab Hall',
  mapsUrl: 'https://share.google/d9bWcg5ka0QZeUqGR',

  // ---------- Supabase table ----------
  // Must match the table you create with supabase-setup.sql
  wishesTable: 'wedding_wishes',
};
