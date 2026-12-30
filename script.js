/* WASFHA - TRANSLATIONS */

const dict = {
  ar: {
    home: "الرئيسية", library: "مكتبة الأوصاف", about: "عن الموقع",
    hero: "اصنع الصورة التي تتخيلها <span>بوصف جاهز.</span>",
    intro: "هل رأيت صورة مصنوعة بالذكاء الاصطناعي وتريد صنع صورة مثلها؟ خذ وصفها وانسخه مباشرة.",
    explore: "استكشف المكتبة", prompts: "وصف",
    search: "صِف الصورة التي تريد صنعها...",
    hint: "اكتب وصف الصورة التي تتخيلها، وسنعرض لك أقرب الأوصاف الجاهزة لها.",
    styles: "أنواع الصور", uses: "تصفح حسب الاستخدام",
    empty: "أوصاف جديدة قادمة قريبًا!", reset: "عرض جميع الأوصاف",
    aboutText: "مكتبة أوصاف جاهزة تساعدك على صنع صور بالذكاء الاصطناعي دون أن تحتار فيما تكتبه.",
    back: "← العودة إلى المكتبة", all: "الكل",
    anime: "أنمي", realistic: "واقعي", thumbnail: "صورة مصغرة",
    logo: "شعار", character: "شخصية", landscape: "طبيعة ومناظر",
    profile: "صورة شخصية", youtube: "يوتيوب", social: "وسائل التواصل",
    wallpaper: "خلفية", business: "العمل والعلامات التجارية", general: "عام",
    favorites: "المفضلة", results: "نتائج البحث", details: "عرض الوصف",
    promptText: "الوصف الجاهز", tips: "نصائح للحصول على نتيجة مشابهة",
    customize: "خصّص الوصف على ذوقك",
    customizeHint: "غيّر الاختيارات وسيتعدل الوصف تلقائيًا قبل نسخه.",
    similar: "أوصاف مشابهة", noSimilar: "لا توجد أوصاف مشابهة متاحة حاليًا.",
    noResults: "لم نعثر على وصف مناسب.",
    noFavorites: "لم تضف أي أوصاف إلى المفضلة بعد.",
    copy: "نسخ الوصف", copied: "تم النسخ!",
    share: "مشاركة الرابط", copiedLink: "تم نسخ الرابط!",
    added: "إضافة إلى المفضلة", removed: "إزالة من المفضلة",
    notFound: "الوصف غير موجود.", copyError: "لم يتم النسخ، حاول مرة أخرى.",
    requestTitle: "لا تجد الوصف الذي تبحث عنه؟",
    requestText: "صِف الصورة التي تريد صنعها، وسنحاول إضافة وصفها إلى المكتبة قريبًا.",
    requestButton: "اطلب وصفًا"
  },
  en: {
    home: "Home", library: "Prompts Library", about: "About",
    hero: "Create the image in your head <span>with a ready prompt.</span>",
    intro: "Saw an AI image and want one like it? Take its prompt and copy it right away.",
    explore: "Explore Library", prompts: "PROMPTS",
    search: "Describe the image you want to create...",
    hint: "Describe the image in your head, and we'll find the closest ready-made prompts.",
    styles: "Image Styles", uses: "Browse by usage",
    empty: "New prompts are coming soon!", reset: "Show All Prompts",
    aboutText: "A library of ready-made prompts that helps you create AI images without wondering what to write.",
    back: "← Back to Library", all: "All",
    anime: "Anime", realistic: "Realistic", thumbnail: "Thumbnail",
    logo: "Logo", character: "Character", landscape: "Landscape",
    profile: "Profile Picture", youtube: "YouTube", social: "Social Media",
    wallpaper: "Wallpaper", business: "Business & Brand", general: "General",
    favorites: "Favorites", results: "Search Results", details: "View Prompt",
    promptText: "Ready-Made Prompt", tips: "Tips to get a similar result",
    customize: "Customize It Your Way",
    customizeHint: "Change the options and the prompt updates automatically before you copy it.",
    similar: "Similar Prompts", noSimilar: "No similar prompts are available yet.",
    noResults: "No matching prompts found.",
    noFavorites: "You have not added any favorites yet.",
    copy: "Copy Prompt", copied: "Copied!",
    share: "Share Link", copiedLink: "Link copied!",
    added: "Add to favorites", removed: "Remove from favorites",
    notFound: "Prompt not found.", copyError: "Copy failed. Please try again.",
    requestTitle: "Can't find the prompt you're looking for?",
    requestText: "Describe the image you want to create, and we'll try to add its prompt soon.",
    requestButton: "Request a Prompt"
  }
};

