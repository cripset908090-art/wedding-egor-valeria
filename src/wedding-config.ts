// ============================================================
// WEDDING CONFIG — Edit everything here to customize easily
// ============================================================

export const WEDDING = {
  // Bride & Groom
  groomName: "Єгор",
  brideName: "Валерія",
  groomNameEn: "Egor",
  brideNameEn: "Valeria",

  // Date
  weddingDate: new Date("2026-09-05T13:00:00"),
  weddingDateDisplay: "05.09.2026",
  weddingYear: "2026",
  weddingMonth: "Вересень",
  weddingDay: 5,

  // Venue
  venueName: "Замок Видубичі",
  venueAddress: "Набережно-Печерська дорога 5",
  venueMapUrl: "https://maps.app.goo.gl/kfFUpt1KuKffzkbj8",
  venuePhoto: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100117646/275f740d-4ac0-42.png",

  // Texts
  invitationTitle: "Дорогі рідні та друзі!",
  invitationText1:
    "Кажуть, що найцінніші моменти життя потрібно ділити з найдорожчими людьми.",
  invitationText2:
    "Саме тому ми хочемо запросити вас на день, який стане початком нашої сімейної історії. Для нас буде великою радістю бачити вас поруч у цей особливий момент.",

  // Hero photo — couple holding hands
  heroPhoto: "https://images.unsplash.com/photo-1606216794079-73c19b15523d?w=1200&q=85",

  // Final section photo
  finalPhoto: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=85",

  // Timeline events
  timeline: [
    { time: "13:00", title: "Welcome zone",        side: "right" as const },
    { time: "14:00", title: "Церемонія кохання",   side: "left"  as const },
    { time: "15:30", title: "Банкет",               side: "right" as const },
    { time: "20:00", title: "Торт і солодкі миті", side: "left"  as const },
    { time: "22:00", title: "Завершення вечора",    side: "right" as const },
  ],

  // Dress code — palette colors shown as swatches + photos
  dresscodeText: "Ми будемо дуже вдячні, якщо ви підтримаєте атмосферу свята та оберете ваші вбрання у таких кольорах:",
  dresscodeColors: [
    { name: "Пудра",   color: "#e8d5c4" },
    { name: "Беж",     color: "#d4b896" },
    { name: "Крем",    color: "#f0e8d8" },
    { name: "Пісок",   color: "#c9aa88" },
    { name: "Мокко",   color: "#8b6f5e" },
  ],
  dresscodePhotos: [
    "https://images.unsplash.com/photo-1594938298603-c8148c4b4057?w=600&q=80",
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80",
    "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80",
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
    "https://images.unsplash.com/photo-1551803091-e20673f15770?w=600&q=80",
  ],

  // Wishes section
  wishesTitle: "Побажання",
  wishesText1: "Просимо вас не дарувати нам квіти, ми не встигнемо насолодитися їх красою.",
  wishesText2:
    "Приємним компліментом для нас буде, якщо ви замість квітів вирішите подарувати нам пляшку алкогольного напою з датою коли ми маємо її відкрити.",

  // RSVP
  rsvpTitle: "Анкета Гостя",
  rsvpDeadlineText: "Будь ласка, підтвердьте свою присутність до 01.08.2026",

  // ============================================================
  // MUSIC — Replace URL with your own audio file link
  // Recommended: Upload an MP3 to Google Drive and use direct link
  // Or use any royalty-free music URL
  // ============================================================
  musicUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
  musicTitle: "Весільна мелодія",
};
