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
      strategicMethodTitle: 'Стратегічний метод',
      strategicMethodText: 'Забезпечення ефективної експертної підтримки агровиробників та державних інституцій України у процесі євроінтеграції, впровадження ринкових реформ та розвитку сільських територій на основі передових міжнародних стандартів.'
    },

    hero: {
      badge: 'ASPire',
      title: 'ГО «Платформа агро рішень»',
      subtitle: 'Всебічна підтримка агровиробників, модернізації державних систем та сприяння успішній євроінтеграції України.',
      btnSupport: 'Потрібна допомога',
      btnDonate: 'Підтримати фонд',
      btnLearnMore: 'Про місію та нас',
      badgeTxt: 'Агропідприємств у<br>24 областях України'
    },

    stats: [
      { value: '19 000+', label: 'Агропідприємств у співпраці' },
      { value: '24', label: 'Областей України охоплено' },
      { value: 'Мінагрополітики України', label: 'Ключовий державний партнер' },
      { value: 'EU Standards', label: 'GlobalGAP, GAEP, GMP' }
    ],

    about: {
      badge: 'Про організацію',
      title: 'Хто ми та наші ключові переваги',
      desc: 'ГО «Платформа агро рішень» — це українська неприбуткова організація, заснована у 2025 році з метою стати надійним стратегічним партнером у розвитку українського агросектору, забезпеченні його сталого зростання та успішної євроінтеграції. Наш фундамент — багаторічний досвід реалізації різноманітних агропроєктів, налагоджена інфраструктура та довіра в громадах.',
      whoWeAreLabel: 'Хто ми',
      whoWeAreTitle: 'Стратегічний партнер агросектору',
      whoWeAreDesc: 'Наш фундамент — багаторічний досвід реалізації масштабних агропроєктів. Ми не починаємо з нуля: ми — команда експертів із налагодженою інфраструктурою та прямою співпрацею з державними інституціями.',
      advantagesLabel: 'Наші переваги',
      advantagesTitle: 'Чому обирають нас?',
      advantages: [
        {
          title: 'Масштаб та досвід',
          desc: 'Охоплюємо всі області України та працюємо з понад 19 000 агропідприємств.'
        },
        {
          title: 'Державна інтеграція',
          desc: 'Співпрацюємо з Мінагрополітики України у впровадженні реформ та цифрових систем.'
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
      competenciesLabel: 'Компетенції',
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
      ],
      btnLearnMore: 'Дізнатися більше'
    },

    directions: {
      badge: 'Ключові напрямки',
      title: 'Напрямки діяльності',
      desc: 'Фокусуємося на трьох ключових напрямках, які охоплюють увесь спектр потреб агросектору — від підтримки окремих виробників до державних реформ.',
      btnAll: 'Переглянути всі напрями',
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
      btnAll: 'Всі проєкти',
      items: [
        {
          id: 'p-active-1',
          title: '«Сприяння публічно-приватному діалогу між ОМС та агробізнесом»',
          category: 'Діючий проєкт (серпень 2025 – лютий 2026)',
          image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&q=80&w=800',
          desc: 'Мета проєкту: Сприяти запровадженню стійких механізмів публічно-приватного діалогу між органами місцевого самоврядування сільських територій та аграрним бізнесом. Діяльність базується на принципах партнерства, прозорості та інклюзивності задля сталого відновлення та розвитку громад у трьох пілотних областях України — Львівській, Харківській та Одеській.\n\n«Проєкт «Агро-діалог: розвиток партнерства між органами місцевого самоврядування та аграрним бізнесом для сталого відновлення громад» реалізується ГО «ПЛАТФОРМА АГРО РІШЕНЬ» в межах проєкту «Фенікс: Сила спільнот», що впроваджується Фондом Східна Європа за фінансової підтримки Європейського Союзу».',
          status: 'Діючий'
        },
        {
          id: 'p-dev-1',
          title: '«Інноваційні технології моніторингу ґрунтів (MRV)»',
          category: 'В розробці',
          image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=800',
          desc: 'Розробка технологій вимірювання, звітності та верифікації (MRV) для оцінки здоров\'я ґрунтів (вологоутримання, органічні речовини) та впровадження регенеративного землеробства.',
          status: 'В розробці'
        },
        {
          id: 'p-active-2',
          title: '«Євроінтеграція та аналітичний супровід агровиробників»',
          category: 'Діючий проєкт',
          image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800',
          desc: 'Консультаційна підтримка агропідприємств щодо адаптації до вимог та продуктів ринку Європейського Союзу, впровадження систем GlobalGAP та GAEP.',
          status: 'Діючий'
        }
      ]
    },

    contacts: {
      badge: 'Зв\'язатися з нами',
      title: 'Контакти',
      desc: 'Готові до співпраці? Наш досвід — це ваша впевненість у реалізації проєктів будь-якої складності. Напишіть або зателефонуйте нам.',
      pageTitle: 'Наші реквізити та контакти',
      pageDesc: 'Зв\'яжіться з нашими експертами для консультацій щодо євроінтеграції, впровадження реформ або міжнародного партнерства.',
      phoneLabel: 'Телефон гарячої лінії',
      phoneVal: '+380 67 505 5627, +380 50 5726990',
      emailLabel: 'Електронна пошта',
      emailVal: 'agrosplatform@gmail.com'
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
      orgDesc: 'Неприбуткова громадська організація, заснована у 2025 році для системної підтримки агровиробників, модернізації державних систем та забезпечення євроінтеграції України.',
      navTitle: 'Навігація',
      contactsTitle: 'Контакти',
      phoneLabel: 'Телефон:',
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
      strategicMethodTitle: 'Strategic Method',
      strategicMethodText: 'Providing effective expert support to agricultural producers and Ukrainian state institutions in the process of EU integration, implementation of market reforms, and rural development based on advanced international standards.'
    },

    hero: {
      badge: 'ASPire',
      title: 'NGO "Agro Solutions Platform"',
      subtitle: 'Comprehensive support for agricultural producers, modernization of state systems, and facilitating Ukraine\'s successful EU integration.',
      btnSupport: 'Need Assistance',
      btnDonate: 'Support Organization',
      btnLearnMore: 'Our Mission & About Us',
      badgeTxt: 'Partner Agro-Enterprises<br>across 24 regions of Ukraine'
    },

    stats: [
      { value: '19,000+', label: 'Partner Agro-Enterprises' },
      { value: '24', label: 'Regions of Ukraine Covered' },
      { value: 'Ministry of Agrarian Policy of Ukraine', label: 'Key State Institution Partner' },
      { value: 'EU Standards', label: 'GlobalGAP, GAEP, GMP' }
    ],

    about: {
      badge: 'About Organization',
      title: 'Who We Are & Key Advantages',
      desc: 'NGO "Agro Solutions Platform" is a Ukrainian non-profit organization established in 2025 as a reliable strategic partner for agricultural sector development, sustainable growth, and European integration. Our foundation rests on years of experience in agricultural project delivery, established infrastructure, and community trust.',
      whoWeAreLabel: 'Who We Are',
      whoWeAreTitle: 'Strategic Partner of the Agricultural Sector',
      whoWeAreDesc: 'Our foundation is built on years of delivering large-scale agricultural projects. We operate as a dedicated expert team with robust infrastructure and direct partnership with state institutions.',
      advantagesLabel: 'Our Advantages',
      advantagesTitle: 'Why Choose Us?',
      advantages: [
        {
          title: 'Scale & Reach',
          desc: 'We operate across all regions of Ukraine, collaborating with over 19,000 agricultural enterprises.'
        },
        {
          title: 'State Integration',
          desc: 'Key partner of the Ministry of Agrarian Policy of Ukraine, managing digital registries and implementing reforms.'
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
      competenciesLabel: 'Competencies',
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
      ],
      btnLearnMore: 'Learn More'
    },

    directions: {
      badge: 'Key Operational Spheres',
      title: 'Activity Directions',
      desc: 'We focus on three primary pillars covering the entire spectrum of agrarian sector needs — from local farmers to national policy reforms.',
      btnAll: 'View All Directions',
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
      btnAll: 'All Projects',
      items: [
        {
          id: 'p-active-1',
          title: '«Promoting Public-Private Dialogue between Municipalities & Agribusiness»',
          category: 'Active Project (Aug 2025 – Feb 2026)',
          image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&q=80&w=800',
          desc: 'Project goal: Promote the establishment of sustainable public-private dialogue mechanisms between rural local self-government bodies and agrarian business. Activities are based on principles of partnership, transparency, and inclusiveness for sustainable community recovery and development in three pilot regions of Ukraine — Lviv, Kharkiv, and Odesa.\n\n"The project \'Agro-dialogue: developing partnership between local self-government bodies and agrarian business for sustainable community recovery\' is implemented by NGO \'AGRO SOLUTIONS PLATFORM\' within the project \'Phoenix: Power of Communities\', implemented by East Europe Foundation with financial support from the European Union."',
          status: 'Active'
        },
        {
          id: 'p-dev-1',
          title: '«Innovative MRV Technologies for Soil Health»',
          category: 'In Development',
          image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=800',
          desc: 'Developing Measurement, Reporting, and Verification (MRV) tech for monitoring soil organic matter, moisture retention, and regenerative farming practices.',
          status: 'In Development'
        },
        {
          id: 'p-active-2',
          title: '«EU Integration & Analytical Support for Farmers»',
          category: 'Active Project',
          image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800',
          desc: 'Advisory support to agricultural enterprises on adaptation to EU market requirements, implementing GlobalGAP and GAEP systems.',
          status: 'Active'
        }
      ]
    },

    contacts: {
      badge: 'Get In Touch',
      title: 'Contacts',
      desc: 'Ready for cooperation? Our experience is your confidence in project success. Write or call us directly.',
      pageTitle: 'Our Details & Contacts',
      pageDesc: 'Contact our expert team for consultations on European integration, policy reforms, or international cooperation.',
      phoneLabel: 'Hotline Telephone',
      phoneVal: '+380 67 505 5627, +380 50 5726990',
      emailLabel: 'Direct Email',
      emailVal: 'agrosplatform@gmail.com'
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
      orgDesc: 'Non-profit non-governmental organization established in 2025 for systemic support of agricultural producers, state systems modernization, and facilitating Ukraine\'s EU integration.',
      navTitle: 'Navigation',
      contactsTitle: 'Contacts',
      phoneLabel: 'Phone:',
      rights: '© 2026 NGO "Agro Solutions Platform" (ASPire). All rights reserved.'
    }
  }
};