/* PROMPT DATA */

const prompts = [
  {
    id: "anime-rain", style: "anime", addedAt: "2026-12-30",
    uses: ["profile", "social", "wallpaper"], similar: ["character-robot"],
    image: "images/anime-rain.jpg",
    name: { ar: "فتاة أنمي تحت المطر", en: "Anime Girl in the Rain" },
    prompt: "Anime girl with {hair} hair standing in the rain at night, holding a transparent umbrella, {place}, {expression} expression, cinematic lighting, detailed anime style, vibrant colors",
    variables: [
      { key: "hair", label: { ar: "لون الشعر", en: "Hair color" }, options: [
        { value: "long black", ar: "أسود طويل", en: "Long black" },
        { value: "long blonde", ar: "أشقر طويل", en: "Long blonde" },
        { value: "pink", ar: "وردي", en: "Pink" },
        { value: "blue", ar: "أزرق", en: "Blue" },
        { value: "short brown", ar: "بني قصير", en: "Short brown" }
      ]},
      { key: "expression", label: { ar: "التعبير", en: "Expression" }, options: [
        { value: "sad and calm", ar: "حزينة وهادئة", en: "Sad and calm" },
        { value: "happy smiling", ar: "سعيدة ومبتسمة", en: "Happy smiling" },
        { value: "confident", ar: "واثقة", en: "Confident" },
        { value: "shy blushing", ar: "خجولة", en: "Shy" }
      ]},
      { key: "place", label: { ar: "المكان", en: "Place" }, options: [
        { value: "wet city street with neon reflections", ar: "شارع مدينة بأضواء النيون", en: "Neon city street" },
        { value: "quiet train station", ar: "محطة قطار هادئة", en: "Train station" },
        { value: "green park with trees", ar: "حديقة خضراء", en: "Green park" },
        { value: "old Japanese street", ar: "شارع ياباني قديم", en: "Old Japanese street" }
      ]}
    ],
    description: {
      ar: "فتاة أنمي تقف تحت المطر ليلًا، ويمكنك تغيير لون شعرها وتعبيرها والمكان من خانات التخصيص.",
      en: "An anime girl standing in the rain at night. Change her hair, expression and place from the options."
    },
    tips: {
      ar: "لتقريب الوجه، اختر مقاسًا طوليًا في موقع توليد الصور قبل لصق الوصف.",
      en: "For a closer face, choose a vertical size in the image generator before pasting the prompt."
    },
    searchTerms: ["anime girl rain", "فتاة انمي مطر", "انمي تحت المطر", "مطر", "نيون", "حزينة", "umbrella", "مظلة"]
  },
  {
    id: "future-city", style: "realistic", addedAt: "2026-12-30",
    uses: ["wallpaper", "social", "general"], similar: ["floating-island"],
    image: "images/future-city.jpg",
    name: { ar: "مدينة مستقبلية واقعية", en: "Realistic Futuristic City" },
    prompt: "Photorealistic futuristic city {time}, {vehicle} between glass skyscrapers, {light}, ultra detailed, cinematic wide shot",
    variables: [
      { key: "time", label: { ar: "الوقت", en: "Time" }, options: [
        { value: "at sunset", ar: "وقت الغروب", en: "Sunset" },
        { value: "at night with neon lights", ar: "ليلًا بأضواء النيون", en: "Neon night" },
        { value: "in the morning", ar: "في الصباح", en: "Morning" }
      ]},
      { key: "vehicle", label: { ar: "المركبات", en: "Vehicles" }, options: [
        { value: "flying cars", ar: "سيارات طائرة", en: "Flying cars" },
        { value: "small flying trains", ar: "قطارات طائرة صغيرة", en: "Flying trains" },
        { value: "drones", ar: "طائرات مسيّرة", en: "Drones" }
      ]},
      { key: "light", label: { ar: "الإضاءة", en: "Lighting" }, options: [
        { value: "golden light and light fog", ar: "إضاءة ذهبية وضباب خفيف", en: "Golden light and fog" },
        { value: "blue and purple neon glow", ar: "توهج أزرق وبنفسجي", en: "Blue and purple glow" },
        { value: "clear bright daylight", ar: "ضوء نهار صافٍ", en: "Bright daylight" }
      ]}
    ],
    description: {
      ar: "مدينة من المستقبل تحلق فيها المركبات بين الأبراج الزجاجية، ويمكنك تغيير الوقت والإضاءة.",
      en: "A futuristic city with flying vehicles between glass towers. Change the time and lighting."
    },
    tips: {
      ar: "إذا أردتها خلفية للهاتف، اختر مقاسًا طوليًا في موقع توليد الصور قبل لصق الوصف.",
      en: "For a phone wallpaper, choose a vertical size in the image generator before pasting the prompt."
    },
    searchTerms: ["futuristic city", "مدينة مستقبلية", "مستقبل", "سيارات طائرة", "ابراج", "غروب", "واقعي", "خيال علمي"]
  },
  {
    id: "thumbnail-shocked", style: "thumbnail", addedAt: "2026-12-30",
    uses: ["youtube", "social"], similar: ["anime-rain"],
    image: "images/thumbnail-shocked.jpg",
    name: { ar: "وجه مصدوم لصورة مصغرة", en: "Shocked Face Thumbnail" },
    prompt: "{person} with wide eyes and open mouth, hands on head, {background} background, {expression} expression, YouTube thumbnail style, high contrast, studio lighting",
    variables: [
      { key: "person", label: { ar: "الشخص", en: "Person" }, options: [
        { value: "Shocked young man", ar: "شاب مصدوم", en: "Shocked young man" },
        { value: "Shocked young woman", ar: "فتاة مصدومة", en: "Shocked young woman" },
        { value: "Shocked cartoon boy", ar: "ولد كرتوني مصدوم", en: "Cartoon boy" }
      ]},
      { key: "background", label: { ar: "لون الخلفية", en: "Background color" }, options: [
        { value: "bright yellow", ar: "أصفر زاهٍ", en: "Bright yellow" },
        { value: "bright red", ar: "أحمر زاهٍ", en: "Bright red" },
        { value: "bright blue", ar: "أزرق زاهٍ", en: "Bright blue" },
        { value: "bright green", ar: "أخضر زاهٍ", en: "Bright green" }
      ]},
      { key: "expression", label: { ar: "التعبير", en: "Expression" }, options: [
        { value: "exaggerated shocked", ar: "صدمة مبالغ فيها", en: "Exaggerated shock" },
        { value: "amazed happy", ar: "اندهاش سعيد", en: "Amazed and happy" },
        { value: "scared", ar: "خوف", en: "Scared" }
      ]}
    ],
    description: {
      ar: "وجه مصدوم على خلفية زاهية مثل الصور المصغرة في يوتيوب، ويمكنك تغيير الشخص ولون الخلفية.",
      en: "A shocked face on a bright background like YouTube thumbnails. Change the person and background color."
    },
    tips: {
      ar: "اترك مساحة فارغة في أحد جانبي الصورة لوضع عنوان الفيديو، واختر مقاسًا عريضًا 16:9.",
      en: "Leave empty space on one side for your video title, and choose a wide 16:9 size."
    },
    searchTerms: ["thumbnail", "صورة مصغرة", "ثامبنيل", "مصدوم", "وجه مصدوم", "يوتيوب", "shocked face"]
  },
  {
    id: "logo-fox", style: "logo", addedAt: "2026-12-30",
    uses: ["business", "profile", "social"], similar: ["character-robot"],
    image: "images/logo-fox.jpg",
    name: { ar: "شعار حيوان بسيط", en: "Minimal Animal Logo" },
    prompt: "Minimal {animal} head logo, geometric shapes, {colors} gradient, flat vector style, plain white background, clean and professional, with the text \"{brand}\" below it",
    variables: [
      { key: "animal", label: { ar: "الحيوان", en: "Animal" }, options: [
        { value: "fox", ar: "ثعلب", en: "Fox" },
        { value: "lion", ar: "أسد", en: "Lion" },
        { value: "wolf", ar: "ذئب", en: "Wolf" },
        { value: "eagle", ar: "نسر", en: "Eagle" },
        { value: "cat", ar: "قطة", en: "Cat" },
        { value: "horse", ar: "حصان", en: "Horse" }
      ]},
      { key: "colors", label: { ar: "الألوان", en: "Colors" }, options: [
        { value: "orange and dark blue", ar: "برتقالي وكحلي", en: "Orange and dark blue" },
        { value: "black and gold", ar: "أسود وذهبي", en: "Black and gold" },
        { value: "purple and blue", ar: "بنفسجي وأزرق", en: "Purple and blue" },
        { value: "green and black", ar: "أخضر وأسود", en: "Green and black" },
        { value: "red and black", ar: "أحمر وأسود", en: "Red and black" }
      ]},
      { key: "brand", type: "text", default: "Wasfha",
        label: { ar: "اسم العلامة التجارية", en: "Brand name" } }
    ],
    description: {
      ar: "شعار على هيئة رأس حيوان بأشكال هندسية بسيطة. اختر الحيوان والألوان واكتب اسم علامتك التجارية.",
      en: "An animal head logo in simple geometric shapes. Pick the animal, colors and write your brand name."
    },
    tips: {
      ar: "الخلفية البيضاء تسهل إزالتها لاحقًا. إذا لم ترد ظهور الاسم، احذفه من الخانة واتركها فارغة.",
      en: "The white background is easy to remove later. Leave the name empty if you don't want text."
    },
    searchTerms: ["logo", "شعار", "لوجو", "ثعلب", "اسد", "ذئب", "fox", "علامة تجارية", "بسيط", "minimal", "هوية"]
  },
  {
    id: "character-robot", style: "character", addedAt: "2026-12-30",
    uses: ["profile", "social", "youtube"], similar: ["logo-fox", "anime-rain"],
    image: "images/character-robot.jpg",
    name: { ar: "شخصية صغيرة لطيفة", en: "Cute Little Character" },
    prompt: "Cute small {character} character with big eyes, {action}, soft studio lighting, plain {background} background, 3D render, Pixar style",
    variables: [
      { key: "character", label: { ar: "الشخصية", en: "Character" }, options: [
        { value: "robot", ar: "روبوت", en: "Robot" },
        { value: "cat", ar: "قطة", en: "Cat" },
        { value: "astronaut", ar: "رائد فضاء", en: "Astronaut" },
        { value: "dog", ar: "كلب", en: "Dog" },
        { value: "panda", ar: "باندا", en: "Panda" }
      ]},
      { key: "action", label: { ar: "الحركة", en: "Action" }, options: [
        { value: "waving hello", ar: "تلوّح بيدها", en: "Waving hello" },
        { value: "holding a cup of coffee", ar: "تمسك كوب قهوة", en: "Holding coffee" },
        { value: "playing a video game", ar: "تلعب لعبة فيديو", en: "Playing a game" },
        { value: "wearing headphones and dancing", ar: "ترتدي سماعات وترقص", en: "Dancing with headphones" }
      ]},
      { key: "background", label: { ar: "لون الخلفية", en: "Background color" }, options: [
        { value: "pastel pink", ar: "وردي فاتح", en: "Pastel pink" },
        { value: "pastel blue", ar: "أزرق فاتح", en: "Pastel blue" },
        { value: "pastel yellow", ar: "أصفر فاتح", en: "Pastel yellow" },
        { value: "white", ar: "أبيض", en: "White" }
      ]}
    ],
    description: {
      ar: "شخصية صغيرة لطيفة مرسومة بأسلوب أفلام الرسوم المتحركة ثلاثية الأبعاد، ويمكنك تغييرها وحركتها.",
      en: "A cute little character in a 3D animation style. Change the character and its action."
    },
    tips: {
      ar: "هذه الصور مناسبة جدًا للصور الشخصية وملصقات المحادثات.",
      en: "These images work great as profile pictures and chat stickers."
    },
    searchTerms: ["robot", "روبوت", "شخصية", "لطيف", "قطة", "باندا", "3d", "بيكسار", "pixar", "character"]
  },
  {
    id: "floating-island", style: "landscape", addedAt: "2026-12-30",
    uses: ["wallpaper", "social", "general"], similar: ["future-city"],
    image: "images/floating-island.jpg",
    name: { ar: "جزيرة عائمة في السماء", en: "Floating Island in the Sky" },
    prompt: "Magical floating island in the sky with a waterfall falling into the clouds, {building} on top, {time}, dreamy fantasy landscape, ultra detailed",
    variables: [
      { key: "building", label: { ar: "ما يوجد فوق الجزيرة", en: "On top of the island" }, options: [
        { value: "small castle", ar: "قلعة صغيرة", en: "Small castle" },
        { value: "cozy tree house", ar: "بيت على شجرة", en: "Tree house" },
        { value: "one big glowing tree", ar: "شجرة كبيرة مضيئة", en: "Glowing tree" },
        { value: "small village", ar: "قرية صغيرة", en: "Small village" }
      ]},
      { key: "time", label: { ar: "الوقت", en: "Time" }, options: [
        { value: "sunset colors", ar: "ألوان الغروب", en: "Sunset" },
        { value: "starry night sky", ar: "سماء ليلية مليئة بالنجوم", en: "Starry night" },
        { value: "bright morning light", ar: "ضوء صباح مشرق", en: "Bright morning" }
      ]}
    ],
    description: {
      ar: "جزيرة سحرية عائمة في السماء ينساب منها شلال نحو السحاب، ويمكنك تغيير ما يوجد فوقها ووقت المشهد.",
      en: "A magical floating island with a waterfall into the clouds. Change what's on top and the time."
    },
    tips: {
      ar: "للحصول على خلفية هاتف جميلة، اختر مقاسًا طوليًا قبل لصق الوصف.",
      en: "For a nice phone wallpaper, choose a vertical size before pasting the prompt."
    },
    searchTerms: ["floating island", "جزيرة عائمة", "جزيرة في السماء", "شلال", "قلعة", "سحاب", "خيالي", "fantasy", "طبيعة"]
  }
];

