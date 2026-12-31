const dict = {
  ar: {
    home: "الرئيسية",
    library: "مكتبة الأوصاف",
    about: "عن الموقع",
    hero: "اصنع الصورة التي تتخيلها <span>بوصف جاهز.</span>",
    intro: "هل رأيت صورة مصنوعة بالذكاء الاصطناعي وتريد صنع صورة مثلها؟ خذ وصفها وانسخه مباشرة.",
    explore: "استكشف المكتبة",
    prompts: "وصف",
    search: "صِف الصورة التي تريد صنعها...",
    hint: "اكتب وصف الصورة التي تتخيلها، وسنعرض لك أقرب الأوصاف الجاهزة لها.",
    styles: "أنواع الصور",
    uses: "تصفح حسب الاستخدام",
    empty: "أوصاف جديدة قادمة قريبًا!",
    reset: "عرض جميع الأوصاف",
    aboutText: "مكتبة أوصاف جاهزة تساعدك على صنع صور بالذكاء الاصطناعي دون أن تحتار فيما تكتبه.",
    back: "العودة إلى المكتبة",
    all: "الكل",
    anime: "أنمي",
    realistic: "واقعي",
    thumbnail: "صورة مصغرة",
    logo: "شعار",
    character: "شخصية",
    landscape: "طبيعة ومناظر",
    profile: "صورة شخصية",
    youtube: "يوتيوب",
    social: "وسائل التواصل",
    wallpaper: "خلفية",
    business: "العمل والعلامات التجارية",
    general: "عام",
    favorites: "المفضلة",
    results: "نتائج البحث",
    details: "عرض الوصف",
    promptText: "الوصف الجاهز",
    tips: "نصائح للحصول على نتيجة مشابهة",
    customizeHint: "اضغط على الكلمات الملونة داخل الوصف واكتب ما تريده بدلًا منها، بالعربية أو الإنجليزية.",
    similar: "أوصاف مشابهة",
    noSimilar: "لا توجد أوصاف مشابهة متاحة حاليًا.",
    noResults: "لم نعثر على وصف مناسب.",
    noFavorites: "لم تضف أي أوصاف إلى المفضلة بعد.",
    copy: "نسخ الوصف",
    copied: "تم النسخ!",
    share: "مشاركة الرابط",
    copiedLink: "تم نسخ الرابط!",
    added: "إضافة إلى المفضلة",
    removed: "إزالة من المفضلة",
    notFound: "الوصف غير موجود.",
    copyError: "لم يتم النسخ، حاول مرة أخرى.",
    requestTitle: "لا تجد الوصف الذي تبحث عنه؟",
    requestText: "صِف الصورة التي تريد صنعها، وسنحاول إضافة وصفها إلى المكتبة قريبًا.",
    requestButton: "اطلب وصفًا"
  },

  en: {
    home: "Home",
    library: "Prompts Library",
    about: "About",
    hero: "Create the image in your head <span>with a ready prompt.</span>",
    intro: "Saw an AI image and want one like it? Take its prompt and copy it right away.",
    explore: "Explore Library",
    prompts: "PROMPTS",
    search: "Describe the image you want to create...",
    hint: "Describe the image in your head, and we'll find the closest ready-made prompts.",
    styles: "Image Styles",
    uses: "Browse by usage",
    empty: "New prompts are coming soon!",
    reset: "Show All Prompts",
    aboutText: "A library of ready-made prompts that helps you create AI images without wondering what to write.",
    back: "Back to Library",
    all: "All",
    anime: "Anime",
    realistic: "Realistic",
    thumbnail: "Thumbnail",
    logo: "Logo",
    character: "Character",
    landscape: "Landscape",
    profile: "Profile Picture",
    youtube: "YouTube",
    social: "Social Media",
    wallpaper: "Wallpaper",
    business: "Business & Brand",
    general: "General",
    favorites: "Favorites",
    results: "Search Results",
    details: "View Prompt",
    promptText: "Ready-Made Prompt",
    tips: "Tips to get a similar result",
    customizeHint: "Tap the colored words inside the prompt and write whatever you want instead.",
    similar: "Similar Prompts",
    noSimilar: "No similar prompts are available yet.",
    noResults: "No matching prompts found.",
    noFavorites: "You have not added any favorites yet.",
    copy: "Copy Prompt",
    copied: "Copied!",
    share: "Share Link",
    copiedLink: "Link copied!",
    added: "Add to favorites",
    removed: "Remove from favorites",
    notFound: "Prompt not found.",
    copyError: "Copy failed. Please try again.",
    requestTitle: "Can't find the prompt you're looking for?",
    requestText: "Describe the image you want to create, and we'll try to add its prompt soon.",
    requestButton: "Request a Prompt"
  }
};

