// =====================================================================
//  WEDDING SETTINGS — this is the ONLY file you need to edit
//  (plus the .env file for Supabase, and the photos/song in /public)
// =====================================================================

export const wedding = {
  // ---------- Couple names ----------
  groomAr: 'مُحَمَّد',
  brideAr: 'سَارَّةُ',
  groomEn: 'Mohammed',
  brideEn: 'Sara',

  // Initials shown in the round emblem
  monogramAr: 'م & س',
  monogramEn: 'M & S',

  // ---------- Date & time ----------
  // Used by the live countdown. Format: YYYY-MM-DDTHH:MM:SS+timezone
  // Egypt = +02:00, Kuwait/Saudi = +03:00, UAE = +04:00
  dateTimeISO: '2027-01-08T15:00:00+02:00',
  year: '2027',

  // How the date is written on the invitation
  dateAr: 'الجمعة، ٨ يناير ٢٠٢٧',
  timeAr: 'من الساعة ٣:٠٠ إلى ٦:٠٠ مساءً',
  dateEn: 'Friday, January 8, 2027',
  timeEn: '3:00 – 6:00 PM',

  // ---------- Venue ----------
  venueAr: 'قاعة ليالينا - حديقة القوات المسلحة',
  venueEn: 'Layalina Hall - Armed Forces Garden',
  cityAr: 'القاهرة',
  cityEn: 'Cairo',
  addressAr: 'حديقة القوات المسلحة ٦ أكتوبر، التجنيد، جسر السويس، عين شمس، القاهرة',
  addressEn: '6th of October Armed Forces Garden, Gesr Al Suez, El-Nozha, Ain Shams, Cairo Governorate',
  hallTagAr: 'قاعة ليالينا',
  hallTagEn: 'Layalina Hall',
  mapsUrl: 'https://maps.app.goo.gl/e6BUhqspuGStbqKN8',

  // ---------- Supabase table ----------
  // Must match the table you create with supabase-setup.sql
  wishesTable: 'wedding_wishes',
};
