import { Project, PricingPlan, UserProfile } from '../types';

export const INITIAL_PROFILES: Record<string, UserProfile> = {
  sara: {
    id: 'user_sara_01',
    name: 'سارا احمدی',
    email: 'sara.ahmadi@example.com',
    role: 'مدیر مارکتینگ (کاربر خانگی)',
    personaType: 'sara',
    plan: 'حرفه‌ای',
    avatarUrl: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
  },
  arman: {
    id: 'user_arman_02',
    name: 'آرمان فریدونی',
    email: 'arman.architect@example.com',
    role: 'معمار و طراح ارشد فریلنسر',
    personaType: 'arman',
    plan: 'ویژه (Pro+)',
    avatarUrl: '/__l5e/assets-v1/73aaeffc-03f6-4dd8-b652-a097efe0b551/prototype-healthcare.jpg',
  }
};

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj_sara_120',
    title: 'بازسازی منزل سارا و علی',
    clientName: 'سارا احمدی و علی رضایی',
    roomType: 'open_plan',
    areaSqm: 120,
    partner1Name: 'سارا',
    partner1Style: 'مدرن مینیمال',
    partner2Name: 'علی',
    partner2Style: 'کلاسیک گرم چوبی',
    conflictScore: 78,
    status: 'ready_for_review',
    createdAt: '2025-02-10T10:00:00Z',
    updatedAt: '2025-02-18T14:30:00Z',
    renderImages: [
      '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
      '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg'
    ],
    floorPlanUrl: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    colorPalette: {
      primaryName: 'سبز اقیانوسی آرام',
      primaryHex: '#1E3F20',
      secondaryName: 'خاکی گرم طبیعی',
      secondaryHex: '#D4A373',
      accentName: 'وسفالی گرم',
      accentHex: '#BC6C25',
      neutralName: 'بژ روشن کتان',
      neutralHex: '#FAEDCD'
    },
    shoppingList: [
      { id: 'sh_1', name: 'مبل راحتی ال ۹ نفره پارچه کتان لینن', category: 'furniture', priceToman: 48500000, store: 'مبلیران مدرن', purchased: true },
      { id: 'sh_2', name: 'میز جلو مبلی چوب راش طبیعی و فلز', category: 'furniture', priceToman: 9200000, store: 'هوم دیزاین', purchased: false },
      { id: 'sh_3', name: 'لوستر مدرن خطی برنجی مشکی', category: 'lighting', priceToman: 14500000, store: 'نورآفرین', purchased: false },
      { id: 'sh_4', name: 'فرش دستباف گونه مدرن پتینه ۷۰۰ شانه', category: 'flooring', priceToman: 26000000, store: 'سرای فرش ایرانیان', purchased: true }
    ],
    aiRecommendations: [
      'استفاده از رنگ دیوار بژ گرم (Neutral 60%) برای خنثی کردن تضاد سلیقه مدرن و کلاسیک',
      'انتخاب مبلمان با خطوط مینیمال اما بافت چوب طبیعی برای ایجاد پل ارتباطی بین دو سبک',
      'نورپردازی لایه‌ای (محیطی + موضعی) جهت بزرگ‌تر نشان دادن سالن ۱۲۰ متری'
    ],
    ownerId: 'user_sara_01'
  },
  {
    id: 'proj_arman_85',
    title: 'طراحی داخلی پنتهاوس سعادت‌آباد',
    clientName: 'دکتر همتی و همسر',
    roomType: 'living_room',
    areaSqm: 180,
    partner1Name: 'دکتر همتی',
    partner1Style: 'لوکس مینیمال',
    partner2Name: 'همسر ایشان',
    partner2Style: 'کلاسیک مدرن',
    conflictScore: 62,
    status: 'ai_processing',
    createdAt: '2025-02-14T09:15:00Z',
    updatedAt: '2025-02-19T11:20:00Z',
    renderImages: [
      '/__l5e/assets-v1/73aaeffc-03f6-4dd8-b652-a097efe0b551/prototype-healthcare.jpg',
      '/__l5e/assets-v1/68ceadfc-b580-4f18-8679-0088dddd218c/prototype-travel.jpg'
    ],
    floorPlanUrl: '/__l5e/assets-v1/73aaeffc-03f6-4dd8-b652-a097efe0b551/prototype-healthcare.jpg',
    colorPalette: {
      primaryName: 'خاکستری زغالی تیره',
      primaryHex: '#212529',
      secondaryName: 'طلایی مات',
      secondaryHex: '#C5A059',
      accentName: 'یشمی تیره',
      accentHex: '#2B4141',
      neutralName: 'سفید استخوانی',
      neutralHex: '#F8F9FA'
    },
    shoppingList: [
      { id: 'sh_21', name: 'ست مبلمان چستر چرمی ایتالیایی', category: 'furniture', priceToman: 115000000, store: 'ویلا دیزاین', purchased: false },
      { id: 'sh_22', name: 'میز ناهارخوری ۱۰ نفره سنگ مرمر و برنز', category: 'furniture', priceToman: 85000000, store: 'لوکس آرت', purchased: false }
    ],
    aiRecommendations: [
      'ترکیب نورهای مخفی خطی با لوستر کریستالی معاصر',
      'دیوارپشکوب چوبی با خطوط عمودی برای کشیدگی فضا'
    ],
    ownerId: 'user_arman_02'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'plan_starter',
    name: 'بسته زوجین (آغازین)',
    price: 'رایگان',
    priceValue: 0,
    period: 'همیشه رایگان',
    popular: false,
    description: 'مناسب زوج‌هایی که تازه می‌خواهند سلایق هم را بشناسند و تست تضاد بدهند.',
    features: [
      'تست تضاد سلیقه برای ۲ نفر',
      'یک پروژه فعال با بریفینگ هوش مصنوعی',
      'پیشنهاد پالت رنگی هماهنگ ساز',
      'دسترسی به راهنمای حل اختلاف سبک'
    ]
  },
  {
    id: 'plan_pro',
    name: 'بسته حرفه‌ای (Pro)',
    price: '۴۹۰,۰۰۰ تومان',
    priceValue: 490000,
    period: 'ماهانه',
    popular: true,
    description: 'مناسب زوج‌هایی که بازسازی جدی دارند و می‌خواهند لیست خرید و رندرهای باکیفیت داشته باشند.',
    features: [
      'پروژه‌های نامحدود فعال',
      'تحلیل عمیق هوش مصنوعی آرک‌فلو با رندر سه‌بعدی',
      'لیست خرید دقیق با قیمت به‌روز بازار ایران',
      'امکان خروجی PDF رسمی برای طراح و مجری',
      'پشتیبانی اختصاصی'
    ]
  },
  {
    id: 'plan_architect',
    name: 'حرفه معماران و فریلنسرها',
    price: '۱,۲۹۰,۰۰۰ تومان',
    priceValue: 1290000,
    period: 'ماهانه',
    popular: false,
    description: 'مخصوص معماران داخلی برای مدیریت پروژه‌های مشتریان و کاهش اختلافات سلیقه کارفرما.',
    features: [
      'مدیریت تا ۲۵ پروژه فعال مشتری',
      'پنل اختصاصی برندینگ دفتر معماری',
      'ابزار پیشرفته سنجش تضاد سلیقه زوجین مشتری',
      'API و خروجی‌های پیشرفته CAD و PDF'
    ]
  }
];
