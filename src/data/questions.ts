import type { SurveyQuestion } from '@/types/survey';

/**
 * ARCHIVO DE CONFIGURACIÓN DEL CUESTIONARIO (15 PREGUNTAS DE PRUEBA)
 * -------------------------------------------------------------------
 * Para sustituir estas preguntas por tu cuestionario definitivo:
 * 1. Mantén los identificadores `q01` a `q15` (o añade/quita manteniendo el formato).
 * 2. En preguntas `single_choice` y `multiple_choice`, usa códigos estandarizados en
 *    `options` (ej. `opt_1`, `daily`, etc.) para que en Firestore y CSV se guarden
 *    siempre los mismos códigos independientemente del idioma elegido.
 * 3. Traduce `text`, `helper` y `options` a los 7 idiomas: es, ca, ar, ro, zh, en, fr.
 */
export const SURVEY_QUESTIONS: SurveyQuestion[] = [
  {
    id: 'q01',
    type: 'likert',
    required: true,
    icon: 'school',
    min: 1,
    max: 5,
    translations: {
      es: {
        text: 'Me siento a gusto y bienvenido/a en este centro educativo.',
        helper: 'Valora del 1 (muy en desacuerdo) al 5 (muy de acuerdo).',
      },
      ca: {
        text: 'Em sent a gust i benvingut/da en aquest centre educatiu.',
        helper: 'Valora de l\'1 (molt en desacord) al 5 (molt d\'acord).',
      },
      ar: {
        text: 'أشعر بالراحة والترحيب في هذه المؤسسة التعليمية.',
        helper: 'قيّم من 1 (لا أوافق بشدة) إلى 5 (أوافق بشدة).',
      },
      ro: {
        text: 'Mă simt confortabil și binevenit(ă) în această școală.',
        helper: 'Evaluează de la 1 (dezacord total) la 5 (acord total).',
      },
      zh: {
        text: '我在这所学校感到舒适并受到欢迎。',
        helper: '请从 1（非常不同意）到 5（非常同意）进行评价。',
      },
      en: {
        text: 'I feel comfortable and welcomed at this school.',
        helper: 'Rate from 1 (strongly disagree) to 5 (strongly agree).',
      },
      fr: {
        text: 'Je me sens à l\'aise et bien accueilli(e) dans cet établissement.',
        helper: 'Évaluez de 1 (pas du tout d\'accord) à 5 (tout à fait d\'accord).',
      },
    },
  },
  {
    id: 'q02',
    type: 'likert',
    required: true,
    icon: 'message',
    min: 1,
    max: 5,
    translations: {
      es: {
        text: 'La comunicación entre el profesorado y las familias es clara y cercana.',
      },
      ca: {
        text: 'La comunicació entre el professorat i les famílies és clara i propera.',
      },
      ar: {
        text: 'التواصل بين المعلمين والأسر واضح وقريب.',
      },
      ro: {
        text: 'Comunicarea dintre profesori și familii este clară și apropiată.',
      },
      zh: {
        text: '教师与家长之间的沟通清晰且亲切。',
      },
      en: {
        text: 'Communication between teachers and families is clear and approachable.',
      },
      fr: {
        text: 'La communication entre les enseignants et les familles est claire et chaleureuse.',
      },
    },
  },
  {
    id: 'q03',
    type: 'likert',
    required: true,
    icon: 'users',
    min: 1,
    max: 5,
    translations: {
      es: {
        text: 'En el centro se respeta la diversidad cultural e idiomática de todas las personas.',
      },
      ca: {
        text: 'Al centre es respecta la diversitat cultural i idiomàtica de totes les persones.',
      },
      ar: {
        text: 'تُحترم في المدرسة التنوعات الثقافية واللغوية لجميع الأشخاص.',
      },
      ro: {
        text: 'În școală este respectată diversitatea culturală și lingvistică a tuturor.',
      },
      zh: {
        text: '学校尊重所有人的文化与语言多样性。',
      },
      en: {
        text: 'Cultural and linguistic diversity of all people is respected at the school.',
      },
      fr: {
        text: 'La diversité culturelle et linguistique de chacun est respectée dans l\'établissement.',
      },
    },
  },
  {
    id: 'q04',
    type: 'single_choice',
    required: true,
    icon: 'clock',
    options: [
      { code: 'freq_daily' },
      { code: 'freq_weekly' },
      { code: 'freq_monthly' },
      { code: 'freq_rarely' },
    ],
    translations: {
      es: {
        text: '¿Con qué frecuencia utilizas la plataforma digital del centro para seguir las actividades escolares?',
        options: {
          freq_daily: 'Todos los días',
          freq_weekly: 'Varias veces a la semana',
          freq_monthly: 'Algunas veces al mes',
          freq_rarely: 'Casi nunca o nunca',
        },
      },
      ca: {
        text: 'Amb quina freqüència utilitzes la plataforma digital del centre per a seguir les activitats escolars?',
        options: {
          freq_daily: 'Tots els dies',
          freq_weekly: 'Diverses vegades a la setmana',
          freq_monthly: 'Algunes vegades al mes',
          freq_rarely: 'Gairebé mai o mai',
        },
      },
      ar: {
        text: 'كم مرة تستخدم المنصة الرقمية للمدرسة لمتابعة الأنشطة المدرسية؟',
        options: {
          freq_daily: 'كل يوم',
          freq_weekly: 'عدة مرات في الأسبوع',
          freq_monthly: 'بضع مرات في الشهر',
          freq_rarely: 'نادراً أو أبداً',
        },
      },
      ro: {
        text: 'Cât de des folosești platforma digitală a școlii pentru a urmări activitățile școlare?',
        options: {
          freq_daily: 'În fiecare zi',
          freq_weekly: 'De câteva ori pe săptămână',
          freq_monthly: 'De câteva ori pe lună',
          freq_rarely: 'Aproape niciodată sau niciodată',
        },
      },
      zh: {
        text: '您多久使用一次学校的数字平台来关注学习活动？',
        options: {
          freq_daily: '每天',
          freq_weekly: '每周几次',
          freq_monthly: '每月几次',
          freq_rarely: '几乎从不或从不',
        },
      },
      en: {
        text: 'How often do you use the school\'s digital platform to follow school activities?',
        options: {
          freq_daily: 'Every day',
          freq_weekly: 'Several times a week',
          freq_monthly: 'A few times a month',
          freq_rarely: 'Almost never or never',
        },
      },
      fr: {
        text: 'À quelle fréquence utilisez-vous la plateforme numérique de l\'établissement pour suivre les activités scolaires ?',
        options: {
          freq_daily: 'Tous les jours',
          freq_weekly: 'Plusieurs fois par semaine',
          freq_monthly: 'Quelques fois par mois',
          freq_rarely: 'Presque jamais ou jamais',
        },
      },
    },
  },
  {
    id: 'q05',
    type: 'multiple_choice',
    required: true,
    icon: 'compass',
    options: [
      { code: 'channel_app' },
      { code: 'channel_email' },
      { code: 'channel_meeting' },
      { code: 'channel_paper' },
      { code: 'channel_phone' },
    ],
    translations: {
      es: {
        text: '¿Por qué medios prefieres recibir la información importante del centro?',
        options: {
          channel_app: 'Aplicación móvil o mensajería del centro',
          channel_email: 'Correo electrónico',
          channel_meeting: 'Reuniones presenciales',
          channel_paper: 'Circulares en papel',
          channel_phone: 'Llamada telefónica',
        },
      },
      ca: {
        text: 'Per quins mitjans prefereixes rebre la informació important del centre?',
        options: {
          channel_app: 'Aplicació mòbil o missatgeria del centre',
          channel_email: 'Correu electrònic',
          channel_meeting: 'Reunions presencials',
          channel_paper: 'Circulars en paper',
          channel_phone: 'Telefonada',
        },
      },
      ar: {
        text: 'ما هي الوسائل التي تفضلها لتلقي المعلومات المهمة من المدرسة؟',
        options: {
          channel_app: 'تطبيق الهاتف أو رسائل المدرسة',
          channel_email: 'البريد الإلكتروني',
          channel_meeting: 'الاجتماعات الحضورية',
          channel_paper: 'الإشعارات الورقية',
          channel_phone: 'مكالمة هاتفية',
        },
      },
      ro: {
        text: 'Prin ce mijloace preferi să primești informațiile importante de la școală?',
        options: {
          channel_app: 'Aplicația mobilă sau mesageria școlii',
          channel_email: 'E-mail',
          channel_meeting: 'Întâlniri față în față',
          channel_paper: 'Circulare pe hârtie',
          channel_phone: 'Apel telefonic',
        },
      },
      zh: {
        text: '您更喜欢通过哪些方式接收学校的重要通知？',
        options: {
          channel_app: '学校手机应用或即时消息',
          channel_email: '电子邮件',
          channel_meeting: '面对面会议',
          channel_paper: '纸质通知单',
          channel_phone: '电话联系',
        },
      },
      en: {
        text: 'Through which channels do you prefer to receive important school information?',
        options: {
          channel_app: 'School mobile app or messaging',
          channel_email: 'Email',
          channel_meeting: 'In-person meetings',
          channel_paper: 'Paper notices',
          channel_phone: 'Phone call',
        },
      },
      fr: {
        text: 'Par quels moyens préférez-vous recevoir les informations importantes de l\'établissement ?',
        options: {
          channel_app: 'Application mobile ou messagerie de l\'école',
          channel_email: 'Courrier électronique',
          channel_meeting: 'Réunions en présentiel',
          channel_paper: 'Circulaires papier',
          channel_phone: 'Appel téléphonique',
        },
      },
    },
  },
  {
    id: 'q06',
    type: 'likert',
    required: true,
    icon: 'book',
    min: 1,
    max: 5,
    translations: {
      es: {
        text: 'Las tareas y materiales escolares resultan fáciles de comprender.',
      },
      ca: {
        text: 'Les tasques i materials escolars resulten fàcils de comprendre.',
      },
      ar: {
        text: 'الواجبات والمواد المدرسية سهلة الفهم.',
      },
      ro: {
        text: 'Temele și materialele școlare sunt ușor de înțeles.',
      },
      zh: {
        text: '学校的作业和学习材料易于理解。',
      },
      en: {
        text: 'School assignments and materials are easy to understand.',
      },
      fr: {
        text: 'Les devoirs et les supports scolaires sont faciles à comprendre.',
      },
    },
  },
  {
    id: 'q07',
    type: 'single_choice',
    required: true,
    icon: 'home',
    options: [
      { code: 'time_lt_30' },
      { code: 'time_30_60' },
      { code: 'time_1_2h' },
      { code: 'time_gt_2h' },
    ],
    translations: {
      es: {
        text: '¿Cuánto tiempo aproximado se dedica al estudio o apoyo escolar en casa cada día?',
        options: {
          time_lt_30: 'Menos de 30 minutos',
          time_30_60: 'Entre 30 y 60 minutos',
          time_1_2h: 'Entre 1 y 2 horas',
          time_gt_2h: 'Más de 2 horas',
        },
      },
      ca: {
        text: 'Quant de temps aproximat es dedica a l\'estudi o suport escolar a casa cada dia?',
        options: {
          time_lt_30: 'Menys de 30 minuts',
          time_30_60: 'Entre 30 i 60 minuts',
          time_1_2h: 'Entre 1 i 2 hores',
          time_gt_2h: 'Més de 2 hores',
        },
      },
      ar: {
        text: 'كم من الوقت التقريبي يُخصص للدراسة أو الدعم المدرسي في المنزل يومياً؟',
        options: {
          time_lt_30: 'أقل من 30 دقيقة',
          time_30_60: 'بين 30 و 60 دقيقة',
          time_1_2h: 'بين ساعة وساعتين',
          time_gt_2h: 'أكثر من ساعتين',
        },
      },
      ro: {
        text: 'Cât timp aproximativ este dedicat studiului sau sprijinului școlar acasă în fiecare zi?',
        options: {
          time_lt_30: 'Mai puțin de 30 de minute',
          time_30_60: 'Între 30 și 60 de minute',
          time_1_2h: 'Între 1 și 2 ore',
          time_gt_2h: 'Mai mult de 2 ore',
        },
      },
      zh: {
        text: '每天在家大约花多少时间用于学习或课后辅导？',
        options: {
          time_lt_30: '少于 30 分钟',
          time_30_60: '30 至 60 分钟',
          time_1_2h: '1 至 2 小时',
          time_gt_2h: '超过 2 小时',
        },
      },
      en: {
        text: 'Approximately how much time is spent on studying or homework support at home each day?',
        options: {
          time_lt_30: 'Less than 30 minutes',
          time_30_60: 'Between 30 and 60 minutes',
          time_1_2h: 'Between 1 and 2 hours',
          time_gt_2h: 'More than 2 hours',
        },
      },
      fr: {
        text: 'Combien de temps environ est consacré aux études ou à l\'aide aux devoirs à la maison chaque jour ?',
        options: {
          time_lt_30: 'Moins de 30 minutes',
          time_30_60: 'Entre 30 et 60 minutes',
          time_1_2h: 'Entre 1 et 2 heures',
          time_gt_2h: 'Plus de 2 heures',
        },
      },
    },
  },
  {
    id: 'q08',
    type: 'slider',
    required: true,
    icon: 'smile',
    min: 0,
    max: 10,
    step: 1,
    translations: {
      es: {
        text: 'En una escala de 0 a 10, ¿qué grado de satisfacción general tienes con el clima de convivencia del centro?',
        minLabel: '0 · Nada satisfecho/a',
        maxLabel: '10 · Totalmente satisfecho/a',
      },
      ca: {
        text: 'En una escala de 0 a 10, quin grau de satisfacció general tens amb el clima de convivència del centre?',
        minLabel: '0 · Gens satisfet/a',
        maxLabel: '10 · Totalment satisfet/a',
      },
      ar: {
        text: 'على مقياس من 0 إلى 10، ما مدى رضاك العام عن مناخ التعايش في المدرسة؟',
        minLabel: '0 · غير راضٍ على الإطلاق',
        maxLabel: '10 · راضٍ تماماً',
      },
      ro: {
        text: 'Pe o scară de la 0 la 10, care este gradul tău general de satisfacție față de climatul de conviețuire din școală?',
        minLabel: '0 · Deloc mulțumit(ă)',
        maxLabel: '10 · Pe deplin mulțumit(ă)',
      },
      zh: {
        text: '在 0 到 10 的范围内，您对学校整体校园氛围的满意度是多少？',
        minLabel: '0 · 完全不满意',
        maxLabel: '10 · 非常满意',
      },
      en: {
        text: 'On a scale from 0 to 10, how satisfied are you overall with the school\'s social climate?',
        minLabel: '0 · Not satisfied at all',
        maxLabel: '10 · Completely satisfied',
      },
      fr: {
        text: 'Sur une échelle de 0 à 10, quel est votre degré de satisfaction générale concernant le climat scolaire ?',
        minLabel: '0 · Pas du tout satisfait(e)',
        maxLabel: '10 · Tout à fait satisfait(e)',
      },
    },
  },
  {
    id: 'q09',
    type: 'likert',
    required: true,
    icon: 'shield',
    min: 1,
    max: 5,
    translations: {
      es: {
        text: 'El centro ofrece un entorno seguro y libre de acoso escolar.',
      },
      ca: {
        text: 'El centre ofereix un entorn segur i lliure d\'assetjament escolar.',
      },
      ar: {
        text: 'توفر المدرسة بيئة آمنة وخالية من التنمر المدرسي.',
      },
      ro: {
        text: 'Școala oferă un mediu sigur și lipsit de hărțuire (bullying).',
      },
      zh: {
        text: '学校提供了一个安全且没有校园欺凌的环境。',
      },
      en: {
        text: 'The school provides a safe environment free from bullying.',
      },
      fr: {
        text: 'L\'établissement offre un environnement sûr et sans harcèlement scolaire.',
      },
    },
  },
  {
    id: 'q10',
    type: 'single_choice',
    required: true,
    icon: 'laptop',
    options: [
      { code: 'access_easy' },
      { code: 'access_shared' },
      { code: 'access_mobile_only' },
      { code: 'access_difficult' },
    ],
    translations: {
      es: {
        text: '¿Cómo es el acceso a internet y a dispositivos digitales en tu hogar para realizar tareas escolares?',
        options: {
          access_easy: 'Tengo ordenador o tablet propios con buena conexión',
          access_shared: 'Comparto ordenador o tablet con otras personas de casa',
          access_mobile_only: 'Solo dispongo de teléfono móvil',
          access_difficult: 'Tengo dificultades de conexión o falta de dispositivos',
        },
      },
      ca: {
        text: 'Com és l\'accés a internet i a dispositius digitals a casa teua per a fer tasques escolars?',
        options: {
          access_easy: 'Tinc ordinador o tauleta propis amb bona connexió',
          access_shared: 'Compartisc ordinador o tauleta amb altres persones de casa',
          access_mobile_only: 'Només dispose de telèfon mòbil',
          access_difficult: 'Tinc dificultats de connexió o falta de dispositius',
        },
      },
      ar: {
        text: 'كيف هو الوصول إلى الإنترنت والأجهزة الرقمية في منزلك لأداء الواجبات المدرسية؟',
        options: {
          access_easy: 'لدي حاسوب أو جهاز لوحي خاص مع اتصال جيد',
          access_shared: 'أشارك الحاسوب أو الجهاز اللوحي مع أفراد الأسرة',
          access_mobile_only: 'يتوفر لدي هاتف محمول فقط',
          access_difficult: 'لدي صعوبات في الاتصال أو نقص في الأجهزة',
        },
      },
      ro: {
        text: 'Cum este accesul la internet și la dispozitive digitale acasă pentru temele școlare?',
        options: {
          access_easy: 'Am calculator sau tabletă proprie cu conexiune bună',
          access_shared: 'Împart calculatorul sau tableta cu alte persoane din casă',
          access_mobile_only: 'Dispun doar de telefon mobil',
          access_difficult: 'Am dificultăți de conexiune sau lipsă de dispozitive',
        },
      },
      zh: {
        text: '您在家里使用互联网和数字设备完成学业任务的情况如何？',
        options: {
          access_easy: '有个人电脑或平板电脑，且网络良好',
          access_shared: '与家人共用电脑或平板电脑',
          access_mobile_only: '仅有手机可用',
          access_difficult: '网络连接困难或缺乏设备',
        },
      },
      en: {
        text: 'How is internet and digital device access at home for doing schoolwork?',
        options: {
          access_easy: 'I have my own computer or tablet with a good connection',
          access_shared: 'I share a computer or tablet with others at home',
          access_mobile_only: 'I only have a mobile phone available',
          access_difficult: 'I have connection difficulties or lack devices',
        },
      },
      fr: {
        text: 'Comment est l\'accès à Internet et aux appareils numériques à la maison pour faire le travail scolaire ?',
        options: {
          access_easy: 'J\'ai mon propre ordinateur ou tablette avec une bonne connexion',
          access_shared: 'Je partage un ordinateur ou une tablette avec d\'autres personnes à la maison',
          access_mobile_only: 'Je dispose uniquement d\'un téléphone portable',
          access_difficult: 'J\'ai des difficultés de connexion ou un manque d\'appareils',
        },
      },
    },
  },
  {
    id: 'q11',
    type: 'multiple_choice',
    required: true,
    icon: 'sparkles',
    options: [
      { code: 'support_language' },
      { code: 'support_tutoring' },
      { code: 'support_digital' },
      { code: 'support_activities' },
      { code: 'support_guidance' },
    ],
    translations: {
      es: {
        text: '¿Qué apoyos o actividades te gustaría que el centro reforzara el próximo curso?',
        options: {
          support_language: 'Apoyo lingüístico y traducción para familias',
          support_tutoring: 'Refuerzo escolar por las tardes',
          support_digital: 'Talleres de competencias digitales',
          support_activities: 'Actividades culturales y deportivas',
          support_guidance: 'Orientación académica y emocional',
        },
      },
      ca: {
        text: 'Quins suports o activitats t\'agradaria que el centre reforçara el pròxim curs?',
        options: {
          support_language: 'Suport lingüístic i traducció per a famílies',
          support_tutoring: 'Reforç escolar a les vesprades',
          support_digital: 'Tallers de competències digitals',
          support_activities: 'Activitats culturals i esportives',
          support_guidance: 'Orientació acadèmica i emocional',
        },
      },
      ar: {
        text: 'ما هي أشكال الدعم أو الأنشطة التي ترغب في أن تعززها المدرسة في العام الدراسي القادم؟',
        options: {
          support_language: 'الدعم اللغوي والترجمة للأسر',
          support_tutoring: 'دروس تقوية مدرسية في فترة المساء',
          support_digital: 'ورش عمل للمهارات الرقمية',
          support_activities: 'أنشطة ثقافية ورياضية',
          support_guidance: 'التوجيه الأكاديمي والنفسي',
        },
      },
      ro: {
        text: 'Ce tipuri de sprijin sau activități ai dori să consolideze școala în anul următor?',
        options: {
          support_language: 'Sprijin lingvistic și traducere pentru familii',
          support_tutoring: 'Pregătire suplimentară după-amiaza',
          support_digital: 'Ateliere de competențe digitale',
          support_activities: 'Activități culturale și sportive',
          support_guidance: 'Orientare academică și emoțională',
        },
      },
      zh: {
        text: '您希望学校在下一学年加强哪些支持或活动？',
        options: {
          support_language: '面向家庭的语言支持与翻译',
          support_tutoring: '下午课后学业辅导',
          support_digital: '数字技能工作坊',
          support_activities: '文化与体育活动',
          support_guidance: '学业与心理指导',
        },
      },
      en: {
        text: 'Which supports or activities would you like the school to strengthen next year?',
        options: {
          support_language: 'Language support and translation for families',
          support_tutoring: 'Afternoon academic tutoring',
          support_digital: 'Digital skills workshops',
          support_activities: 'Cultural and sports activities',
          support_guidance: 'Academic and emotional guidance',
        },
      },
      fr: {
        text: 'Quels soutiens ou activités souhaiteriez-vous voir renforcés par l\'établissement l\'année prochaine ?',
        options: {
          support_language: 'Soutien linguistique et traduction pour les familles',
          support_tutoring: 'Soutien scolaire l\'après-midi',
          support_digital: 'Ateliers de compétences numériques',
          support_activities: 'Activités culturelles et sportives',
          support_guidance: 'Orientation académique et émotionnelle',
        },
      },
    },
  },
  {
    id: 'q12',
    type: 'likert',
    required: true,
    icon: 'heart',
    min: 1,
    max: 5,
    translations: {
      es: {
        text: 'Siento que mi opinión es escuchada y tenida en cuenta en las decisiones del centro.',
      },
      ca: {
        text: 'Sent que la meua opinió és escoltada i tinguda en compte en les decisions del centre.',
      },
      ar: {
        text: 'أشعر أن رأيي مسموع ويؤخذ بعين الاعتبار في قرارات المدرسة.',
      },
      ro: {
        text: 'Simt că opinia mea este ascultată și luată în considerare în deciziile școlii.',
      },
      zh: {
        text: '我感到自己的意见在学校决策中得到了倾听和重视。',
      },
      en: {
        text: 'I feel that my opinion is heard and taken into account in school decisions.',
      },
      fr: {
        text: 'Je sens que mon avis est écouté et pris en compte dans les décisions de l\'établissement.',
      },
    },
  },
  {
    id: 'q13',
    type: 'slider',
    required: true,
    icon: 'award',
    min: 0,
    max: 10,
    step: 1,
    translations: {
      es: {
        text: '¿Con qué nivel de confianza afrontas el desarrollo del curso escolar actual?',
        minLabel: '0 · Muy poca confianza',
        maxLabel: '10 · Máxima confianza',
      },
      ca: {
        text: 'Amb quin nivell de confiança afrontes el desenvolupament del curs escolar actual?',
        minLabel: '0 · Molt poca confiança',
        maxLabel: '10 · Màxima confiança',
      },
      ar: {
        text: 'ما مستوى ثقتك في سير العام الدراسي الحالي بنجاح؟',
        minLabel: '0 · ثقة قليلة جداً',
        maxLabel: '10 · ثقة تامة',
      },
      ro: {
        text: 'Cu ce nivel de încredere privești desfășurarea anului școlar actual?',
        minLabel: '0 · Foarte puțină încredere',
        maxLabel: '10 · Încredere maximă',
      },
      zh: {
        text: '您对本学年的顺利进行有多少信心？',
        minLabel: '0 · 几乎没有信心',
        maxLabel: '10 · 非常有信心',
      },
      en: {
        text: 'How confident do you feel about the progress of the current school year?',
        minLabel: '0 · Very little confidence',
        maxLabel: '10 · Maximum confidence',
      },
      fr: {
        text: 'Avec quel niveau de confiance abordez-vous le déroulement de l\'année scolaire actuelle ?',
        minLabel: '0 · Très peu confiance',
        maxLabel: '10 · Confiance maximale',
      },
    },
  },
  {
    id: 'q14',
    type: 'short_text',
    required: true,
    icon: 'lightbulb',
    translations: {
      es: {
        text: 'En una frase corta, ¿qué es lo que más valoras positivamente de este centro?',
        placeholder: 'Escribe una idea breve...',
      },
      ca: {
        text: 'En una frase curta, què és el que més valores positivament d\'aquest centre?',
        placeholder: 'Escriu una idea breu...',
      },
      ar: {
        text: 'في جملة قصيرة، ما أكثر شيء تقدّره إيجابياً في هذه المدرسة؟',
        placeholder: 'اكتب فكرة موجزة...',
      },
      ro: {
        text: 'Într-o propoziție scurtă, ce apreciezi cel mai mult la această școală?',
        placeholder: 'Scrie o idee scurtă...',
      },
      zh: {
        text: '请用一句话简述您最认可这所学校的哪一点？',
        placeholder: '请简短填写...',
      },
      en: {
        text: 'In one short sentence, what do you value most positively about this school?',
        placeholder: 'Write a brief idea...',
      },
      fr: {
        text: 'En une courte phrase, qu\'appréciez-vous le plus positivement dans cet établissement ?',
        placeholder: 'Écrivez une brève idée...',
      },
    },
  },
  {
    id: 'q15',
    type: 'long_text',
    required: false,
    icon: 'hand',
    translations: {
      es: {
        text: '¿Tienes alguna sugerencia o comentario adicional para mejorar la convivencia y el aprendizaje?',
        helper: 'Campo opcional. Puedes escribir en tu propio idioma.',
        placeholder: 'Comparte aquí tus propuestas o comentarios...',
      },
      ca: {
        text: 'Tens algun suggeriment o comentari addicional per a millorar la convivència i l\'aprenentatge?',
        helper: 'Camp opcional. Pots escriure en el teu propi idioma.',
        placeholder: 'Comparteix ací les teues propostes o comentaris...',
      },
      ar: {
        text: 'هل لديك أي اقتراح أو تعليق إضافي لتحسين التعايش والتعلم؟',
        helper: 'حقل اختياري. يمكنك الكتابة بلغتك الأم.',
        placeholder: 'شاركنا مقترحاتك أو ملاحظاتك هنا...',
      },
      ro: {
        text: 'Ai vreo sugestie sau comentariu suplimentar pentru a îmbunătăți conviețuirea și învățarea?',
        helper: 'Câmp opțional. Poți scrie în propria limbă.',
        placeholder: 'Împărtășește aici propunerile sau comentariile tale...',
      },
      zh: {
        text: '您对改善校园氛围和学习还有其他建议或意见吗？',
        helper: '选填项。您可以用自己的语言填写。',
        placeholder: '请在此分享您的建议或意见...',
      },
      en: {
        text: 'Do you have any additional suggestions or comments to improve school life and learning?',
        helper: 'Optional field. You may write in your own language.',
        placeholder: 'Share your ideas or comments here...',
      },
      fr: {
        text: 'Avez-vous des suggestions ou des commentaires supplémentaires pour améliorer le vivre-ensemble et l\'apprentissage ?',
        helper: 'Champ facultatif. Vous pouvez écrire dans votre propre langue.',
        placeholder: 'Partagez ici vos propositions ou commentaires...',
      },
    },
  },
];
