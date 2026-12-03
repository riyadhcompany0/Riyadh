import type { CourseId } from './courses'
import type { VideoId } from './videos'

export type Lang = 'ar' | 'en'

export interface CourseCopy {
  name: string
  description: string
}

export interface VideoCopy {
  title: string
  description: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface Translation {
  academyName: string
  tagline: string
  logoMark: string
  languages: {
    ar: string
    en: string
  }
  meta: {
    title: string
    description: string
  }
  a11y: {
    skipToContent: string
    mainNav: string
    footerNav: string
    languageSwitcher: string
    switchToArabic: string
    switchToEnglish: string
    openMenu: string
    closeMenu: string
    whatsapp: string
    opensInNewTab: string
    logoAlt: string
    playVideo: string
    closeVideo: string
    facebook: string
  }
  nav: {
    home: string
    about: string
    why: string
    courses: string
    how: string
    faq: string
    register: string
  }
  hero: {
    badge: string
    heading: string
    headingHighlights: string[]
    headingAfter: string
    description: string
    primaryCta: string
    secondaryCta: string
  }
  about: {
    heading: string
    description: string
    points: string[]
    imageAlt: string
  }
  why: {
    heading: string
    description: string
    cards: Array<{ title: string; description: string }>
  }
  awards: {
    heading: string
    description: string
    items: Array<{ title: string; description: string }>
  }
  stats: {
    items: Array<{ value: string; label: string }>
  }
  courses: {
    heading: string
    description: string
    cardCta: string
    items: Record<CourseId, CourseCopy>
  }
  method: {
    heading: string
    description: string
    steps: Array<{ title: string; description: string }>
    cta: string
  }
  testimonials: {
    heading: string
    description: string
    items: Array<{ quote: string; name: string; role: string }>
  }
  videos: {
    heading: string
    description: string
    comingSoon: string
    items: Record<VideoId, VideoCopy>
  }
  faq: {
    heading: string
    description: string
    items: FaqItem[]
  }
  registration: {
    heading: string
    description: string
    nameLabel: string
    namePlaceholder: string
    phoneLabel: string
    phonePlaceholder: string
    levelsLabel: string
    subjectsLabel: string
    submit: string
    submitting: string
    successTitle: string
    successMessage: string
    sendAnother: string
    required: string
    invalidPhone: string
    selectAtLeastOne: string
    levels: string[]
    formError: string
  }
  contact: {
    heading: string
    description: string
    cta: string
  }
  footer: {
    description: string
    quickLinks: string
    follow: string
    facebook: string
    copyright: string
  }
  whatsapp: {
    general: string
    courseTemplate: string
  }
}

const ar: Translation = {
  academyName: 'أكاديمية العلماء الصغار',
  tagline: 'تعلّم واكتشف',
  logoMark: 'LSA',
  languages: {
    ar: 'العربية',
    en: 'English',
  },
  meta: {
    title: 'أكاديمية العلماء الصغار | تعلّم واكتشف',
    description:
      'أكاديمية العلماء الصغار تقدم حصصًا تعليمية أونلاين للأطفال بنظام فردي، طالب واحد مع مدرس واحد، من خلال Zoom، مع أول حصة تجريبية مجانية.',
  },
  a11y: {
    skipToContent: 'تخطَّ إلى المحتوى الرئيسي',
    mainNav: 'التنقل الرئيسي',
    footerNav: 'روابط الفوتر',
    languageSwitcher: 'تغيير لغة الموقع',
    switchToArabic: 'التبديل إلى العربية',
    switchToEnglish: 'Switch to English',
    openMenu: 'فتح قائمة التنقل',
    closeMenu: 'إغلاق قائمة التنقل',
    whatsapp: 'تواصل معنا على واتساب',
    opensInNewTab: 'يفتح في نافذة جديدة',
    logoAlt: 'شعار أكاديمية العلماء الصغار',
    playVideo: 'تشغيل الفيديو',
    closeVideo: 'إغلاق الفيديو',
    facebook: 'صفحة الأكاديمية على فيسبوك',
  },
  nav: {
    home: 'الرئيسية',
    about: 'عن الأكاديمية',
    why: 'لماذا نحن',
    courses: 'الكورسات',
    how: 'كيف نبدأ',
    faq: 'الأسئلة الشائعة',
    register: 'سجّل الآن',
  },
  hero: {
    badge: 'حصص أونلاين فردية للأطفال عبر Zoom',
    heading: 'خلّي طفلك يتعلّم ويكتشف عالمه',
    headingHighlights: ['بثقة!', 'بفضول!', 'وبإبداع!'],
    headingAfter: '',
    description:
      'في أكاديمية العلماء الصغار، نقدّم حصصًا خاصة فردية: طفل واحد مع مدرس واحد، في جو هادئ وداعم يناسب مستوى طفلك وسرعته.',
    primaryCta: 'احجز أول حصة تجريبية مجانًا',
    secondaryCta: 'اكتشف الكورسات',
  },
  about: {
    heading: 'عن أكاديمية العلماء الصغار',
    description:
      'نحن أكاديمية تعليمية أونلاين نؤمن أن كل طفل يستحق اهتمامًا كاملًا. لذلك نقدم حصصًا فردية خاصة عبر Zoom، حيث يجلس طفل واحد مع مدرس واحد في كل حصة، لنضمن تجربة تعليمية هادئة ومريحة تناسب شخصية طفلك ومستواه الدراسي.',
    points: [
      'حصص مباشرة وتفاعلية عبر Zoom',
      'متابعة خطوة بخطوة حسب مستوى الطفل',
      'بيئة تعليمية آمنة ومشجعة',
    ],
    imageAlt: 'طفل يتعلّم في حصة أونلاين خاصة',
  },
  why: {
    heading: 'لماذا يختارنا أولياء الأمور؟',
    description: 'نحرص على تقديم تجربة تعليمية مطمئنة للأطفال ومريحة للأهل.',
    cards: [
      {
        title: 'حصص فردية خاصة',
        description: 'كل حصة تكون لطفل واحد مع مدرس واحد، ليحصل على الاهتمام الكامل.',
      },
      {
        title: 'أول حصة تجريبية مجانية',
        description: 'جرّب الأكاديمية مجانًا وتعرّف على طريقة التعلم قبل الاشتراك.',
      },
      {
        title: 'مدرّسون مختارون بعناية',
        description: 'نختار مدرسين مهتمين وصبورين يعرفون كيف يتعاملون مع الأطفال.',
      },
      {
        title: 'متابعة وتحديثات للأهل',
        description: 'نشارك أولياء الأمور بتقدم الطفل وما يحتاجه في الخطوات القادمة.',
      },
    ],
  },
  awards: {
    heading: 'جوائز واعتمادات',
    description: 'مساحة مخصصة لعرض الجوائز والاعتمادات التي حصلت عليها الأكاديمية.',
    items: [
      { title: 'جائزة قادمة', description: 'سيتم إضافة تفاصيل الجائزة قريبًا.' },
      { title: 'اعتماد قادم', description: 'سيتم إضافة الاعتماد هنا عند توفره.' },
      { title: 'شهادة تقدير', description: 'مكان مخصص لشهادات التقدير والإنجازات.' },
    ],
  },
  stats: {
    items: [
      { value: '+100', label: 'طالب سعيد' },
      { value: '+20', label: 'مدرّس مميز' },
      { value: '+500', label: 'حصة تعليمية' },
    ],
  },
  courses: {
    heading: 'اكتشف الكورسات المتاحة لطفلك',
    description: 'مجموعة متنوعة من المواد والمهارات التعليمية، لكل طفل ما يناسبه.',
    cardCta: 'احجز عبر واتساب',
    items: {
      programming: {
        name: 'البرمجة',
        description: 'رحلة ممتعة لتعلّم التفكير المنطقي وأساسيات البرمجة بطريقة بسيطة.',
      },
      english: {
        name: 'اللغة الإنجليزية',
        description: 'تطوير مهارات القراءة والتحدث والاستماع بثقة من خلال حصص تفاعلية.',
      },
      arabic: {
        name: 'اللغة العربية',
        description: 'تقوية القراءة والكتابة والفهم بأسلوب مناسب لمستوى طفلك.',
      },
      ucmas: {
        name: 'يوسماس',
        description: 'تنمية مهارات الحساب الذهني والتركيز وسرعة البديهة بطريقة ممتعة.',
      },
      math: {
        name: 'الرياضيات',
        description: 'تبسيط المفاهيم الرياضية وبناء أساس قوي يساعد طفلك على التفوق.',
      },
      quran: {
        name: 'تحفيظ القرآن الكريم',
        description: 'حفظ ومراجعة القرآن الكريم بخطوات هادئة ومتابعة فردية لطيفة.',
      },
      science: {
        name: 'العلوم',
        description: 'اكتشاف العالم من حولنا بتجارب وأفكار تبسّط العلوم للأطفال.',
      },
      english_course: {
        name: 'كورس إنجليزي',
        description: 'كورس إنجليزي متكامل يركّز على المحادثة والممارسة العملية بثقة.',
      },
      studies: {
        name: 'الدراسات',
        description: 'فهم الدراسات الاجتماعية بطريقة واضحة ومبسطة وقريبة لطفلك.',
      },
    },
  },
  method: {
    heading: 'كيف نبدأ رحلة التعلم؟',
    description: 'ثلاث خطوات بسيطة تفصل طفلك عن أول حصة تجريبية مجانية.',
    steps: [
      {
        title: 'سجّل لنا أو تواصل عبر واتساب',
        description: 'املأ نموذج التسجيل أو أرسل لنا رسالة على واتساب، وسنتواصل معك بسرعة.',
      },
      {
        title: 'نتصل بك لتحديد الموعد',
        description: 'فريقنا يتواصل معك لمعرفة احتياجات طفلك وتحديد الوقت المناسب.',
      },
      {
        title: 'يبدأ طفلك الحصة التجريبية المجانية',
        description: 'يحضر طفلك أول حصة خاصة عبر Zoom مع مدرس متخصص ومهتم.',
      },
    ],
    cta: 'سجّل الآن للحصة المجانية',
  },
  testimonials: {
    heading: 'ماذا يقول أولياء الأمور؟',
    description: 'آراء تجريبية من أولياء الأمور — سيتم استبدالها بآراء حقيقية لاحقًا.',
    items: [
      {
        quote: 'ابني أصبح يحب حصة الرياضيات لأول مرة. المدرّسة صبورة جدًا وطريقتها بسيطة ومريحة.',
        name: 'أم محمد',
        role: 'وليّة أمر',
      },
      {
        quote: 'الحصة الفردية فرقت كثيرًا مع بنتي. أخيرًا لقت حد يسمعها ويركز معاها خطوة بخطوة.',
        name: 'أبو سارة',
        role: 'ولي أمر',
      },
      {
        quote: 'التواصل سهل والتنظيم ممتاز. الحصة التجريبية كانت رائعة وخلتنا نكمّل بثقة.',
        name: 'أم يوسف',
        role: 'وليّة أمر',
      },
    ],
  },
  videos: {
    heading: 'شاهد عالم العلماء الصغار',
    description: 'فيديوهات تعريفية قصيرة — سيتم إضافة الفيديوهات الحقيقية قريبًا.',
    comingSoon: 'الفيديو قريبًا',
    items: {
      tour: {
        title: 'تعرف على الأكاديمية',
        description: 'جولة سريعة داخل أكاديمية العلماء الصغار وطريقتنا في التعليم.',
      },
      session: {
        title: 'كيف تسير الحصة؟',
        description: 'شاهد كيف تكون الحصة الفردية التفاعلية عبر Zoom.',
      },
      private: {
        title: 'لماذا الحصص الفردية؟',
        description: 'تعرف على الفرق الذي تصنعه الحصة الخاصة لطفلك.',
      },
    },
  },
  faq: {
    heading: 'أسئلة شائعة',
    description: 'إجابات سريعة على أكثر الأسئلة التي تصلنا من أولياء الأمور.',
    items: [
      {
        question: 'كيف تسير الحصة الأونلاين؟',
        answer:
          'الحصة تكون مباشرة عبر Zoom، طفل واحد مع مدرس واحد، مع تفاعل وتمارين تناسب مستوى الطفل.',
      },
      {
        question: 'كيف يتم اختيار المدرّس؟',
        answer:
          'نختار المدرّسين بعناية بناءً على الخبرة والقدرة على التواصل مع الأطفال بأسلوب صبور ومشجع.',
      },
      {
        question: 'هل أحتاج لتحميل برامج خاصة؟',
        answer:
          'تحتاج فقط إلى تطبيق Zoom وجهاز متصل بالإنترنت. سنساعدك في تجهيز كل شيء قبل الحصة.',
      },
      {
        question: 'كيف يتم تحديد مواعيد الحصص؟',
        answer:
          'بعد التسجيل أو التواصل معنا، نتصل بك لتحديد الأيام والأوقات المناسبة لك ولطفلك.',
      },
      {
        question: 'هل الحصة التجريبية مجانية فعلًا؟',
        answer:
          'نعم، أول حصة تجريبية مجانية تمامًا حتى تتعرف على طريقة التعلم وتطمئن لطفلك.',
      },
    ],
  },
  registration: {
    heading: 'سجّل الآن واحجز الحصة التجريبية المجانية',
    description: 'اترك بياناتك وسنتواصل معك قريبًا لتحديد الموعد المناسب لطفلك.',
    nameLabel: 'الاسم',
    namePlaceholder: 'اكتب اسم ولي الأمر',
    phoneLabel: 'رقم الموبايل',
    phonePlaceholder: 'مثال: 01012345678',
    levelsLabel: 'المرحلة الدراسية',
    subjectsLabel: 'المواد',
    submit: 'إرسال الطلب',
    submitting: 'جارٍ الإرسال...',
    successTitle: 'تم استلام طلبك بنجاح!',
    successMessage: 'شكرًا لك! سنتواصل معك قريبًا لتحديد موعد الحصة التجريبية المجانية.',
    sendAnother: 'إرسال طلب آخر',
    required: 'هذا الحقل مطلوب',
    invalidPhone: 'من فضلك أدخل رقم موبايل مصري صحيح (مثال: 01012345678)',
    selectAtLeastOne: 'من فضلك اختر خيارًا واحدًا على الأقل',
    levels: ['الروضة', 'الصف الأول', 'الصف الثاني', 'الصف الثالث', 'الصف الرابع', 'الصف الخامس', 'الصف السادس'],
    formError: 'حدث خطأ أثناء الإرسال. يمكنك المحاولة مرة أخرى أو التواصل معنا عبر واتساب.',
  },
  contact: {
    heading: 'جاهزون نبدأ رحلة التعلم؟',
    description: 'احجز لطفلك أول حصة تجريبية مجانية، وسنساعدك تختار الكورس المناسب.',
    cta: 'احجز أول حصة تجريبية مجانًا',
  },
  footer: {
    description: 'حصص أونلاين فردية للأطفال عبر Zoom — طفل واحد مع مدرس واحد.',
    quickLinks: 'روابط سريعة',
    follow: 'تابعنا',
    facebook: 'فيسبوك',
    copyright: '© {year} أكاديمية العلماء الصغار. جميع الحقوق محفوظة.',
  },
  whatsapp: {
    general:
      'مرحبًا، أنا مهتم/ة بأكاديمية العلماء الصغار وعايز/ة أحجز أول حصة تجريبية مجانية لطفلي.',
    courseTemplate:
      'مرحبًا، أنا مهتم/ة بكورس {course} في أكاديمية العلماء الصغار، وعايز/ة أحجز أول حصة تجريبية مجانية.',
  },
}

const en: Translation = {
  academyName: 'Little Scientists Academy',
  tagline: 'Learn and Discover',
  logoMark: 'LSA',
  languages: {
    ar: 'العربية',
    en: 'English',
  },
  meta: {
    title: 'Little Scientists Academy | Learn and Discover',
    description:
      'Little Scientists Academy offers private one-on-one online lessons for children via Zoom, with a free first trial session.',
  },
  a11y: {
    skipToContent: 'Skip to main content',
    mainNav: 'Main navigation',
    footerNav: 'Footer navigation',
    languageSwitcher: 'Change website language',
    switchToArabic: 'Switch to Arabic',
    switchToEnglish: 'Switch to English',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    whatsapp: 'Contact us on WhatsApp',
    opensInNewTab: 'Opens in a new tab',
    logoAlt: 'Little Scientists Academy logo',
    playVideo: 'Play video',
    closeVideo: 'Close video',
    facebook: 'Little Scientists Academy on Facebook',
  },
  nav: {
    home: 'Home',
    about: 'About',
    why: 'Why Us',
    courses: 'Courses',
    how: 'How It Works',
    faq: 'FAQ',
    register: 'Register Now',
  },
  hero: {
    badge: 'Private one-on-one online lessons via Zoom',
    heading: 'Help Your Child Learn, Grow, and Discover with',
    headingHighlights: ['Confidence!', 'Curiosity!', 'Creativity!'],
    headingAfter: '',
    description:
      'At Little Scientists Academy, we offer private one-on-one sessions: one student with one teacher, in a calm and supportive space that fits your child’s level and pace.',
    primaryCta: 'Book your first free trial session',
    secondaryCta: 'Explore Courses',
  },
  about: {
    heading: 'About Little Scientists Academy',
    description:
      'We are an online academy that believes every child deserves full attention. That’s why we offer private one-on-one Zoom sessions where one student learns with one teacher, creating a calm and comfortable learning experience that fits your child’s personality and level.',
    points: [
      'Live, interactive Zoom sessions',
      'Step-by-step support at your child’s pace',
      'A safe, encouraging learning environment',
    ],
    imageAlt: 'A child learning in a private online session',
  },
  why: {
    heading: 'Why Parents Choose Us',
    description: 'A reassuring learning experience for children and peace of mind for parents.',
    cards: [
      {
        title: 'Private One-on-One Sessions',
        description: 'Every session is one student with one teacher for full attention.',
      },
      {
        title: 'Free First Trial Session',
        description: 'Try the academy for free and see how your child learns before subscribing.',
      },
      {
        title: 'Hand-Picked Caring Teachers',
        description: 'We choose patient, caring teachers who know how to connect with children.',
      },
      {
        title: 'Progress Updates for Parents',
        description: 'We keep parents informed about their child’s progress and next steps.',
      },
    ],
  },
  awards: {
    heading: 'Awards & Accreditations',
    description: 'A space to showcase awards and accreditations — real ones coming soon.',
    items: [
      { title: 'Upcoming Award', description: 'Award details will be added here soon.' },
      { title: 'Upcoming Accreditation', description: 'Accreditation details will be added here.' },
      { title: 'Certificate of Recognition', description: 'A place for certificates and achievements.' },
    ],
  },
  stats: {
    items: [
      { value: '100+', label: 'Happy Students' },
      { value: '20+', label: 'Dedicated Teachers' },
      { value: '500+', label: 'Sessions Delivered' },
    ],
  },
  courses: {
    heading: 'Explore Our Courses',
    description: 'A variety of subjects and skills — there’s something for every child.',
    cardCta: 'Book on WhatsApp',
    items: {
      programming: {
        name: 'Programming',
        description: 'A fun journey into logical thinking and programming basics.',
      },
      english: {
        name: 'English',
        description: 'Build reading, speaking, and listening skills with confidence.',
      },
      arabic: {
        name: 'Arabic',
        description: 'Strengthen reading, writing, and comprehension at your child’s level.',
      },
      ucmas: {
        name: 'UCMAS',
        description: 'Develop mental math, focus, and quick thinking in a fun way.',
      },
      math: {
        name: 'Math',
        description: 'Simplify math concepts and build a strong foundation for success.',
      },
      quran: {
        name: 'Quran Memorization',
        description: 'Gentle, step-by-step Quran memorization with caring one-on-one support.',
      },
      science: {
        name: 'Science',
        description: 'Discover the world through simple, engaging science ideas and activities.',
      },
      english_course: {
        name: 'English Course',
        description: 'A complete English course focused on conversation and practical practice.',
      },
      studies: {
        name: 'Social Studies',
        description: 'Learn social studies in a clear, simple, and child-friendly way.',
      },
    },
  },
  method: {
    heading: 'How It Works',
    description: 'Three simple steps to your child’s first free trial session.',
    steps: [
      {
        title: 'Register or Message Us on WhatsApp',
        description: 'Fill in the registration form or send us a WhatsApp message — we’ll reply quickly.',
      },
      {
        title: 'We Call You to Schedule',
        description: 'Our team calls to understand your child’s needs and pick the right time.',
      },
      {
        title: 'Your Child Starts the Free Trial Session',
        description: 'Your child joins a private Zoom session with a caring, specialized teacher.',
      },
    ],
    cta: 'Register for the Free Trial',
  },
  testimonials: {
    heading: 'What Parents Say',
    description: 'Placeholder testimonials — real parent reviews coming soon.',
    items: [
      {
        quote: 'My son finally enjoys math class. His teacher is so patient and explains everything simply.',
        name: 'Mohamed’s Mom',
        role: 'Parent',
      },
      {
        quote: 'The one-on-one sessions made a huge difference. My daughter finally feels heard and supported.',
        name: 'Sarah’s Dad',
        role: 'Parent',
      },
      {
        quote: 'Easy communication and great organization. The trial session was wonderful and gave us confidence.',
        name: 'Youssef’s Mom',
        role: 'Parent',
      },
    ],
  },
  videos: {
    heading: 'See Little Scientists in Action',
    description: 'Short intro videos — real videos coming soon.',
    comingSoon: 'Video coming soon',
    items: {
      tour: {
        title: 'Meet the Academy',
        description: 'A quick tour of Little Scientists Academy and how we teach.',
      },
      session: {
        title: 'How Does a Lesson Work?',
        description: 'See what a private, interactive Zoom lesson looks like.',
      },
      private: {
        title: 'Why One-to-One?',
        description: 'Learn about the difference a private session makes for your child.',
      },
    },
  },
  faq: {
    heading: 'Frequently Asked Questions',
    description: 'Quick answers to the questions parents ask us most.',
    items: [
      {
        question: 'How does an online session work?',
        answer:
          'Sessions are live on Zoom, one student with one teacher, with interactive activities tailored to your child’s level.',
      },
      {
        question: 'How are teachers selected?',
        answer:
          'We carefully select teachers based on experience and their ability to connect with children in a patient, encouraging way.',
      },
      {
        question: 'Do I need special software?',
        answer:
          'You only need Zoom and an internet-connected device. We’ll help you get set up before the session.',
      },
      {
        question: 'How is scheduling handled?',
        answer:
          'After you register or contact us, we call you to arrange days and times that work for you and your child.',
      },
      {
        question: 'Is the trial session really free?',
        answer:
          'Yes — the first trial session is completely free so you can experience our approach with confidence.',
      },
    ],
  },
  registration: {
    heading: 'Register Now and Book the Free Trial Session',
    description: 'Leave your details and we’ll call you soon to schedule the right time for your child.',
    nameLabel: 'Name',
    namePlaceholder: 'Parent/guardian name',
    phoneLabel: 'Mobile Number',
    phonePlaceholder: 'e.g. 01012345678',
    levelsLabel: 'School Level',
    subjectsLabel: 'Subjects',
    submit: 'Send Request',
    submitting: 'Sending...',
    successTitle: 'Request Received!',
    successMessage: 'Thank you! We’ll call you soon to schedule your free trial session.',
    sendAnother: 'Send another request',
    required: 'This field is required',
    invalidPhone: 'Please enter a valid Egyptian mobile number (e.g. 01012345678)',
    selectAtLeastOne: 'Please select at least one option',
    levels: ['Kindergarten', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6'],
    formError: 'Something went wrong. Please try again or contact us on WhatsApp.',
  },
  contact: {
    heading: 'Ready to Start the Learning Journey?',
    description: 'Book your child’s first free trial session and we’ll help you choose the right course.',
    cta: 'Book your first free trial session',
  },
  footer: {
    description: 'Private one-on-one online lessons for children via Zoom.',
    quickLinks: 'Quick Links',
    follow: 'Follow Us',
    facebook: 'Facebook',
    copyright: '© {year} Little Scientists Academy. All rights reserved.',
  },
  whatsapp: {
    general:
      "Hello, I'm interested in Little Scientists Academy and would like to book my child's first free trial session.",
    courseTemplate:
      "Hello, I'm interested in the {course} course at Little Scientists Academy and would like to book a free trial session.",
  },
}

export const translations = { ar, en } satisfies Record<Lang, Translation>