const styles = ["all", "anime", "realistic", "thumbnail", "logo", "character", "landscape"];
const uses = ["profile", "youtube", "social", "wallpaper", "business", "general"];

const synonyms = {
  "فتاة": ["بنت", "girl"], "شاب": ["رجل", "man", "boy"],
  "مدينة": ["شارع", "ابراج", "city"], "ليل": ["ليلي", "night"],
  "مطر": ["ممطر", "rain"], "شعار": ["لوجو", "logo"],
  "شخصية": ["character"], "طبيعة": ["منظر", "landscape"],
  "واقعي": ["حقيقي", "realistic"], "مصدوم": ["متفاجئ", "shocked"],
  "anime": ["cartoon", "انمي"], "logo": ["brand", "شعار"],
  "city": ["street", "مدينة"], "rain": ["wet", "مطر"],
  "cute": ["لطيف"], "fantasy": ["magic", "خيالي", "سحري"]
};

/* CUSTOMIZATION */

function defaultValues(item) {
  const values = {};
  (item.variables || []).forEach(variable => {
    values[variable.key] = variable.type === "text"
      ? (variable.default || "")
      : variable.options[0].value;
  });
  return values;
}

function buildPrompt(item, values = defaultValues(item)) {
  let result = item.prompt;
  (item.variables || []).forEach(variable => {
    const value = String(values[variable.key] ?? "").trim();
    result = result.split("{" + variable.key + "}").join(value);
  });
  return result
    .replace(/, with the text "" below it/g, "")
    .replace(/\s+/g, " ")
    .replace(/\s+,/g, ",")
    .trim();
}