/* ترجمة الكلمات العربية داخل الوصف */

const wordMap = {
  "اسود": "black",
  "أسود": "black",
  "ابيض": "white",
  "أبيض": "white",
  "احمر": "red",
  "أحمر": "red",
  "ازرق": "blue",
  "أزرق": "blue",
  "اخضر": "green",
  "أخضر": "green",
  "اصفر": "yellow",
  "أصفر": "yellow",
  "وردي": "pink",
  "بنفسجي": "purple",
  "برتقالي": "orange",
  "بني": "brown",
  "اشقر": "blonde",
  "أشقر": "blonde",
  "ذهبي": "gold",
  "فضي": "silver",
  "رمادي": "gray",
  "كحلي": "dark blue",
  "طويل": "long",
  "قصير": "short",
  "زاهي": "bright",
  "فاتح": "light",
  "غامق": "dark",
  "و": "and",

  "ثعلب": "fox",
  "اسد": "lion",
  "أسد": "lion",
  "ذئب": "wolf",
  "نسر": "eagle",
  "قطة": "cat",
  "قط": "cat",
  "حصان": "horse",
  "كلب": "dog",
  "باندا": "panda",
  "ارنب": "rabbit",
  "أرنب": "rabbit",
  "بومة": "owl",
  "نمر": "tiger",
  "دب": "bear",
  "غزال": "deer",
  "روبوت": "robot",
  "رائد فضاء": "astronaut",

  "سعيدة": "happy",
  "سعيد": "happy",
  "حزينة": "sad",
  "حزين": "sad",
  "مبتسمة": "smiling",
  "واثقة": "confident",
  "خجولة": "shy",
  "مصدوم": "shocked",
  "مصدومة": "shocked",
  "خائف": "scared",
  "هادئة": "calm",
  "غاضبة": "angry",
  "مندهشة": "amazed",

  "شاب": "young man",
  "فتاة": "young woman",
  "ولد": "boy",
  "بنت": "girl",

  "شارع": "street",
  "مدينة": "city",
  "حديقة": "park",
  "محطة": "station",
  "قلعة": "castle",
  "قرية": "village",
  "شجرة": "tree",
  "بيت": "house",

  "غروب": "sunset",
  "ليل": "night",
  "صباح": "morning",
  "نجوم": "stars",
  "قهوة": "coffee",
  "سماعات": "headphones",
  "لعبة": "game"
};

function translateCustom(text) {
  const clean = String(text || "").trim();

  if (!clean) return "";

  if (!/[\u0600-\u06FF]/.test(clean)) {
    return clean;
  }

  if (wordMap[clean]) {
    return wordMap[clean];
  }

  return clean.split(/\s+/).map(word => {
    return wordMap[word] ||
      wordMap[word.replace(/^ال/, "")] ||
      word;
  }).join(" ");
}

/* بيانات الأوصاف */

