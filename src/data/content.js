/**
 * ASPire Bilingual Content Store (UA & EN)
 */

export const contentData = {
  ua: {
    nav: [
      { id: 'about', label: 'Про нас', href: '#about' },
      { id: 'directions', label: 'Напрями діяльності', href: '#directions' },
      { id: 'projects', label: 'Проєкти', href: '#projects' },
      { id: 'contacts', label: 'Контакти', href: '#contacts' }
    ],

    hero: {
      badge: 'Агро Платформа ASPire',
      title: 'Підтримка аграріїв та розвиток сільських громад України',
      subtitle: 'Благодійний фонд «ASPire» об’єднує фермерів, агрономів та міжнародних партнерів для гуманітарної допомоги насінням, відновлення зрошення та захисту продовольчої безпеки.',
      btnSupport: 'Потрібна допомога',
      btnDonate: 'Підтримати фонд',
      btnLearnMore: 'Про нас'
    },

    stats: [
      { value: '45 000+', label: 'Фермерів отримали допомогу' },
      { value: '120+', label: 'Відновлених систем зрошення' },
      { value: '850+ т', label: 'Насіннєвого фонду передано' },
      { value: '18 млн грн', label: 'Грантів для малого агробізнесу' }
    ],

    about: {
      badge: 'Про організацію',
      title: 'Хто ми та за що боремося',
      desc: '«ASPire» (Agro Solutions Platform) — неприбуткова організація, заснована для системної допомоги фермерським господарствам України. Ми надаємо ресурси, консультації та обладнання для збереження стабільності аграрного сектору.',
      points: [
        'Пряма адресна допомога малим господарствам',
        'Прозоре використання кожного благодійного внеску',
        'Впровадження енергоефективного та точного землеробства',
        'Партнерство з міжнародними донорськими організаціями'
      ]
    },

    directions: {
      badge: 'Наші пріоритети',
      title: 'Напрями діяльності',
      desc: 'Ключові сфери роботи фонду «ASPire» для стабілізації та розвитку сільського господарства.',
      items: [
        {
          id: 'dir-1',
          title: 'Гуманітарна агро-допомога',
          desc: 'Забезпечення фермерів сертифікованим насінням, добривами, засобами захисту рослин та паливом для посівних робіт.',
          icon: 'seedling'
        },
        {
          id: 'dir-2',
          title: 'Відновлення зрошення та енергетики',
          desc: 'Встановлення сонячних насосних станцій, крапельного зрошення та відновлення пошкоджених мереж водопостачання.',
          icon: 'droplet'
        },
        {
          id: 'dir-3',
          title: 'Гранти та мікрофінансування',
          desc: 'Фінансова підтримка малого агробізнесу, гранти на купівлю обладнання та відновлення фермерських господарств.',
          icon: 'coins'
        },
        {
          id: 'dir-4',
          title: 'Екологічне відновлення ґрунтів',
          desc: 'Лабораторний аналіз ґрунтів, рекультивація виснажених земель та допомога у застосуванні відновлювального землеробства.',
          icon: 'shield'
        }
      ]
    },

    projects: {
      badge: 'Діючі програми',
      title: 'Проєкти фонду',
      desc: 'Практична допомога на місцях: реалізовані ініціативи та поточні операційні завдання.',
      items: [
        {
          id: 'p-1',
          title: '«Посівна 2026: Порятунок врожаю»',
          category: 'Гуманітарна допомога',
          image: '/src/assets/community_farmers.jpg',
          desc: 'Доставка 500 тонн якісного насіння пшениці та овочевих культур малим фермерам у постраждалих регіонах.',
          status: 'У процесі'
        },
        {
          id: 'p-2',
          title: '«Сонячне зрошення для громад»',
          category: 'Енергонезалежність',
          image: '/src/assets/irrigation_solar.jpg',
          desc: 'Монтаж 40 автономних сонячних станцій для автоматизованого крапельного поливу полів південних областей.',
          status: 'Завершено II етап'
        },
        {
          id: 'p-3',
          title: '«Моніторинг ґрунтів та підтримка агрономів»',
          category: 'Інновації',
          image: '/src/assets/soil_testing_lab.jpg',
          desc: 'Безкоштовне проведення експрес-аналізів ґрунту для 1 500 фермерів із видачею рекомендацій щодо удобрення.',
          status: 'Діючий'
        }
      ]
    },

    contacts: {
      badge: 'Зв\'язатися з нами',
      title: 'Контакти',
      desc: 'Маєте запитання, потребуєте допомоги або бажаєте стати партнером фонду? Напишіть нам або завітайте до офісу.',
      phoneLabel: 'Телефон гарячої лінії',
      phoneVal: '+380 (44) 555-01-99',
      emailLabel: 'Електронна пошта',
      emailVal: 'info@aspire-foundation.org',
      addressLabel: 'Адреса офісу',
      addressVal: 'м. Київ, вул. Аграрна 14',
      formNameLabel: 'Ваше ім’я або назва господарства',
      formNamePlaceholder: 'Іван Петренко',
      formPhoneLabel: 'Номер телефону',
      formPhonePlaceholder: '+380 50 123 45 67',
      formMsgLabel: 'Повідомлення / Суть звернення',
      formMsgPlaceholder: 'Опишіть ваше запитання або необхідну допомогу...',
      btnSubmit: 'Надіслати повідомлення'
    },

    modal: {
      title: 'Підтримати фонд «ASPire»',
      desc: 'Ваш внесок спрямовується на допомогу малим фермерським господарствам України.',
      amountLabel: 'Сума благодійного внеску (грн)',
      nameLabel: 'ПІБ або Назва благодійника',
      namePlaceholder: 'Добродій',
      btnConfirm: 'Здійснити внесок ➔'
    },

    footer: {
      rights: '© 2026 Благодійний фонд «ASPire». Всі права захищено.'
    }
  },

  en: {
    nav: [
      { id: 'about', label: 'About Us', href: '#about' },
      { id: 'directions', label: 'Activity Directions', href: '#directions' },
      { id: 'projects', label: 'Projects', href: '#projects' },
      { id: 'contacts', label: 'Contacts', href: '#contacts' }
    ],

    hero: {
      badge: 'ASPire Agro Platform',
      title: 'Supporting Farmers & Rural Communities of Ukraine',
      subtitle: 'ASPire Foundation unites farmers, agronomists, and international partners to deliver emergency seed assistance, irrigation rehabilitation, and food security.',
      btnSupport: 'Need Assistance',
      btnDonate: 'Support Foundation',
      btnLearnMore: 'About Us'
    },

    stats: [
      { value: '45,000+', label: 'Farmers Supported' },
      { value: '120+', label: 'Irrigation Systems Restored' },
      { value: '850+ tons', label: 'Certified Seeds Delivered' },
      { value: '18M UAH', label: 'Smallholder Grants Awarded' }
    ],

    about: {
      badge: 'About Organization',
      title: 'Who We Are & What We Stand For',
      desc: 'ASPire (Agro Solutions Platform) is a non-profit organization dedicated to empowering Ukrainian farmers. We deliver direct field aid, technical tools, and infrastructure support.',
      points: [
        'Direct targeted aid to family farms and smallholders',
        'Transparent tracking of every charitable contribution',
        'Deployment of precision farming and energy-efficient irrigation',
        'Strategic partnership with international donor agencies'
      ]
    },

    directions: {
      badge: 'Our Priorities',
      title: 'Activity Directions',
      desc: 'Core operational spheres of ASPire Foundation focused on rural stabilization and agricultural growth.',
      items: [
        {
          id: 'dir-1',
          title: 'Humanitarian Agro-Relief',
          desc: 'Delivering certified seeds, fertilizers, crop protection kits, and fuel for sowing operations.',
          icon: 'seedling'
        },
        {
          id: 'dir-2',
          title: 'Irrigation & Clean Energy',
          desc: 'Installing autonomous solar water pumping stations, drip networks, and restoring damaged water infrastructure.',
          icon: 'droplet'
        },
        {
          id: 'dir-3',
          title: 'Grants & Micro-Financing',
          desc: 'Providing direct financial support and equipment micro-grants for farm rehabilitation.',
          icon: 'coins'
        },
        {
          id: 'dir-4',
          title: 'Regenerative Soil Restoration',
          desc: 'Conducting rapid soil diagnostic testing, land recultivation, and regenerative soil practices.',
          icon: 'shield'
        }
      ]
    },

    projects: {
      badge: 'Active Programs',
      title: 'Foundation Projects',
      desc: 'Practical field operations: completed initiatives and ongoing agricultural relief programs.',
      items: [
        {
          id: 'p-1',
          title: '«Spring Sowing 2026: Crop Rescue»',
          category: 'Humanitarian Aid',
          image: '/src/assets/community_farmers.jpg',
          desc: 'Delivering 500 tons of high-grade wheat and vegetable seeds to smallholders in affected regions.',
          status: 'In Progress'
        },
        {
          id: 'p-2',
          title: '«Solar Irrigation Microgrids»',
          category: 'Clean Energy',
          image: '/src/assets/irrigation_solar.jpg',
          desc: 'Installing 40 off-grid solar pumping hubs for automated drip irrigation across southern fields.',
          status: 'Phase II Complete'
        },
        {
          id: 'p-3',
          title: '«Soil Diagnostics & Agronomy Support»',
          category: 'Innovation',
          image: '/src/assets/soil_testing_lab.jpg',
          desc: 'Providing free mobile soil lab testing and field nutrition advisory for 1,500 farmers.',
          status: 'Active'
        }
      ]
    },

    contacts: {
      badge: 'Get In Touch',
      title: 'Contacts',
      desc: 'Have questions, need agricultural assistance, or want to partner with ASPire Foundation? Contact our team.',
      phoneLabel: 'Hotline Telephone',
      phoneVal: '+380 (44) 555-01-99',
      emailLabel: 'Direct Email',
      emailVal: 'info@aspire-foundation.org',
      addressLabel: 'Headquarters Address',
      addressVal: 'Kyiv, Agrarna St. 14',
      formNameLabel: 'Your Name or Farm Name',
      formNamePlaceholder: 'John Doe',
      formPhoneLabel: 'Phone Number',
      formPhonePlaceholder: '+380 50 123 45 67',
      formMsgLabel: 'Message / Inquiry Details',
      formMsgPlaceholder: 'Describe your request or assistance needed...',
      btnSubmit: 'Send Message'
    },

    modal: {
      title: 'Support ASPire Foundation',
      desc: 'Your contribution directly empowers smallholder farming families across Ukraine.',
      amountLabel: 'Donation Amount (UAH)',
      nameLabel: 'Donor Name / Organization',
      namePlaceholder: 'Jane Doe',
      btnConfirm: 'Complete Contribution ➔'
    },

    footer: {
      rights: '© 2026 ASPire Foundation. All rights reserved.'
    }
  }
};