/* HELPERS AND STATE */

const $ = id => document.getElementById(id);

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

function readStorage(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

function saveStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

let lang = readStorage("wasfha-language", "ar");
if (!dict[lang]) lang = "ar";

let favorites = new Set(readStorage("wasfha-favorites", []));
let style = "all", use = "all", query = "", current = null;

const t = key => dict[lang][key] || key;

/* LANGUAGE */

function setLanguage(value) {
  lang = value;
  saveStorage("wasfha-language", lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-t]").forEach(element => {
    const value = t(element.dataset.t);
    if (element.dataset.t === "hero") element.innerHTML = value;
    else element.textContent = value;
  });

  document.querySelectorAll("[data-ph]").forEach(element => {
    element.placeholder = t(element.dataset.ph);
  });

  $("languageToggle").textContent = lang === "ar" ? "EN" : "AR";
  $("languageToggle").setAttribute("aria-label",
    lang === "ar" ? "Switch to English" : "التبديل إلى العربية");

  render();
  route(false);
}

$("languageToggle").onclick = () => setLanguage(lang === "ar" ? "en" : "ar");

/* SMART SEARCH */

function normalizeText(text) {
  return String(text || "").toLowerCase()
    .replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ").trim();
}

function calculateScore(item) {
  const q = normalizeText(query);
  if (!q) return 1;

  const words = q.split(" ").filter(word => word.length > 1);
  if (!words.length) return 0;

  const expanded = new Set(words);
  words.forEach(word => {
    Object.entries(synonyms).forEach(([key, values]) => {
      const group = [key, ...values].map(normalizeText);
      if (group.includes(word)) group.forEach(entry => expanded.add(entry));
    });
  });

  const variableText = (item.variables || []).flatMap(variable =>
    variable.options
      ? variable.options.flatMap(option => [option.ar, option.en, option.value])
      : []);

  const text = normalizeText([
    Object.values(item.name), Object.values(item.description),
    buildPrompt(item), item.searchTerms, item.style, item.uses, variableText
  ].flat(Infinity).join(" "));

  const tokens = new Set(text.split(" "));
  const direct = words.filter(word => tokens.has(word)).length;
  const extra = [...expanded].filter(word => tokens.has(word)).length;

  return direct / words.length * 70 + extra / expanded.size * 30 +
    (text.includes(q) ? 15 : 0);
}

