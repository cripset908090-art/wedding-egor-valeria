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
  heroPhoto: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100117646/ab25a139-8101-4e.jpg",

  // Final section photo
  finalPhoto: "https://grazia-prod.oss-ap-southeast-1.aliyuncs.com/resources/uid_100117646/4bbabb2b-be00-4d.jpg",

  // Timeline events
  timeline: [
    { time: "13:00", title: "Welcome zone",        side: "right" as const },
    { time: "14:00", title: "Банкет",               side: "left"  as const },
    { time: "20:00", title: "Торт і солодкі миті", side: "right" as const },
    { time: "22:00", title: "Завершення вечора",    side: "left"  as const },
  ],

  // Dress code — palette colors shown as swatches + photos
  dresscodeText: "Ми будемо вдячні, якщо ви підтримаєте атмосферу свята та оберете ваші вбрання у таких кольорах:",
  dresscodeColors: [
    { name: "Темний",  color: "#3C281D" },
    { name: "Коричн.", color: "#5E3C30" },
    { name: "Теракот", color: "#8D6A56" },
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
  musicUrl: "https://cs1.mp3.pm/download/201157700/L2Y4ZDhqbG5ycjM5Z0VBbmhEa21KdWVWOWxiWm5JdE9aODhzMXFrUkNYdmdic2JOY1ZXcFE2cXJvK1pTL0tiL1BqRXJ6N1BvRncrQlNFMC9qQVJqcVJ4cDRYNUZ0dktseDlMVEJqbEM0TjNiTGdRNVZvbFYzRHFFY0JmQytubHU/lana_del_ray_-_say_yes_to_heaven_(mp3.pm).mp3",
  musicTitle: "Lana Del Rey — Say Yes To Heaven",
};