const prompts = [
  {
    id: "anime-rain",
    style: "anime",
    addedAt: "2026-12-30",
    uses: ["profile", "social", "wallpaper"],
    similar: ["character-robot"],
    image: "images/anime-rain.jpg",

    name: {
      ar: "فتاة أنمي تحت المطر",
      en: "Anime Girl in the Rain"
    },

    prompt: "Anime girl with {hair} hair standing in the rain at night, holding a transparent umbrella, {place}, {expression} expression, cinematic lighting, detailed anime style, vibrant colors",

    variables: [
      {
        key: "hair",
        label: {
          ar: "لون الشعر",
          en: "hair color"
        },
        display: {
          ar: "أسود طويل",
          en: "long black"
        },
        value: "long black"
      },
      {
        key: "place",
        label: {
          ar: "المكان",
          en: "place"
        },
        display: {
          ar: "شارع مدينة بأضواء النيون",
          en: "wet city street with neon reflections"
        },
        value: "wet city street with neon reflections"
      },
      {
        key: "expression",
        label: {
          ar: "التعبير",
          en: "expression"
        },
        display: {
          ar: "حزينة وهادئة",
          en: "sad and calm"
        },
        value: "sad and calm"
      }
    ],

    description: {
      ar: "فتاة أنمي تقف تحت المطر ليلًا. اضغط على الكلمات الملونة داخل الوصف وغيّر لون الشعر والمكان والتعبير كما تريد.",
      en: "An anime girl standing in the rain at night. Tap the colored words to change her hair, place and expression."
    },

    tips: {
      ar: "لتقريب الوجه، اختر مقاسًا طوليًا في موقع توليد الصور قبل لصق الوصف.",
      en: "For a closer face, choose a vertical size in the image generator before pasting the prompt."
    },

    searchTerms: [
      "anime girl rain",
      "فتاة انمي مطر",
      "انمي تحت المطر",
      "مطر",
      "نيون",
      "حزينة",
      "umbrella",
      "مظلة"
    ]
  },

  {
    id: "future-city",
    style: "realistic",
    addedAt: "2026-12-30",
    uses: ["wallpaper", "social", "general"],
    similar: ["floating-island"],
    image: "images/future-city.jpg",

    name: {
      ar: "مدينة مستقبلية واقعية",
      en: "Realistic Futuristic City"
    },

    prompt: "Photorealistic futuristic city {time}, {vehicle} between glass skyscrapers, {light}, ultra detailed, cinematic wide shot",

    variables: [
      {
        key: "time",
        label: {
          ar: "الوقت",
          en: "time"
        },
        display: {
          ar: "وقت الغروب",
          en: "at sunset"
        },
        value: "at sunset"
      },
      {
        key: "vehicle",
        label: {
          ar: "المركبات",
          en: "vehicles"
        },
        display: {
          ar: "سيارات طائرة",
          en: "flying cars"
        },
        value: "flying cars"
      },
      {
        key: "light",
        label: {
          ar: "الإضاءة",
          en: "lighting"
        },
        display: {
          ar: "إضاءة ذهبية وضباب خفيف",
          en: "golden light and light fog"
        },
        value: "golden light and light fog"
      }
    ],

    description: {
      ar: "مدينة من المستقبل تحلق فيها المركبات بين الأبراج الزجاجية، ويمكنك تغيير الوقت والمركبات والإضاءة من داخل الوصف.",
      en: "A futuristic city with flying vehicles between glass towers. Change the time, vehicles and lighting inside the prompt."
    },

    tips: {
      ar: "إذا أردتها خلفية للهاتف، اختر مقاسًا طوليًا في موقع توليد الصور قبل لصق الوصف.",
      en: "For a phone wallpaper, choose a vertical size in the image generator before pasting the prompt."
    },

    searchTerms: [
      "futuristic city",
      "مدينة مستقبلية",
      "مستقبل",
      "سيارات طائرة",
      "ابراج",
      "غروب",
      "واقعي",
      "خيال علمي"
    ]
  },

  {
    id: "thumbnail-shocked",
    style: "thumbnail",
    addedAt: "2026-12-30",
    uses: ["youtube", "social"],
    similar: ["anime-rain"],
    image: "images/thumbnail-shocked.jpg",

    name: {
      ar: "وجه مصدوم لصورة مصغرة",
      en: "Shocked Face Thumbnail"
    },

    prompt: "{person} with wide eyes and open mouth, hands on head, {background} background, {expression} expression, YouTube thumbnail style, high contrast, studio lighting",

    variables: [
      {
        key: "person",
        label: {
          ar: "الشخص",
          en: "person"
        },
        display: {
          ar: "شاب مصدوم",
          en: "Shocked young man"
        },
        value: "Shocked young man"
      },
      {
        key: "background",
        label: {
          ar: "لون الخلفية",
          en: "background color"
        },
        display: {
          ar: "أصفر زاهي",
          en: "bright yellow"
        },
        value: "bright yellow"
      },
      {
        key: "expression",
        label: {
          ar: "التعبير",
          en: "expression"
        },
        display: {
          ar: "صدمة كبيرة",
          en: "exaggerated shocked"
        },
        value: "exaggerated shocked"
      }
    ],

    description: {
      ar: "وجه مصدوم على خلفية زاهية مثل الصور المصغرة في يوتيوب، ويمكنك تغيير الشخص ولون الخلفية والتعبير.",
      en: "A shocked face on a bright background like YouTube thumbnails. Change the person, background and expression."
    },

    tips: {
      ar: "اترك مساحة فارغة في أحد جانبي الصورة لوضع عنوان الفيديو، واختر مقاسًا عريضًا 16:9.",
      en: "Leave empty space on one side for your video title, and choose a wide 16:9 size."
    },

    searchTerms: [
      "thumbnail",
      "صورة مصغرة",
      "ثامبنيل",
      "مصدوم",
      "وجه مصدوم",
      "يوتيوب",
      "shocked face"
    ]
  },

  {
    id: "logo-fox",
    style: "logo",
    addedAt: "2026-12-30",
    uses: ["business", "profile", "social"],
    similar: ["character-robot"],
    image: "images/logo-fox.jpg",

    name: {
      ar: "شعار حيوان بسيط",
      en: "Minimal Animal Logo"
    },

    prompt: 'Minimal {animal} head logo, geometric shapes, {colors} gradient, flat vector style, plain white background, clean and professional, with the text "{brand}" below it',

    variables: [
      {
        key: "animal",
        label: {
          ar: "الحيوان",
          en: "animal"
        },
        display: {
          ar: "ثعلب",
          en: "fox"
        },
        value: "fox"
      },
      {
        key: "colors",
        label: {
          ar: "الألوان",
          en: "colors"
        },
        display: {
          ar: "برتقالي وكحلي",
          en: "orange and dark blue"
        },
        value: "orange and dark blue"
      },
      {
        key: "brand",
        label: {
          ar: "اسم العلامة",
          en: "brand name"
        },
        display: {
          ar: "Wasfha",
          en: "Wasfha"
        },
        value: "Wasfha",
        raw: true
      }
    ],

    description: {
      ar: "شعار على هيئة رأس حيوان بأشكال هندسية بسيطة. غيّر الحيوان والألوان واكتب اسم علامتك التجارية داخل الوصف.",
      en: "An animal head logo in simple geometric shapes. Change the animal, colors and brand name inside the prompt."
    },

    tips: {
      ar: "الخلفية البيضاء تسهل إزالتها لاحقًا. إذا لم ترد ظهور الاسم، امسحه من داخل الوصف واترك مكانه فارغًا.",
      en: "The white background is easy to remove later. Delete the name inside the prompt if you don't want text."
    },

    searchTerms: [
      "logo",
      "شعار",
      "لوجو",
      "ثعلب",
      "اسد",
      "ذئب",
      "fox",
      "علامة تجارية",
      "بسيط",
      "minimal",
      "هوية"
    ]
  },

  {
    id: "character-robot",
    style: "character",
    addedAt: "2026-12-30",
    uses: ["profile", "social", "youtube"],
    similar: ["logo-fox", "anime-rain"],
    image: "images/character-robot.jpg",

    name: {
      ar: "شخصية صغيرة لطيفة",
      en: "Cute Little Character"
    },

    prompt: "Cute small {character} character with big eyes, {action}, soft studio lighting, plain {background} background, 3D render, Pixar style",

    variables: [
      {
        key: "character",
        label: {
          ar: "الشخصية",
          en: "character"
        },
        display: {
          ar: "روبوت",
          en: "robot"
        },
        value: "robot"
      },
      {
        key: "action",
        label: {
          ar: "الحركة",
          en: "action"
        },
        display: {
          ar: "يلوّح بيده",
          en: "waving hello"
        },
        value: "waving hello"
      },
      {
        key: "background",
        label: {
          ar: "لون الخلفية",
          en: "background color"
        },
        display: {
          ar: "وردي فاتح",
          en: "pastel pink"
        },
        value: "pastel pink"
      }
    ],

    description: {
      ar: "شخصية صغيرة لطيفة مرسومة بأسلوب أفلام الرسوم المتحركة ثلاثية الأبعاد، ويمكنك تغيير الشخصية وحركتها ولون الخلفية.",
      en: "A cute little character in a 3D animation style. Change the character, action and background color."
    },

    tips: {
      ar: "هذه الصور مناسبة جدًا للصور الشخصية وملصقات المحادثات.",
      en: "These images work great as profile pictures and chat stickers."
    },

    searchTerms: [
      "robot",
      "روبوت",
      "شخصية",
      "لطيف",
      "قطة",
      "باندا",
      "3d",
      "بيكسار",
      "pixar",
      "character"
    ]
  },

  {
    id: "floating-island",
    style: "landscape",
    addedAt: "2026-12-30",
    uses: ["wallpaper", "social", "general"],
    similar: ["future-city"],
    image: "images/floating-island.jpg",

    name: {
      ar: "جزيرة عائمة في السماء",
      en: "Floating Island in the Sky"
    },

    prompt: "Magical floating island in the sky with a waterfall falling into the clouds, {building} on top, {time}, dreamy fantasy landscape, ultra detailed",

    variables: [
      {
        key: "building",
        label: {
          ar: "ما فوق الجزيرة",
          en: "on top"
        },
        display: {
          ar: "قلعة صغيرة",
          en: "small castle"
        },
        value: "small castle"
      },
      {
        key: "time",
        label: {
          ar: "الوقت",
          en: "time"
        },
        display: {
          ar: "ألوان الغروب",
          en: "sunset colors"
        },
        value: "sunset colors"
      }
    ],

    description: {
      ar: "جزيرة سحرية عائمة في السماء ينساب منها شلال نحو السحاب، ويمكنك تغيير ما يوجد فوقها ووقت المشهد.",
      en: "A magical floating island with a waterfall into the clouds. Change what's on top and the time."
    },

    tips: {
      ar: "للحصول على خلفية هاتف جميلة، اختر مقاسًا طوليًا قبل لصق الوصف.",
      en: "For a nice phone wallpaper, choose a vertical size before pasting the prompt."
    },

    searchTerms: [
      "floating island",
      "جزيرة عائمة",
      "جزيرة في السماء",
      "شلال",
      "قلعة",
      "سحاب",
      "خيالي",
      "fantasy",
      "طبيعة"
    ]
  }
];