function isNew(item) {
  if (!item.addedAt) return false;
  const age = Date.now() - Date.parse(item.addedAt + "T00:00:00");
  return age >= 0 && age < 30 * 86400000;
}

function promptURL(id) {
  const url = new URL(location.href);
  url.hash = "";
  url.searchParams.set("prompt", id);
  return url.href;
}

/* FILTER BUTTONS */

function filterButtons(id, items, active, onSelect, counts) {
  const box = $(id);
  box.replaceChildren();

  items.forEach(key => {
    const button = document.createElement("button");
    button.className = key === active ? "active" : "";
    button.setAttribute("aria-pressed", key === active);
    button.innerHTML = escapeHTML(t(key)) +
      (counts ? `<span class="category-count">${counts(key)}</span>` : "");
    button.onclick = () => onSelect(key);
    box.append(button);
  });
}

/* COPY */

function notify(button, text) {
  button.textContent = text;
  setTimeout(() => {
    if (button.isConnected) button.textContent = button.dataset.label;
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
    copyText(getText ? getText() : buildPrompt(item), button, "copied");
  };
  return button;
}

/* FAVORITES */

function favoriteButton(item, className = "") {
  const button = document.createElement("button");

  const update = () => {
    const saved = favorites.has(item.id);
    button.className = "favorite " + className + (saved ? " active" : "");
    button.textContent = saved ? "♥" : "♡";
    button.setAttribute("aria-pressed", saved);
    button.setAttribute("aria-label", t(saved ? "removed" : "added"));
    button.title = t(saved ? "removed" : "added");
  };

  update();

  button.onclick = event => {
    event.preventDefault();
    event.stopPropagation();
    if (favorites.has(item.id)) favorites.delete(item.id);
    else favorites.add(item.id);
    saveStorage("wasfha-favorites", [...favorites]);
    render();
    if (current) update();
  };

  return button;
}

/* CREATE CARD */

function createCard(item) {
  const card = document.createElement("article");
  card.className = "prompt-card";

  card.innerHTML = `
    <a href="${escapeHTML(promptURL(item.id))}">
      <div class="prompt-preview">
        <img src="${escapeHTML(item.image)}"
             alt="${escapeHTML(item.name[lang])}" loading="lazy">
        <span class="preview-label style-${escapeHTML(item.style)}">
          ${escapeHTML(t(item.style))}
        </span>
        ${isNew(item) ? '<span class="new-badge">NEW</span>' : ""}
      </div>
      <div class="prompt-card-info">
        <span class="prompt-card-style">${escapeHTML(t(item.style))}</span>
        <h3>${escapeHTML(item.name[lang])}</h3>
        <span class="prompt-card-open">${escapeHTML(t("details"))} ←</span>
      </div>
    </a>`;

  card.append(copyButton(item, "card-copy"),
              favoriteButton(item, "card-favorite"));
  return card;
}

/* RENDER */

function render() {
  filterButtons("styleList", [...styles, "favorites"], style,
    key => { style = key; render(); },
    key => {
      if (key === "all") return prompts.length;
      if (key === "favorites")
        return prompts.filter(item => favorites.has(item.id)).length;
      return prompts.filter(item => item.style === key).length;
    });

  filterButtons("usageList", ["all", ...uses], use,
    key => { use = key; render(); });

  const filtered = prompts
    .filter(item => {
      const styleMatch = style === "all" ||
        (style === "favorites" ? favorites.has(item.id) : item.style === style);
      const useMatch = use === "all" || item.uses?.includes(use);
      return styleMatch && useMatch;
    })
    .map(item => ({ item, score: calculateScore(item) }))
    .filter(entry => entry.score > 0)
    .sort((a, b) => {
      if (query.trim() && b.score !== a.score) return b.score - a.score;
      return String(b.item.addedAt || "")
        .localeCompare(String(a.item.addedAt || ""));
    })
    .map(entry => entry.item);

  $("promptsCount").textContent = String(prompts.length).padStart(2, "0");
  $("resultsNumber").textContent = filtered.length;
  $("resultsTitle").textContent = query.trim() ? t("results")
    : style === "favorites" ? t("favorites")
    : use !== "all" ? t(use) : t(style);

  $("clearSearch").hidden = !query.trim();
  $("promptsGrid").replaceChildren();
  $("promptsGrid").hidden = !filtered.length;
  $("emptyState").hidden = !!prompts.length;
  $("noResults").hidden = !!filtered.length || !prompts.length;
  $("noResultsText").textContent =
    style === "favorites" && !query ? t("noFavorites") : t("noResults");

  filtered.forEach(item => $("promptsGrid").append(createCard(item)));
}

/* SEARCH EVENTS */

$("promptSearch").oninput = event => { query = event.target.value; render(); };

$("clearSearch").onclick = () => {
  $("promptSearch").value = ""; query = ""; render();
  $("promptSearch").focus();
};

$("resetSearch").onclick = () => {
  $("promptSearch").value = ""; query = "";
  style = "all"; use = "all"; render();
  $("promptSearch").focus();
};

/* SHARE */

async function sharePrompt(item, button) {
  const url = promptURL(item.id);
  if (navigator.share) {
    try {
      await navigator.share({
        title: item.name[lang] + " | Wasfha",
        text: item.description[lang], url
      });
      return;
    } catch (error) {
      if (error?.name === "AbortError") return;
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

/* DETAIL PAGE */

function route(scroll = true) {
  const id = new URL(location.href).searchParams.get("prompt");
  current = id ? prompts.find(item => item.id === id) || null : null;

  $("homeView").hidden = Boolean(id);
  $("detailView").hidden = !id;
  document.title = current ? current.name[lang] + " | Wasfha" : "Wasfha";

  if (!id) {
    if (scroll) window.scrollTo(0, 0);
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
    <img class="detail-image" src="${escapeHTML(item.image)}"
         alt="${escapeHTML(item.name[lang])}">
    <div class="detail-info">
      <span class="tag style-${escapeHTML(item.style)}">
        ${escapeHTML(t(item.style))}
      </span>
      <h1>${escapeHTML(item.name[lang])}</h1>
      <p>${escapeHTML(item.description[lang])}</p>

      <div class="customize">
        <h3>${escapeHTML(t("customize"))}</h3>
        <p class="muted">${escapeHTML(t("customizeHint"))}</p>
        <div class="customize-fields"></div>
      </div>

      <h3>${escapeHTML(t("promptText"))}</h3>
      <div class="prompt-box"></div>
      <div class="detail-actions"></div>
      <h3>${escapeHTML(t("tips"))}</h3>
      <p>${escapeHTML(item.tips[lang])}</p>
      <div class="tags">
        ${(item.uses || []).map(entry =>
          `<span class="tag">${escapeHTML(t(entry))}</span>`).join("")}
      </div>
    </div>`;

  box.append(layout);

  const promptBox = layout.querySelector(".prompt-box");
  const updatePrompt = () => {
    promptBox.textContent = buildPrompt(item, values);
  };
  updatePrompt();

  const fields = layout.querySelector(".customize-fields");

  (item.variables || []).forEach(variable => {
    const wrapper = document.createElement("label");
    wrapper.className = "customize-field";

    const label = document.createElement("span");
    label.textContent = variable.label[lang];
    wrapper.append(label);

    if (variable.type === "text") {
      const input = document.createElement("input");
      input.type = "text";
      input.value = values[variable.key];
      input.maxLength = 40;
      input.oninput = () => {
        values[variable.key] = input.value;
        updatePrompt();
      };
      wrapper.append(input);
    } else {
      const select = document.createElement("select");
      variable.options.forEach(option => {
        const element = document.createElement("option");
        element.value = option.value;
        element.textContent = option[lang];
        select.append(element);
      });
      select.value = values[variable.key];
      select.onchange = () => {
        values[variable.key] = select.value;
        updatePrompt();
      };
      wrapper.append(select);
    }

    fields.append(wrapper);
  });

  layout.querySelector(".detail-actions").append(
    copyButton(item, "main-copy", () => buildPrompt(item, values)),
    favoriteButton(item),
    actionButton("share", button => sharePrompt(item, button))
  );

  const section = document.createElement("section");
  section.className = "similar";
  section.innerHTML = `<h2>${escapeHTML(t("similar"))}</h2>`;

  const similar = prompts.filter(entry =>
    entry.id !== item.id &&
    ((item.similar || []).includes(entry.id) || entry.style === item.style));

  if (similar.length) {
    const grid = document.createElement("div");
    grid.className = "grid";
    similar.forEach(entry => grid.append(createCard(entry)));
    section.append(grid);
  } else {
    const message = document.createElement("p");
    message.className = "muted";
    message.textContent = t("noSimilar");
    section.append(message);
  }

  box.append(section);
  if (scroll) window.scrollTo(0, 0);
}

/* NAVIGATION */

$("backButton").onclick = () => {
  const url = new URL(location.href);
  url.searchParams.delete("prompt");
  url.hash = "library";
  location.href = url.href;
};

window.addEventListener("popstate", () => route());

/* INITIALIZE */

setLanguage(lang);
