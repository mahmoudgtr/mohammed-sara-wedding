import { wedding as w } from '../config';

const arNames = `${w.groomAr} و ${w.brideAr}`;
const enNames = `${w.groomEn} & ${w.brideEn}`;

export const translations = {
  ar: {
    dir: 'rtl',
    lang: 'ar',
    envelope: {
      instruction: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ • اِضغط على الختم لفتح الدعوة',
      tapPrompt: 'المس للفتح',
      skipBtn: 'تخطي إلى الدعوة ←',
      monogram: w.monogramAr,
      invitationSubtitle: 'دعوة زفاف خاصة',
      names: arNames,
      date: `${w.dateAr} • ${w.timeAr}`,
      venue: w.venueAr,
    },
    audio: {
      label: 'أغنية ليلة العمر',
    },
    hero: {
      bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      verse: '«وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً»',
      monogram: w.monogramAr,
      groom: w.groomAr,
      bride: w.brideAr,
      invitationTag: 'فرحتنا مش هتكمل إلا بوجودكم ولمّتنا الحلوة في ليلة العمر',
      dateRibbon: `${w.dateAr} • ${w.timeAr}`,
      locationRibbon: w.venueAr,
      portraitTag: `${enNames.toUpperCase()} — TOGETHER FOREVER`,
    },
    letter: {
      title: 'فرحتنا متكملش غير بيكم',
      body: 'بكل الحب والمودة، يسعدنا ويشرفنا دعوتكم لحضور حفل زفافنا ومشاركتنا أسعد وأغلى لحظات العمر. وجودكم جنبنا هو اللي هيكمل فرحتنا وينوّر ليلتنا، ونتمنى نقضي سوا ليلة جميلة متتنسيش وسط الأهل والأحباب.',
      quote: '«اللهم بارك لهما وبارك عليهما واجمع بينهما في خير»',
    },
    countdown: {
      title: 'بنعد الأيام والساعات لمقابلتكم',
      subtitle: `مستنيينكم تنورونا وتسعدونا بوجودكم يوم ${w.dateAr} إن شاء الله`,
      days: 'يوم',
      hours: 'ساعة',
      minutes: 'دقيقة',
      seconds: 'ثانية',
    },
    venue: {
      title: 'مكان وموقع الحفل',
      subtitle: `تفاصيل الوصول وموقع ${w.venueAr}`,
      hallTitle: 'موقع القاعة',
      hallName: w.venueAr,
      hallAddress: w.addressAr,
      hallTag: w.hallTagAr,
      mapsBtn: 'عرض الموقع على خرائط Google Maps',
      mapsUrl: w.mapsUrl,
    },
    story: {
      title: 'حكاية بدأت بالمودة وتوّجها النصيب',
      text: 'بين تفاصيل الأيام الهادية تلاقت قلوبنا، ولقينا في بعض السكن والأمان وراحة البال. اتفقنا على الخير، وبنينا أحلامنا سوا، والنهاردة بنبدأ رحلة عمرنا مع بعض بدعواتكم الطيبة وبركة ربنا لينا.',
      quote: '«اللهم بارك لهما وبارك عليهما واجمع بينهما في خير»',
    },
    guestbook: {
      title: 'دفتر التهاني ودعواتكم للعروسين',
      subtitle: 'كلمتكم الطيبة ودعواتكم من القلب هتسيب ذكرى غالية نفضل فاكرينها دايماً',
      namePlaceholder: 'اسم حضرتك أو العائلة الكريمة',
      msgPlaceholder: `اكتب كلمتك الحلوة ودعوتك الطيبة لـ${w.groomAr} و${w.brideAr}...`,
      postBtn: 'إرسال التهنئة من القلب ♥',
      postingBtn: 'جاري الإرسال...',
      successMsg: 'وصلتنا مباركتكم الكريمة بكل حب وفرحة.. شكراً من القلب ونورتونا!',
      fallbackMsg: 'تم حفظ التهنئة بنجاح وظهرت في السجل',
      sendError: 'تعذر إرسال التهنئة. حاول مرة أخرى.',
      fetchError: 'تعذر تحميل التهاني حالياً. حاول تحديث الصفحة.',
      emptyError: 'من فضلك اكتب الاسم والرسالة لمشاركتنا التهنئة.',
      justNow: 'دلوقتي',
      agoMins: 'دقائق',
      agoHours: 'ساعات',
      initialWishes: [
      ]
    },
    registry: {
      title: 'أغلى وأجمل هدية',
      quote: '«وجودكم جنبنا ومشاركتكم فرحتنا ودعواتكم الصادقة من القلب هي أغلى وأجمل هدية بتنوّر ليلتنا وتكمّل سعادتنا»',
      accountHolder: `الحساب باسم: ${arNames} (${enNames})`,
    },
    footer: {
      monogram: arNames,
      tagline: 'مستنيينكم تنورونا ونفرح سوا في ليلة العمر',
      dateVenue: `${w.dateAr} • ${w.venueAr} - ${w.cityAr}`,
      copyright: `© ${w.year} ${enNames} Wedding. All rights reserved.`,
    }
  },
  en: {
    dir: 'ltr',
    lang: 'en',
    envelope: {
      instruction: 'IN THE NAME OF GOD • Tap the wax seal to open invitation',
      tapPrompt: 'Tap to Open',
      skipBtn: 'Skip to Invite →',
      monogram: w.monogramEn,
      invitationSubtitle: 'Royal Wedding Invitation',
      names: enNames,
      date: `${w.dateEn} • ${w.timeEn}`,
      venue: w.venueEn,
    },
    audio: {
      label: 'Celebration Song',
    },
    hero: {
      bismillah: 'IN THE NAME OF ALLAH, THE MOST GRACIOUS, THE MOST MERCIFUL',
      verse: '“And of His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy.”',
      monogram: w.monogramEn,
      groom: w.groomEn,
      bride: w.brideEn,
      invitationTag: 'Our joy will only be complete with your warm presence on our unforgettable night',
      dateRibbon: `${w.dateEn} • ${w.timeEn}`,
      locationRibbon: w.venueEn,
      portraitTag: `${enNames.toUpperCase()} — TOGETHER FOREVER`,
    },
    letter: {
      title: 'Our Joy is Complete with You',
      body: 'With hearts overflowing with love, joy, and sincere gratitude, we are delighted to invite you to celebrate our wedding and the beginning of our new chapter together. Having you by our side is what brings true radiance to our special night, and we look forward to making cherished memories together.',
      quote: '“May your homes always be blessed and filled with love and eternal joy.”',
    },
    countdown: {
      title: 'Counting Down to Our Dream Day',
      subtitle: `We eagerly await welcoming you on ${w.dateEn} at ${w.timeEn}`,
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
    },
    venue: {
      title: 'Celebration Venue & Location',
      subtitle: `${w.venueEn} arrival details`,
      hallTitle: 'Ballroom Location',
      hallName: w.venueEn,
      hallAddress: w.addressEn,
      hallTag: w.hallTagEn,
      mapsBtn: 'Open in Google Maps',
      mapsUrl: w.mapsUrl,
    },
    story: {
      title: 'A Journey Written in Devotion & Destiny',
      text: 'Across quiet days and gentle steps, our hearts found one another. In each other, we found serenity, home, and a true partner for life. With pure devotion we pledged our futures, and today we embark on our forever journey blessed by your heartfelt prayers.',
      quote: '“May Allah bless this union with eternal love, peace, and abundance.”',
    },
    guestbook: {
      title: 'Guestbook & Loving Blessings',
      subtitle: 'Your kind words and heartfelt prayers will remain an everlasting treasure in our hearts',
      namePlaceholder: 'Your Esteemed Name / Family',
      msgPlaceholder: `Write your heartfelt congratulations for ${enNames}...`,
      postBtn: 'Send Loving Blessings ♥',
      postingBtn: 'Sending...',
      successMsg: 'Your heartfelt blessing has been received with boundless love and joy.. Thank you!',
      fallbackMsg: 'Blessing recorded successfully and added to the guestbook',
      sendError: 'Could not send your wish. Please try again.',
      fetchError: 'Could not load wishes at this time. Please refresh the page.',
      emptyError: 'Please provide both your name and blessing message.',
      justNow: 'Just now',
      agoMins: 'mins ago',
      agoHours: 'hours ago',
      initialWishes: [
      ]
    },
    registry: {
      title: 'The Most Precious Gift',
      quote: '“Your esteemed presence, warmth, and sincere prayers are the greatest gift crowning our joy on this sacred night.”',
      accountHolder: `${enNames} (Wedding Account)`,
    },
    footer: {
      monogram: enNames,
      tagline: 'We eagerly await celebrating this magical night with you',
      dateVenue: `${w.dateEn} • ${w.venueEn} - ${w.cityEn}`,
      copyright: `© ${w.year} ${enNames} Wedding. All rights reserved.`,
    }
  }
};