const styles = [
  "all",
  "anime",
  "realistic",
  "thumbnail",
  "logo",
  "character",
  "landscape"
];

const uses = [
  "profile",
  "youtube",
  "social",
  "wallpaper",
  "business",
  "general"
];

const synonyms = {
  "فتاة": ["بنت", "girl"],
  "شاب": ["رجل", "man", "boy"],
  "مدينة": ["شارع", "ابراج", "city"],
  "ليل": ["ليلي", "night"],
  "مطر": ["ممطر", "rain"],
  "شعار": ["لوجو", "logo"],
  "شخصية": ["character"],
  "طبيعة": ["منظر", "landscape"],
  "واقعي": ["حقيقي", "realistic"],
  "مصدوم": ["متفاجئ", "shocked"],
  "anime": ["cartoon", "انمي"],
  "logo": ["brand", "شعار"],
  "city": ["street", "مدينة"],
  "rain": ["wet", "مطر"],
  "cute": ["لطيف"],
  "fantasy": ["magic", "خيالي", "سحري"]
};

/* القيم القابلة للتعديل */

function defaultValues(item) {
  const values = {};

  (item.variables || []).forEach(variable => {
    values[variable.key] = variable.display[lang];
  });

  return values;
}

function buildPrompt(item, values = defaultValues(item)) {
  let result = item.prompt;

  (item.variables || []).forEach(variable => {
    const typed = String(values[variable.key] ?? "").trim();

    let finalValue;

    if (!typed) {
      finalValue = "";
    } else if (
      typed === variable.display.ar ||
      typed === variable.display.en
    ) {
      finalValue = variable.value;
    } else if (variable.raw) {
      finalValue = typed;
    } else {
      finalValue = translateCustom(typed);
    }

    result = result
      .split("{" + variable.key + "}")
      .join(finalValue);
  });

  return result
    .replace(/, with the text "" below it/g, "")
    .replace(/\s+/g, " ")
    .replace(/\s+,/g, ",")
    .trim();
}

