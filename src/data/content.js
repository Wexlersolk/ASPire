/**
 * ASPire Bilingual Content Store (UA & EN)
 * Updated with official documentation from NGO "Agro Solutions Platform" (ГО «Платформа агро рішень»)
 */

export const contentData = {
  ua: {
    nav: [
      { id: 'about', label: 'Про нас', href: '/about' },
      { id: 'directions', label: 'Напрями діяльності', href: '/directions' },
      { id: 'projects', label: 'Проєкти', href: '/projects' },
      { id: 'contacts', label: 'Контакти', href: '/contacts' }
    ],

    mission: {
      badge: 'Місія ГО «Платформа агро рішень»',
      title: 'Наш Стратегічний Вектор та Місія',
      primaryText: '«Сприяння сталому розвитку аграрного сектору України шляхом інтеграції до європейських ринків, модернізації державних систем та впровадження інноваційних технологій, що забезпечують економічне зростання, соціальну інклюзію та продовольчу безпеку в умовах викликів часу».',
      variants: [
        {
          title: 'Фокус на експертизу та партнерство',
          text: '«Забезпечення ефективної експертної підтримки агровиробників та державних інституцій України у процесі євроінтеграції, впровадження ринкових реформ та розвитку сільських територій на основі передових міжнародних стандартів та успішного досвіду масштабних проєктів».'
        },
        {
          title: 'Лаконічний вектор',
          text: '«Всебічна підтримка модернізації українського агросектору, сприяння його успішній інтеграції до ЄС та забезпечення інклюзивного економічного розвитку сільських територій на засадах прозорості, інноваційності та високих міжнародних стандартів».'
        }
      ]
    },

    hero: {
      badge: 'ASPire',
      title: 'ГО «Платформа агро рішень»',
      subtitle: 'Всебічна підтримка агровиробників, модернізації державних систем та сприяння успішній євроінтеграції України.',
      btnSupport: 'Потрібна допомога',
      btnDonate: 'Підтримати фонд',
      btnLearnMore: 'Про місію та нас'
    },

    stats: [
      { value: '19 000+', label: 'Агропідприємств у співпраці' },
      { value: '24', label: 'Областей України охоплено' },
      { value: 'Мінагро', label: 'Ключовий державний партнер' },
      { value: 'EU Standards', label: 'GlobalGAP, GAEP, GMP' }
    ],

    about: {
      badge: 'Про організацію',
      title: 'Хто ми та наші ключові переваги',
      desc: 'ГО «Платформа агро рішень» — це українська неприбуткова організація, заснована у 2025 році з метою стати надійним стратегічним партнером у розвитку українського агросектору, забезпеченні його сталого зростання та успішної євроінтеграції. Наш фундамент — багаторічний досвід реалізації різноманітних агропроєктів, налагоджена інфраструктура та довіра в громадах.',
      advantagesTitle: 'Чому обирають нас?',
      advantages: [
        {
          title: 'Масштаб та досвід',
          desc: 'Охоплюємо всі області України та працюємо з понад 19 000 агропідприємств.'
        },
        {
          title: 'Державна інтеграція',
          desc: 'Співпрацюємо з Міністерством аграрної політики та продовольства України у впровадженні реформ та цифрових систем.'
        },
        {
          title: 'Експертиза євроінтеграції',
          desc: 'Забезпечуємо відповідність стандартам ЄС (GlobalGAP, GAEP, GMP) для українських експортерів.'
        },
        {
          title: 'Соціальна відповідальність',
          desc: 'Підтримуємо інклюзію, розвиток жіночого фермерства та програми реінтеграції ветеранів.'
        }
      ],
      competenciesTitle: 'Наші ключові компетенції',
      competencies: [
        'Розвиток агроланцюгів доданої вартості (від вирощування зернових, олійних, ягід до переробки)',
        'Політичні реформи та аналітика (супровід ринку землі, зрошення, аквакультури на основі даних)',
        'Діджиталізація (управління складними реєстрами, системами відстеження продукції)',
        'Комплексний супровід (відповідність вимогам щодо прозорості, антикорупційної політики та захисту даних)'
      ],
      points: [
        'Пряма співпраця з державними інституціями та громадами',
        'Досвід антикризового менеджменту в умовах воєнного часу',
        'Глибоке розуміння вимог та acquis Європейського Союзу',
        'Перевірені механізми для реалізації міжнародних проєктів'
      ]
    },

    directions: {
      badge: 'Ключові напрямки',
      title: 'Напрямки діяльності',
      desc: 'Фокусуємося на трьох ключових напрямках, які охоплюють увесь спектр потреб агросектору — від підтримки окремих виробників до державних реформ.',
      items: [
        {
          id: 'dir-1',
          title: '1. Розвиток агроланцюгів доданої вартості (Value Chain Development)',
          desc: 'Допомагаємо агропідприємствам ставати більш ефективними та прибутковими. Секторальна спеціалізація: зернові, олійні, картопля, ягоди, м\'ясо-молочний сектор, зберігання й переробка. Застосовуємо методологію системних змін (EMSMA).',
          icon: 'seedling'
        },
        {
          id: 'dir-2',
          title: '2. Політичні реформи та аналітика (Policy Reform & Research)',
          desc: 'Співпрацюємо з державними інституціями для створення прозорого та інвестиційно привабливого середовища. Практична реалізація змін у сферах ринку землі, зрошення, аквакультури та насінництва, діджиталізація реєстрів.',
          icon: 'droplet'
        },
        {
          id: 'dir-3',
          title: '3. Взаємодія громад і агробізнесу (Партнерство заради розвитку)',
          desc: 'Розвиваємо умови для діалогу між агропідприємствами та територіальними громадами. Залучення жителів до прийняття рішень, підтримка жіночого підприємництва, реінтеграція ветеранів та інфраструктурний синергізм.',
          icon: 'coins'
        }
      ]
    },

    projects: {
      badge: 'Програми та Ініціативи',
      title: 'Проєкти організації',
      desc: 'Практична допомога та стратегічні проєкти впроваджувані ГО «Платформа агро рішень».',
      items: [
        {
          id: 'p-active-1',
          title: '«Сприяння публічно-приватному діалогу між ОМС та агробізнесом»',
          category: 'Діючий проєкт (серпень 2025 – лютий 2026)',
          image: '/src/assets/community_farmers.jpg',
          desc: 'Запровадження стійких механізмів публічно-приватного діалогу між органами місцевого самоврядування та аграрним бізнесом у Львівській, Харківській та Одеській областях за підтримки Фонду «Східна Європа».',
          status: 'Діючий'
        },
        {
          id: 'p-dev-1',
          title: '«Інноваційні технології моніторингу ґрунтів (MRV)»',
          category: 'В розробці',
          image: '/src/assets/soil_testing_lab.jpg',
          desc: 'Розробка технологій вимірювання, звітності та верифікації (MRV) для оцінки здоров\'я ґрунтів (вологоутримання, органічні речовини) та впровадження регенеративного землеробства.',
          status: 'В розробці'
        },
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
        }
      ]
    },

    contacts: {
      badge: 'Зв\'язатися з нами',
      title: 'Контакти',
      desc: 'Готові до співпраці? Наш досвід — це ваша впевненість у реалізації проєктів будь-якої складності. Напишіть нам або завітайте до офісу.',
      phoneLabel: 'Телефон гарячої лінії',
      phoneVal: '+380 67 505 5627, +380 50 5726990',
      emailLabel: 'Електронна пошта',
      emailVal: 'agrosplatform@gmail.com',
      addressLabel: 'Адреса офісу',
      addressVal: 'м. Київ, вул. Аграрна 14',
      formNameLabel: 'Ваше ім’я або назва господарства / організації',
      formNamePlaceholder: 'Іван Петренко',
      formPhoneLabel: 'Номер телефону',
      formPhonePlaceholder: '+380 50 123 45 67',
      formMsgLabel: 'Повідомлення / Суть звернення',
      formMsgPlaceholder: 'Опишіть ваше запитання або пропозицію співпраці...',
      btnSubmit: 'Надіслати повідомлення'
    },

    modal: {
      title: 'Підтримати ГО «Платформа агро рішень»',
      desc: 'Ваш внесок спрямовується на допомогу агровиробникам та розвиток сільських громад України.',
      amountLabel: 'Сума благодійного внеску (грн)',
      nameLabel: 'ПІБ або Назва благодійника',
      namePlaceholder: 'Добродій',
      btnConfirm: 'Здійснити внесок ➔'
    },

    footer: {
      rights: '© 2026 ГО «Платформа агро рішень» (ASPire). Всі права захищено.'
    }
  },

  en: {
    nav: [
      { id: 'about', label: 'About Us', href: '/about' },
      { id: 'directions', label: 'Activity Directions', href: '/directions' },
      { id: 'projects', label: 'Projects', href: '/projects' },
      { id: 'contacts', label: 'Contacts', href: '/contacts' }
    ],

    mission: {
      badge: 'Mission of NGO "Agro Solutions Platform"',
      title: 'Our Strategic Vector & Mission',
      primaryText: '"Promoting the sustainable development of Ukraine\'s agricultural sector through integration into European markets, modernization of state systems, and implementation of innovative technologies that ensure economic growth, social inclusion, and food security under current challenges."',
      variants: [
        {
          title: 'Expertise & Partnership Focus',
          text: '"Providing effective expert support to agricultural producers and Ukrainian state institutions in the process of EU integration, implementation of market reforms, and rural development based on advanced international standards."'
        },
        {
          title: 'Concise Vector',
          text: '"Comprehensive support for modernizing Ukraine\'s agricultural sector, promoting its successful integration into the EU, and ensuring inclusive economic development of rural areas on principles of transparency and innovation."'
        }
      ]
    },

    hero: {
      badge: 'ASPire',
      title: 'NGO "Agro Solutions Platform"',
      subtitle: 'Comprehensive support for agricultural producers, modernization of state systems, and facilitating Ukraine\'s successful EU integration.',
      btnSupport: 'Need Assistance',
      btnDonate: 'Support Organization',
      btnLearnMore: 'Our Mission & About Us'
    },

    stats: [
      { value: '19,000+', label: 'Partner Agro-Enterprises' },
      { value: '24', label: 'Regions of Ukraine Covered' },
      { value: 'MinAgri', label: 'Key State Institution Partner' },
      { value: 'EU Standards', label: 'GlobalGAP, GAEP, GMP' }
    ],

    about: {
      badge: 'About Organization',
      title: 'Who We Are & Key Advantages',
      desc: 'NGO "Agro Solutions Platform" is a Ukrainian non-profit organization established in 2025 as a reliable strategic partner for agricultural sector development, sustainable growth, and European integration. Our foundation rests on years of experience in agricultural project delivery, established infrastructure, and community trust.',
      advantagesTitle: 'Why Choose Us?',
      advantages: [
        {
          title: 'Scale & Reach',
          desc: 'We operate across all regions of Ukraine, collaborating with over 19,000 agricultural enterprises.'
        },
        {
          title: 'State Integration',
          desc: 'Key partner of the Ministry of Agrarian Policy and Food of Ukraine, managing digital registries and implementing reforms.'
        },
        {
          title: 'EU Integration Expertise',
          desc: 'Ensuring compliance with EU standards (GlobalGAP, GAEP, GMP) for Ukrainian exporters.'
        },
        {
          title: 'Social Responsibility',
          desc: 'Active support for social inclusion, women in agriculture, and veteran reintegration programs.'
        }
      ],
      competenciesTitle: 'Our Core Competencies',
      competencies: [
        'Value Chain Development (from crop cultivation and berries to processing and storage)',
        'Policy Reform & Analytics (data-driven land market, irrigation, and aquaculture reforms)',
        'Digitalization (managing complex state registries and product traceability platforms)',
        'Comprehensive Compliance (transparency, anti-corruption policy, and data protection)'
      ],
      points: [
        'Direct cooperation with state institutions and local communities',
        'Proven crisis management experience in wartime conditions',
        'Deep understanding of European Union acquis and standards',
        'Turnkey mechanisms for executing international aid projects'
      ]
    },

    directions: {
      badge: 'Key Operational Spheres',
      title: 'Activity Directions',
      desc: 'We focus on three primary pillars covering the entire spectrum of agrarian sector needs — from local farmers to national policy reforms.',
      items: [
        {
          id: 'dir-1',
          title: '1. Value Chain Development',
          desc: 'Helping agricultural enterprises become more efficient and profitable. Sector specialization: grains, oilseeds, potatoes, berries, dairy/meat, storage, and processing. Powered by Market Systems Development (EMSMA).',
          icon: 'seedling'
        },
        {
          id: 'dir-2',
          title: '2. Policy Reform & Research',
          desc: 'Partnering with state institutions to create a transparent, predictable investment environment. Implementation of land market, irrigation, aquaculture, seed sector reforms, and digital registries.',
          icon: 'droplet'
        },
        {
          id: 'dir-3',
          title: '3. Community & Agribusiness Partnership',
          desc: 'Fostering effective dialogue and shared economic growth between farms and local territorial communities. Inclusive governance, female entrepreneurship, veteran reintegration, and infrastructure synergy.',
          icon: 'coins'
        }
      ]
    },

    projects: {
      badge: 'Programs & Initiatives',
      title: 'Organization Projects',
      desc: 'Practical field operations and strategic initiatives implemented by NGO "Agro Solutions Platform".',
      items: [
        {
          id: 'p-active-1',
          title: '«Promoting Public-Private Dialogue between Municipalities & Agribusiness»',
          category: 'Active Project (Aug 2025 – Feb 2026)',
          image: '/src/assets/community_farmers.jpg',
          desc: 'Establishing sustainable public-private dialogue mechanisms between rural local governments and agribusiness in Lviv, Kharkiv, and Odesa regions, supported by the East Europe Foundation.',
          status: 'Active'
        },
        {
          id: 'p-dev-1',
          title: '«Innovative MRV Technologies for Soil Health»',
          category: 'In Development',
          image: '/src/assets/soil_testing_lab.jpg',
          desc: 'Developing Measurement, Reporting, and Verification (MRV) tech for monitoring soil organic matter, moisture retention, and regenerative farming practices.',
          status: 'In Development'
        },
        {
          id: 'p-1',
          title: '«Spring Sowing 2026: Crop Rescue»',
          category: 'Humanitarian Relief',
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
        }
      ]
    },

    contacts: {
      badge: 'Get In Touch',
      title: 'Contacts',
      desc: 'Ready for cooperation? Our experience is your confidence in project success. Write to us or visit our headquarters.',
      phoneLabel: 'Hotline Telephone',
      phoneVal: '+380 67 505 5627, +380 50 5726990',
      emailLabel: 'Direct Email',
      emailVal: 'agrosplatform@gmail.com',
      addressLabel: 'Headquarters Address',
      addressVal: 'Kyiv, Agrarna St. 14',
      formNameLabel: 'Your Name or Farm/Organization Name',
      formNamePlaceholder: 'John Doe',
      formPhoneLabel: 'Phone Number',
      formPhonePlaceholder: '+380 50 123 45 67',
      formMsgLabel: 'Message / Inquiry Details',
      formMsgPlaceholder: 'Describe your request or partnership proposal...',
      btnSubmit: 'Send Message'
    },

    modal: {
      title: 'Support NGO "Agro Solutions Platform"',
      desc: 'Your contribution empowers agricultural producers and rural communities across Ukraine.',
      amountLabel: 'Contribution Amount (UAH)',
      nameLabel: 'Donor Name / Organization',
      namePlaceholder: 'Jane Doe',
      btnConfirm: 'Complete Contribution ➔'
    },

    footer: {
      rights: '© 2026 NGO "Agro Solutions Platform" (ASPire). All rights reserved.'
    }
  }
};
