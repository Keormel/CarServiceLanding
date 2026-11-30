export const locales = [
  { code: "ro", label: "RO", name: "Română", htmlLang: "ro-MD" },
  { code: "ru", label: "RU", name: "Русский", htmlLang: "ru-MD" },
  { code: "en", label: "EN", name: "English", htmlLang: "en-MD" }
] as const;

export type Locale = (typeof locales)[number]["code"];

export const defaultLocale: Locale = "ru";

export const dictionaries = {
  ro: {
    seo: {
      title: "Aleks-Blitz — service auto în Drochia",
      description:
        "Service auto în Drochia: diagnosticare, motor, suspensie, frâne, electrică și reparația cutiei de viteze manuale. Garanție 6 luni."
    },
    nav: [
      { href: "#services", label: "Servicii" },
      { href: "#gallery", label: "Galerie" },
      { href: "#faq", label: "Întrebări" },
      { href: "#contact", label: "Contacte" }
    ],
    header: {
      homeLabel: "Aleks-Blitz pagina principală",
      menuLabel: "Meniu principal",
      mobileMenuLabel: "Meniu mobil",
      callAria: "Sună la",
      call: "Sună",
      openMenu: "Deschide meniul",
      closeMenu: "Închide meniul"
    },
    hero: {
      stats: [
        { value: "10+", label: "ani experiență" },
        { value: "6 luni", label: "garanție la lucrări" },
        { value: "40–60", label: "minute diagnosticare" },
        { value: "Lun–Sâm", label: "09:00–19:00" },
        { value: "7", label: "tipuri de lucrări" },
        { value: "0", label: "costuri ascunse" }
      ],
      imageAlt: "Atelier auto cu automobil pe elevator",
      badge: "Service auto în Drochia",
      title: "Reparații auto în Drochia",
      text: "Diagnosticare și reparații la preț corect. Garanție 6 luni. Programare doar prin telefon.",
      call: "Sună"
    },
    services: {
      eyebrow: "Servicii",
      title: "Ce facem",
      items: [
        { title: "Diagnosticare", description: "Verificare computerizată și inspecție." },
        { title: "Schimb ulei", description: "Ulei și filtre." },
        { title: "Frâne", description: "Plăcuțe, discuri, lichid de frână." },
        { title: "Suspensie", description: "Amortizoare, brațe, bucșe." },
        { title: "Electrică auto", description: "Senzori, cablaj, erori." },
        { title: "Motor", description: "Mentenanță și reparații." },
        { title: "Cutie de viteze manuală", description: "Reparația cutiei de viteze manuale." }
      ]
    },
    whyUs: {
      eyebrow: "De ce noi",
      title: "Simplu și corect",
      items: [
        { title: "Peste 10 ani experiență", text: "Lucrăm cu majoritatea mărcilor." },
        { title: "Garanție 6 luni", text: "Pentru lucrări și piesele montate." },
        { title: "Preț corect", text: "Spunem prețul înainte de lucrări." }
      ]
    },
    gallery: {
      eyebrow: "Galerie",
      title: "Atelierul nostru",
      photoAlt: "Fotografie din service-ul Aleks-Blitz",
      open: "Mărește fotografia",
      close: "Închide",
      previous: "Fotografia precedentă",
      next: "Fotografia următoare"
    },
    faq: {
      title: "Întrebări frecvente",
      items: [
        {
          question: "Cum mă programez?",
          answer: "Doar prin telefon. Sună-ne și stabilim o oră comodă."
        },
        {
          question: "Cât durează diagnosticarea?",
          answer: "De obicei 40-60 de minute."
        },
        {
          question: "Spuneți prețul înainte de reparație?",
          answer: "Da. După diagnosticare spunem prețul și începem doar după acordul tău."
        },
        {
          question: "Ce garanție oferiți?",
          answer: "Garanție 6 luni pentru lucrări și piesele montate."
        },
        {
          question: "Pot veni cu piesele mele?",
          answer: "Da. În acest caz garanția pentru piesă rămâne la vânzător."
        }
      ]
    },
    contact: {
      eyebrow: "Contacte",
      title: "Programare prin telefon",
      text: "Sună-ne și stabilim o oră comodă pentru vizită.",
      call: "Sună",
      labels: {
        address: "Adresă",
        phone: "Telefon",
        email: "Email",
        hours: "Program"
      },
      mapTitle: "Aleks-Blitz pe hartă",
      openMap: "Deschide în Google Maps",
      route: "Traseu"
    },
    footer: {
      text: "Service auto în Drochia. Garanție 6 luni.",
      menuLabel: "Meniu footer",
      rights: "Toate drepturile rezervate."
    },
    ui: {
      loader: "Se încarcă",
      callLabel: "Sună la Aleks-Blitz",
      scrollTop: "Sus",
      languageLabel: "Alege limba"
    }
  },
  ru: {
    seo: {
      title: "Aleks-Blitz — автосервис в Дрокии",
      description:
        "Автосервис в Дрокии: диагностика, двигатель, подвеска, тормоза, электрика и ремонт механической КПП. Гарантия 6 месяцев."
    },
    nav: [
      { href: "#services", label: "Услуги" },
      { href: "#gallery", label: "Галерея" },
      { href: "#faq", label: "Вопросы" },
      { href: "#contact", label: "Контакты" }
    ],
    header: {
      homeLabel: "Aleks-Blitz на главную",
      menuLabel: "Основное меню",
      mobileMenuLabel: "Мобильное меню",
      callAria: "Позвонить",
      call: "Позвонить",
      openMenu: "Открыть меню",
      closeMenu: "Закрыть меню"
    },
    hero: {
      stats: [
        { value: "10+", label: "лет опыта" },
        { value: "6 мес.", label: "гарантия на работы" },
        { value: "40–60", label: "минут диагностика" },
        { value: "Пн–Сб", label: "09:00–19:00" },
        { value: "7", label: "направлений ремонта" },
        { value: "0", label: "скрытых доплат" }
      ],
      imageAlt: "Автомастерская с автомобилем на подъемнике",
      badge: "Автосервис в Дрокии",
      title: "Ремонт автомобилей в Дрокии",
      text: "Диагностика и ремонт по честной цене. Гарантия 6 месяцев. Запись только по телефону.",
      call: "Позвонить"
    },
    services: {
      eyebrow: "Услуги",
      title: "Что мы делаем",
      items: [
        { title: "Диагностика", description: "Компьютерная проверка и осмотр." },
        { title: "Замена масла", description: "Масло и фильтры." },
        { title: "Тормоза", description: "Колодки, диски, тормозная жидкость." },
        { title: "Подвеска", description: "Амортизаторы, рычаги, сайлентблоки." },
        { title: "Электрика", description: "Датчики, проводка, ошибки." },
        { title: "Двигатель", description: "Обслуживание и ремонт." },
        { title: "Ремонт механической КПП", description: "Ремонт обычной (механической) коробки передач." }
      ]
    },
    whyUs: {
      eyebrow: "Почему мы",
      title: "Просто и честно",
      items: [
        { title: "Более 10 лет опыта", text: "Работаем с большинством марок." },
        { title: "Гарантия 6 месяцев", text: "На работы и установленные детали." },
        { title: "Честная цена", text: "Называем цену до начала работ." }
      ]
    },
    gallery: {
      eyebrow: "Галерея",
      title: "Наша мастерская",
      photoAlt: "Фото автосервиса Aleks-Blitz",
      open: "Увеличить фото",
      close: "Закрыть",
      previous: "Предыдущее фото",
      next: "Следующее фото"
    },
    faq: {
      title: "Частые вопросы",
      items: [
        {
          question: "Как записаться?",
          answer: "Только по телефону. Позвоните нам, и мы договоримся об удобном времени."
        },
        {
          question: "Сколько длится диагностика?",
          answer: "Обычно 40-60 минут."
        },
        {
          question: "Вы называете цену до ремонта?",
          answer: "Да. После диагностики называем цену и начинаем только после вашего согласия."
        },
        {
          question: "Какая гарантия?",
          answer: "Гарантия 6 месяцев на работы и установленные детали."
        },
        {
          question: "Можно приехать со своими запчастями?",
          answer: "Да. В этом случае гарантия на саму деталь остается у продавца."
        }
      ]
    },
    contact: {
      eyebrow: "Контакты",
      title: "Запись по телефону",
      text: "Позвоните нам, и мы договоримся об удобном времени.",
      call: "Позвонить",
      labels: {
        address: "Адрес",
        phone: "Телефон",
        email: "Email",
        hours: "Часы работы"
      },
      mapTitle: "Aleks-Blitz на карте",
      openMap: "Открыть в Google Maps",
      route: "Маршрут"
    },
    footer: {
      text: "Автосервис в Дрокии. Гарантия 6 месяцев.",
      menuLabel: "Меню в футере",
      rights: "Все права защищены."
    },
    ui: {
      loader: "Загрузка",
      callLabel: "Позвонить в Aleks-Blitz",
      scrollTop: "Наверх",
      languageLabel: "Выберите язык"
    }
  },
  en: {
    seo: {
      title: "Aleks-Blitz — car service in Drochia",
      description:
        "Car service in Drochia: diagnostics, engine, suspension, brakes, electrics and manual gearbox repair. 6-month warranty."
    },
    nav: [
      { href: "#services", label: "Services" },
      { href: "#gallery", label: "Gallery" },
      { href: "#faq", label: "FAQ" },
      { href: "#contact", label: "Contact" }
    ],
    header: {
      homeLabel: "Aleks-Blitz home",
      menuLabel: "Main menu",
      mobileMenuLabel: "Mobile menu",
      callAria: "Call",
      call: "Call",
      openMenu: "Open menu",
      closeMenu: "Close menu"
    },
    hero: {
      stats: [
        { value: "10+", label: "years experience" },
        { value: "6 mo.", label: "labor warranty" },
        { value: "40–60", label: "min diagnostics" },
        { value: "Mon–Sat", label: "09:00–19:00" },
        { value: "7", label: "service areas" },
        { value: "0", label: "hidden fees" }
      ],
      imageAlt: "Auto workshop with a car on a lift",
      badge: "Car service in Drochia",
      title: "Car repair in Drochia",
      text: "Diagnostics and repairs at a fair price. 6-month warranty. Booking by phone only.",
      call: "Call"
    },
    services: {
      eyebrow: "Services",
      title: "What we do",
      items: [
        { title: "Diagnostics", description: "Computer scan and inspection." },
        { title: "Oil change", description: "Oil and filters." },
        { title: "Brakes", description: "Pads, discs, brake fluid." },
        { title: "Suspension", description: "Shocks, control arms, bushings." },
        { title: "Auto electrics", description: "Sensors, wiring, error codes." },
        { title: "Engine", description: "Maintenance and repair." },
        { title: "Manual gearbox", description: "Manual transmission repair." }
      ]
    },
    whyUs: {
      eyebrow: "Why us",
      title: "Simple and honest",
      items: [
        { title: "Over 10 years experience", text: "We work with most car brands." },
        { title: "6-month warranty", text: "On labor and installed parts." },
        { title: "Fair price", text: "We tell you the price before we start." }
      ]
    },
    gallery: {
      eyebrow: "Gallery",
      title: "Our workshop",
      photoAlt: "Photo of the Aleks-Blitz car service",
      open: "Enlarge photo",
      close: "Close",
      previous: "Previous photo",
      next: "Next photo"
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        {
          question: "How do I book?",
          answer: "By phone only. Call us and we will agree on a convenient time."
        },
        {
          question: "How long does diagnostics take?",
          answer: "Usually 40-60 minutes."
        },
        {
          question: "Do you tell the price before the repair?",
          answer: "Yes. After diagnostics we tell you the price and start only after your approval."
        },
        {
          question: "What warranty do you give?",
          answer: "6-month warranty on labor and installed parts."
        },
        {
          question: "Can I bring my own parts?",
          answer: "Yes. In that case the warranty on the part itself stays with the seller."
        }
      ]
    },
    contact: {
      eyebrow: "Contact",
      title: "Book by phone",
      text: "Call us and we will agree on a convenient time.",
      call: "Call",
      labels: {
        address: "Address",
        phone: "Phone",
        email: "Email",
        hours: "Hours"
      },
      mapTitle: "Aleks-Blitz on the map",
      openMap: "Open in Google Maps",
      route: "Directions"
    },
    footer: {
      text: "Car service in Drochia. 6-month warranty.",
      menuLabel: "Footer menu",
      rights: "All rights reserved."
    },
    ui: {
      loader: "Loading",
      callLabel: "Call Aleks-Blitz",
      scrollTop: "Back to top",
      languageLabel: "Choose language"
    }
  }
} as const;

export type Dictionary = (typeof dictionaries)[Locale];

export function getLocaleMeta(locale: Locale) {
  return locales.find((item) => item.code === locale) ?? locales[0];
}