/* الأدوات الأساسية */

const $ = id => document.getElementById(id);

function escapeHTML(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char])
  );
}

function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

let lang = readStorage("wasfha-language", "ar");

if (!dict[lang]) {
  lang = "ar";
}

let favorites = new Set(
  readStorage("wasfha-favorites", [])
);

let style = "all";
let use = "all";
let query = "";
let current = null;

const t = key => dict[lang][key] || key;

/* تغيير اللغة */

function setLanguage(value) {
  lang = value;

  saveStorage("wasfha-language", lang);

  document.documentElement.lang = lang;
  document.documentElement.dir =
    lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-t]").forEach(element => {
    const value = t(element.dataset.t);

    if (element.dataset.t === "hero") {
      element.innerHTML = value;
    } else {
      element.textContent = value;
    }
  });

  document.querySelectorAll("[data-ph]").forEach(element => {
    element.placeholder = t(element.dataset.ph);
  });

  $("languageToggle").textContent =
    lang === "ar" ? "EN" : "AR";

  $("languageToggle").setAttribute(
    "aria-label",
    lang === "ar"
      ? "Switch to English"
      : "التبديل إلى العربية"
  );

  render();
  route(false);
}

$("languageToggle").onclick = () => {
  setLanguage(lang === "ar" ? "en" : "ar");
};

/* البحث الذكي */

function normalizeText(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function calculateScore(item) {
  const q = normalizeText(query);

  if (!q) return 1;

  const words = q.split(" ")
    .filter(word => word.length > 1);

  if (!words.length) return 0;

  const expanded = new Set(words);

  words.forEach(word => {
    Object.entries(synonyms).forEach(([key, values]) => {
      const group = [key, ...values].map(normalizeText);

      if (group.includes(word)) {
        group.forEach(entry => expanded.add(entry));
      }
    });
  });

  const variableText = (item.variables || []).flatMap(
    variable => [
      variable.label.ar,
      variable.label.en,
      variable.display.ar,
      variable.display.en,
      variable.value
    ]
  );

  const text = normalizeText([
    Object.values(item.name),
    Object.values(item.description),
    buildPrompt(item),
    item.searchTerms,
    item.style,
    item.uses,
    variableText
  ].flat(Infinity).join(" "));

  const tokens = new Set(text.split(" "));

  const direct = words.filter(
    word => tokens.has(word)
  ).length;

  const extra = [...expanded].filter(
    word => tokens.has(word)
  ).length;

  return direct / words.length * 70 +
    extra / expanded.size * 30 +
    (text.includes(q) ? 15 : 0);
}

function isNew(item) {
  if (!item.addedAt) return false;

  const age = Date.now() -
    Date.parse(item.addedAt + "T00:00:00");

  return age >= 0 && age < 30 * 86400000;
}

function promptURL(id) {
  const url = new URL(location.href);

  url.hash = "";
  url.searchParams.set("prompt", id);

  return url.href;
}

/* أزرار التصنيفات */

function filterButtons(
  id,
  items,
  active,
  onSelect,
  counts
) {
  const box = $(id);

  box.replaceChildren();

  items.forEach(key => {
    const button = document.createElement("button");

    button.className =
      key === active ? "active" : "";

    button.setAttribute(
      "aria-pressed",
      key === active
    );

    button.innerHTML =
      escapeHTML(t(key)) +
      (counts
        ? `<span class="category-count">${counts(key)}</span>`
        : "");

    button.onclick = () => onSelect(key);

    box.append(button);
  });
}

/* نسخ الوصف */

function notify(button, text) {
  button.textContent = text;

  setTimeout(() => {
    if (button.isConnected) {
      button.textContent = button.dataset.label;
    }
  }, 1600);
}

async function copyText(text, button, successKey) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    try {
      const input = document.createElement("textarea");

      input.value = text;
      input.style.position = "fixed";
      input.style.opacity = "0";

      document.body.append(input);

      input.select();

      const success = document.execCommand("copy");

      input.remove();

      if (!success) throw new Error();
    } catch {
      notify(button, t("copyError"));
      return;
    }
  }

  notify(button, t(successKey));
}

function copyButton(item, className = "", getText) {
  const button = document.createElement("button");

  button.className = className;
  button.textContent = t("copy");
  button.dataset.label = t("copy");

  button.onclick = event => {
    event.preventDefault();
    event.stopPropagation();

    copyText(
      getText ? getText() : buildPrompt(item),
      button,
      "copied"
    );
  };

  return button;
}

/* المفضلة */

function favoriteButton(item, className = "") {
  const button = document.createElement("button");

  const update = () => {
    const saved = favorites.has(item.id);

    button.className =
      "favorite " +
      className +
      (saved ? " active" : "");

    button.textContent = saved ? "♥" : "♡";

    button.setAttribute("aria-pressed", saved);

    button.setAttribute(
      "aria-label",
      t(saved ? "removed" : "added")
    );

    button.title = t(
      saved ? "removed" : "added"
    );
  };

  update();

  button.onclick = event => {
    event.preventDefault();
    event.stopPropagation();

    if (favorites.has(item.id)) {
      favorites.delete(item.id);
    } else {
      favorites.add(item.id);
    }

    saveStorage(
      "wasfha-favorites",
      [...favorites]
    );

    render();

    if (current) {
      update();
    }
  };

  return button;
}

/* إنشاء كروت الأوصاف */

function createCard(item) {
  const card = document.createElement("article");

  card.className = "prompt-card";

  card.innerHTML = `
    <a href="${escapeHTML(promptURL(item.id))}">
      <div class="prompt-preview">
        <img
          src="${escapeHTML(item.image)}"
          alt="${escapeHTML(item.name[lang])}"
          loading="lazy"
        >

        <span class="preview-label">
          ${escapeHTML(t(item.style))}
        </span>

        ${isNew(item)
          ? '<span class="new-badge">NEW</span>'
          : ""}
      </div>

      <div class="prompt-card-info">
        <span class="prompt-card-style">
          ${escapeHTML(t(item.style))}
        </span>

        <h3>${escapeHTML(item.name[lang])}</h3>

        <span class="prompt-card-open">
          ${escapeHTML(t("details"))}
        </span>
      </div>
    </a>
  `;

  card.append(
    copyButton(item, "card-copy"),
    favoriteButton(item, "card-favorite")
  );

  return card;
}

/* عرض المكتبة */

function render() {
  filterButtons(
    "styleList",
    [...styles, "favorites"],
    style,
    key => {
      style = key;
      render();
    },
    key => {
      if (key === "all") {
        return prompts.length;
      }

      if (key === "favorites") {
        return prompts.filter(
          item => favorites.has(item.id)
        ).length;
      }

      return prompts.filter(
        item => item.style === key
      ).length;
    }
  );

  filterButtons(
    "usageList",
    ["all", ...uses],
    use,
    key => {
      use = key;
      render();
    }
  );

  const filtered = prompts
    .filter(item => {
      const styleMatch =
        style === "all" ||
        (style === "favorites"
          ? favorites.has(item.id)
          : item.style === style);

      const useMatch =
        use === "all" ||
        item.uses?.includes(use);

      return styleMatch && useMatch;
    })
    .map(item => ({
      item,
      score: calculateScore(item)
    }))
    .filter(entry => entry.score > 0)
    .sort((a, b) => {
      if (
        query.trim() &&
        b.score !== a.score
      ) {
        return b.score - a.score;
      }

      return String(b.item.addedAt || "")
        .localeCompare(
          String(a.item.addedAt || "")
        );
    })
    .map(entry => entry.item);

  $("promptsCount").textContent =
    String(prompts.length).padStart(2, "0");

  $("resultsNumber").textContent =
    filtered.length;

  $("resultsTitle").textContent =
    query.trim()
      ? t("results")
      : style === "favorites"
      ? t("favorites")
      : use !== "all"
      ? t(use)
      : t(style);

  $("clearSearch").hidden =
    !query.trim();

  $("promptsGrid").replaceChildren();

  $("promptsGrid").hidden =
    !filtered.length;

  $("emptyState").hidden =
    !!prompts.length;

  $("noResults").hidden =
    !!filtered.length || !prompts.length;

  $("noResultsText").textContent =
    style === "favorites" && !query
      ? t("noFavorites")
      : t("noResults");

  filtered.forEach(item => {
    $("promptsGrid").append(
      createCard(item)
    );
  });
}

/* أحداث البحث */

$("promptSearch").oninput = event => {
  query = event.target.value;
  render();
};

$("clearSearch").onclick = () => {
  $("promptSearch").value = "";
  query = "";

  render();

  $("promptSearch").focus();
};

$("resetSearch").onclick = () => {
  $("promptSearch").value = "";

  query = "";
  style = "all";
  use = "all";

  render();

  $("promptSearch").focus();
};

/* مشاركة الرابط */

async function sharePrompt(item, button) {
  const url = promptURL(item.id);

  if (navigator.share) {
    try {
      await navigator.share({
        title: item.name[lang] + " | Wasfha",
        text: item.description[lang],
        url
      });

      return;
    } catch (error) {
      if (error?.name === "AbortError") {
        return;
      }
    }
  }

  copyText(url, button, "copiedLink");
}

function actionButton(label, callback) {
  const button = document.createElement("button");

  button.textContent = t(label);
  button.dataset.label = t(label);

  button.onclick = () => callback(button);

  return button;
}

/* صفحة الوصف المستقلة */

function route(scroll = true) {
  const id = new URL(location.href)
    .searchParams.get("prompt");

  current = id
    ? prompts.find(item => item.id === id) || null
    : null;

  $("homeView").hidden = Boolean(id);
  $("detailView").hidden = !id;

  document.title = current
    ? current.name[lang] + " | Wasfha"
    : "Wasfha";

  if (!id) {
    if (scroll) {
      window.scrollTo(0, 0);
    }

    return;
  }

  const box = $("detailContent");

  box.replaceChildren();

  if (!current) {
    box.textContent = t("notFound");
    return;
  }

  const item = current;
  const values = defaultValues(item);

  const layout = document.createElement("div");

  layout.className = "detail-layout";

  layout.innerHTML = `
    <img
      class="detail-image"
      src="${escapeHTML(item.image)}"
      alt="${escapeHTML(item.name[lang])}"
    >

    <div class="detail-info">
      <span class="tag">
        ${escapeHTML(t(item.style))}
      </span>

      <h1>${escapeHTML(item.name[lang])}</h1>

      <p>${escapeHTML(item.description[lang])}</p>

      <h3>${escapeHTML(t("promptText"))}</h3>

      <p class="muted customize-hint">
        ${escapeHTML(t("customizeHint"))}
      </p>

      <div class="prompt-box"></div>

      <div class="detail-actions"></div>

      <h3>${escapeHTML(t("tips"))}</h3>

      <p>${escapeHTML(item.tips[lang])}</p>

      <div class="tags">
        ${(item.uses || []).map(entry =>
          `<span class="tag">${escapeHTML(t(entry))}</span>`
        ).join("")}
      </div>
    </div>
  `;

  box.append(layout);

  /* الكلمات الملونة داخل الوصف */

  const promptBox =
    layout.querySelector(".prompt-box");

  const parts =
    item.prompt.split(/\{(\w+)\}/g);

  parts.forEach((part, index) => {
    if (index % 2 === 0) {
      promptBox.append(
        document.createTextNode(part)
      );

      return;
    }

    const variable = (item.variables || [])
      .find(entry => entry.key === part);

    if (!variable) return;

    const token = document.createElement("span");

    token.className = "custom-token";
    token.contentEditable = "true";
    token.spellcheck = false;

    token.textContent =
      values[variable.key];

    token.title =
      variable.label[lang];

    token.setAttribute(
      "aria-label",
      variable.label[lang]
    );

    token.dataset.placeholder =
      variable.label[lang];

    token.addEventListener("input", () => {
      values[variable.key] =
        token.textContent;
    });

    token.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        token.blur();
      }
    });

    token.addEventListener("paste", event => {
      event.preventDefault();

      const text = event.clipboardData
        .getData("text/plain");

      document.execCommand(
        "insertText",
        false,
        text
      );
    });

    promptBox.append(token);
  });

  layout.querySelector(".detail-actions").append(
    copyButton(
      item,
      "main-copy",
      () => buildPrompt(item, values)
    ),

    favoriteButton(item),

    actionButton(
      "share",
      button => sharePrompt(item, button)
    )
  );

  /* الأوصاف المشابهة */

  const section = document.createElement("section");

  section.className = "similar";

  section.innerHTML = `
    <h2>${escapeHTML(t("similar"))}</h2>
  `;

  const similar = prompts.filter(entry =>
    entry.id !== item.id &&
    (
      (item.similar || []).includes(entry.id) ||
      entry.style === item.style
    )
  );

  if (similar.length) {
    const grid = document.createElement("div");

    grid.className = "grid";

    similar.forEach(entry => {
      grid.append(createCard(entry));
    });

    section.append(grid);
  } else {
    const message = document.createElement("p");

    message.className = "muted";
    message.textContent = t("noSimilar");

    section.append(message);
  }

  box.append(section);

  if (scroll) {
    window.scrollTo(0, 0);
  }
}

/* العودة إلى المكتبة */

$("backButton").onclick = () => {
  const url = new URL(location.href);

  url.searchParams.delete("prompt");
  url.hash = "library";

  location.href = url.href;
};

window.addEventListener("popstate", () => {
  route();
});

/* تشغيل الموقع */

setLanguage(lang);
