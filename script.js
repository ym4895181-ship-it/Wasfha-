/* =========================================
   PROMPTFINDER - TRANSLATIONS
========================================= */

const dict = {
  ar: {
    home: "الرئيسية",
    library: "مكتبة الأوصاف",
    about: "عن الموقع",
    hero: "اعمل الصورة اللي في دماغك <span>بوصف جاهز.</span>",
    intro: "شفت صورة بالذكاء الاصطناعي وعايز تعمل زيها؟ خد الوصف بتاعها وانسخه على طول.",
    explore: "استكشف المكتبة",
    prompts: "وصف",
    search: "اوصف الصورة اللي عايز تعملها...",
    hint: "اكتب وصف الصورة اللي في دماغك، وهنطلعلك أقرب الأوصاف الجاهزة ليها.",
    styles: "أنواع الصور",
    uses: "هتستخدمها في إيه؟",
    empty: "أوصاف جديدة جاية قريب!",
    reset: "عرض كل الأوصاف",
    aboutText: "مكتبة أوصاف جاهزة تساعدك تعمل صور بالذكاء الاصطناعي من غير ما تحتار تكتب إيه.",
    back: "← العودة للمكتبة",
    all: "الكل",
    anime: "أنمي",
    realistic: "واقعي",
    thumbnail: "صورة مصغرة",
    logo: "شعار",
    character: "شخصية",
    landscape: "طبيعة ومناظر",
    profile: "صورة شخصية",
    youtube: "يوتيوب",
    social: "سوشيال ميديا",
    wallpaper: "خلفية",
    business: "شغل وبراند",
    general: "عام",
    favorites: "المفضلة",
    results: "نتائج البحث",
    details: "عرض الوصف",
    promptText: "الوصف الجاهز",
    tips: "نصايح عشان تطلع زيها",
    similar: "أوصاف مشابهة",
    noSimilar: "لا توجد أوصاف مشابهة متاحة حاليًا.",
    noResults: "ملقيناش وصف مناسب.",
    noFavorites: "لم تضف أي أوصاف إلى المفضلة بعد.",
    copy: "نسخ الوصف",
    copied: "تم النسخ!",
    share: "مشاركة الرابط",
    copiedLink: "تم نسخ الرابط!",
    added: "إضافة للمفضلة",
    removed: "إزالة من المفضلة",
    notFound: "الوصف غير موجود.",
    copyError: "لم يتم النسخ، حاول مرة أخرى.",
    requestTitle: "مش لاقي الوصف اللي بتدور عليه؟",
    requestText: "اوصف الصورة اللي عايز تعملها، وهنحاول نضيف وصفها للمكتبة قريب.",
    requestButton: "اطلب وصف"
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
    uses: "What will you use it for?",
    empty: "New prompts are coming soon!",
    reset: "Show All Prompts",
    aboutText: "A library of ready-made prompts that helps you create AI images without wondering what to write.",
    back: "← Back to Library",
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

/* =========================================
   PROMPT DATA
========================================= */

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
    prompt: "Anime girl standing in the rain at night, holding a transparent umbrella, wet city street with neon reflections, sad and calm expression, cinematic lighting, detailed anime style, vibrant colors",
    description: {
      ar: "فتاة أنمي واقفة تحت المطر بالليل في شارع مليان أضواء نيون منعكسة على الأرض المبلولة.",
      en: "An anime girl standing in the rain at night on a street full of neon lights reflecting on the wet ground."
    },
    tips: {
      ar: "لو عايزها أفتح، شيل كلمة night وحط sunset. ولو عايز وشها أقرب، زود close-up portrait في أول الوصف.",
      en: "For a brighter mood, replace night with sunset. For a closer face, add close-up portrait at the start."
    },
    searchTerms: [
      "anime girl rain", "فتاة انمي مطر", "انمي تحت المطر",
      "بنت انمي", "مطر", "نيون", "شارع بالليل", "حزينة",
      "umbrella", "شمسية", "neon city", "مدينة ليلية"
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
    prompt: "Photorealistic futuristic city at sunset, flying cars between glass skyscrapers, golden light, light fog, ultra detailed, cinematic wide shot",
    description: {
      ar: "مدينة من المستقبل وقت الغروب، عربيات طايرة بين أبراج إزاز وإضاءة دهبية.",
      en: "A futuristic city at sunset, flying cars between glass towers with golden light."
    },
    tips: {
      ar: "لو عايزها خلفية موبايل، اختار مقاس طولي في موقع توليد الصور قبل ما تلزق الوصف.",
      en: "For a phone wallpaper, choose a vertical size in the image generator before pasting the prompt."
    },
    searchTerms: [
      "futuristic city", "مدينة مستقبلية", "مستقبل", "عربيات طايرة",
      "ابراج", "غروب", "واقعي", "flying cars", "sci fi", "خيال علمي"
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
    prompt: "Shocked young man with wide eyes and open mouth, hands on his head, bright yellow background, exaggerated expression, YouTube thumbnail style, high contrast, studio lighting",
    description: {
      ar: "شاب مصدوم عينيه واسعة وحاطط إيده على راسه، على خلفية صفرا فاقعة زي صور اليوتيوب المصغرة.",
      en: "A shocked young man with wide eyes and hands on his head, on a bright yellow background like YouTube thumbnails."
    },
    tips: {
      ar: "سيب مكان فاضي على جنب الصورة عشان تحط عنوان الفيديو، واختار مقاس عريض 16:9.",
      en: "Leave empty space on one side for your video title, and choose a wide 16:9 size."
    },
    searchTerms: [
      "thumbnail", "صورة مصغرة", "ثامبنيل", "مصدوم", "وجه مصدوم",
      "يوتيوب", "خلفية صفرا", "shocked face", "youtube"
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
      ar: "شعار ثعلب بسيط",
      en: "Minimal Fox Logo"
    },
    prompt: "Minimal fox head logo, geometric shapes, orange and dark blue gradient, flat vector style, plain white background, clean and professional",
    description: {
      ar: "شعار على شكل راس ثعلب مرسوم بأشكال هندسية بسيطة وتدرج برتقالي وكحلي.",
      en: "A fox head logo drawn with simple geometric shapes in an orange and dark blue gradient."
    },
    tips: {
      ar: "كلمة plain white background مهمة عشان تقدر تشيل الخلفية بعدين بسهولة. غير اسم الحيوان وهيتغير الشعار كله.",
      en: "The plain white background makes it easy to remove later. Change the animal name to change the whole logo."
    },
    searchTerms: [
      "logo", "شعار", "لوجو", "ثعلب", "fox", "براند",
      "بسيط", "minimal", "هوية", "قناة"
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
      ar: "روبوت صغير لطيف",
      en: "Cute Little Robot"
    },
    prompt: "Cute small robot character with big glowing eyes, waving hello, soft studio lighting, plain pastel background, 3D render, Pixar style",
    description: {
      ar: "روبوت صغير لطيف عينيه منورة وبيشاور بإيده، مرسوم بأسلوب أفلام الأنيميشن ثلاثية الأبعاد.",
      en: "A cute little robot with glowing eyes waving hello, rendered in a 3D animation movie style."
    },
    tips: {
      ar: "غير كلمة robot لأي شخصية تانية زي cat أو astronaut وهتطلع بنفس الأسلوب اللطيف.",
      en: "Replace robot with any other character like cat or astronaut to get the same cute style."
    },
    searchTerms: [
      "robot", "روبوت", "شخصية", "لطيف", "كيوت", "3d",
      "بيكسار", "pixar", "انيميشن", "character"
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
      ar: "جزيرة طايرة في السما",
      en: "Floating Island in the Sky"
    },
    prompt: "Magical floating island in the sky with a waterfall falling into the clouds, small castle on top, sunset colors, dreamy fantasy landscape, ultra detailed",
    description: {
      ar: "جزيرة سحرية طايرة في السما، شلال نازل منها على السحاب وقلعة صغيرة فوقها وقت الغروب.",
      en: "A magical floating island in the sky, a waterfall falling into the clouds and a small castle on top at sunset."
    },
    tips: {
      ar: "لو عايزها أهدى، شيل القلعة وحط شجرة كبيرة. ولو عايزها ليلية، بدل sunset بـ starry night.",
      en: "For a calmer scene, replace the castle with a big tree. For night, replace sunset with starry night."
    },
    searchTerms: [
      "floating island", "جزيرة طايرة", "جزيرة في السما", "شلال",
      "قلعة", "سحاب", "خيالي", "fantasy", "طبيعة", "منظر"
    ]
  }

];

/* =========================================
   STYLES AND USAGES
========================================= */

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

/* =========================================
   SEARCH SYNONYMS
========================================= */

const synonyms = {

  "صورة": ["رسم", "رسمه", "تصميم"],
  "فتاة": ["بنت", "انثى", "girl"],
  "شاب": ["ولد", "رجل", "man", "boy"],
  "مدينة": ["شارع", "ابراج", "city"],
  "ليل": ["ليلي", "بالليل", "night"],
  "مطر": ["ممطر", "rain"],
  "شعار": ["لوجو", "logo", "براند"],
  "شخصية": ["character", "بطل"],
  "طبيعة": ["منظر", "landscape", "سماء"],
  "واقعي": ["حقيقي", "realistic", "photo"],
  "مصدوم": ["متفاجئ", "shocked", "surprised"],

  "anime": ["cartoon", "انمي"],
  "logo": ["brand", "شعار"],
  "city": ["street", "مدينة"],
  "rain": ["wet", "مطر"],
  "cute": ["لطيف", "كيوت"],
  "fantasy": ["magic", "خيالي", "سحري"]

};

/* =========================================
   HELPERS AND STATE
========================================= */

const $ = id => document.getElementById(id);

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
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

let lang = readStorage("promptfinder-language", "ar");

if (!dict[lang]) lang = "ar";

let favorites = new Set(
  readStorage("promptfinder-favorites", [])
);

let style = "all";
let use = "all";
let query = "";
let current = null;

const t = key => dict[lang][key] || key;

/* =========================================
   LANGUAGE
========================================= */

function setLanguage(value) {

  lang = value;

  saveStorage("promptfinder-language", lang);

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
    lang === "ar" ? "Switch to English" : "التبديل إلى العربية"
  );

  render();
  route(false);

}

$("languageToggle").onclick = () => {
  setLanguage(lang === "ar" ? "en" : "ar");
};

/* =========================================
   SMART SEARCH
========================================= */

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

  const words = q.split(" ").filter(word => word.length > 1);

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

  const text = normalizeText([
    Object.values(item.name),
    Object.values(item.description),
    item.prompt,
    item.searchTerms,
    item.style,
    item.uses
  ].flat(Infinity).join(" "));

  const tokens = new Set(text.split(" "));

  const direct = words.filter(word => tokens.has(word)).length;

  const extra = [...expanded].filter(
    word => tokens.has(word)
  ).length;

  return (
    direct / words.length * 70 +
    extra / expanded.size * 30 +
    (text.includes(q) ? 15 : 0)
  );

}

/* =========================================
   NEW BADGE
========================================= */

function isNew(item) {

  if (!item.addedAt) return false;

  const date = Date.parse(item.addedAt + "T00:00:00");

  const age = Date.now() - date;

  return age >= 0 && age < 30 * 86400000;

}

/* =========================================
   PROMPT URL
========================================= */

function promptURL(id) {

  const url = new URL(location.href);

  url.hash = "";

  url.searchParams.set("prompt", id);

  return url.href;

}

/* =========================================
   FILTER BUTTONS
========================================= */

function filterButtons(id, items, active, onSelect, counts) {

  const box = $(id);

  box.replaceChildren();

  items.forEach(key => {

    const button = document.createElement("button");

    button.className = key === active ? "active" : "";

    button.setAttribute("aria-pressed", key === active);

    button.innerHTML =
      escapeHTML(t(key)) +
      (counts
        ? `<span class="category-count">${counts(key)}</span>`
        : "");

    button.onclick = () => onSelect(key);

    box.append(button);

  });

}

/* =========================================
   COPY
========================================= */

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

function copyButton(item, className = "") {

  const button = document.createElement("button");

  button.className = className;

  button.textContent = t("copy");

  button.dataset.label = t("copy");

  button.onclick = event => {

    event.preventDefault();
    event.stopPropagation();

    copyText(item.prompt, button, "copied");

  };

  return button;

}

/* =========================================
   FAVORITES
========================================= */

function favoriteButton(item, className = "") {

  const button = document.createElement("button");

  const update = () => {

    const saved = favorites.has(item.id);

    button.className =
      "favorite " + className + (saved ? " active" : "");

    button.textContent = saved ? "♥" : "♡";

    button.setAttribute("aria-pressed", saved);

    button.setAttribute(
      "aria-label",
      t(saved ? "removed" : "added")
    );

    button.title = t(saved ? "removed" : "added");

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
      "promptfinder-favorites",
      [...favorites]
    );

    render();

    if (current) {
      update();
    }

  };

  return button;

}

/* =========================================
   CREATE PROMPT CARD
========================================= */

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

        <span class="preview-label style-${escapeHTML(item.style)}">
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
          ${escapeHTML(t("details"))} ←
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

/* =========================================
   RENDER PROMPTS
========================================= */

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

      if (key === "all") return prompts.length;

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

      if (query.trim() && b.score !== a.score) {
        return b.score - a.score;
      }

      return String(b.item.addedAt || "")
        .localeCompare(String(a.item.addedAt || ""));

    })
    .map(entry => entry.item);

  $("promptsCount").textContent =
    String(prompts.length).padStart(2, "0");

  $("resultsNumber").textContent = filtered.length;

  $("resultsTitle").textContent =
    query.trim()
      ? t("results")
      : style === "favorites"
        ? t("favorites")
        : use !== "all"
          ? t(use)
          : t(style);

  $("clearSearch").hidden = !query.trim();

  $("promptsGrid").replaceChildren();

  $("promptsGrid").hidden = !filtered.length;

  $("emptyState").hidden = !!prompts.length;

  $("noResults").hidden =
    !!filtered.length || !prompts.length;

  $("noResultsText").textContent =
    style === "favorites" && !query
      ? t("noFavorites")
      : t("noResults");

  filtered.forEach(item => {
    $("promptsGrid").append(createCard(item));
  });

}

/* =========================================
   SEARCH EVENTS
========================================= */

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

/* =========================================
   SHARE
========================================= */

async function sharePrompt(item, button) {

  const url = promptURL(item.id);

  if (navigator.share) {

    try {

      await navigator.share({
        title: item.name[lang] + " | PromptFinder",
        text: item.description[lang],
        url
      });

      return;

    } catch (error) {

      if (error?.name === "AbortError") return;

    }

  }

  copyText(url, button, "copiedLink");

}

function actionButton(label, callback, className = "") {

  const button = document.createElement("button");

  button.className = className;

  button.textContent = t(label);

  button.dataset.label = t(label);

  button.onclick = () => callback(button);

  return button;

}

/* =========================================
   INDEPENDENT PROMPT PAGE
========================================= */

function route(scroll = true) {

  const id = new URL(location.href)
    .searchParams.get("prompt");

  current = id
    ? prompts.find(item => item.id === id) || null
    : null;

  $("homeView").hidden = Boolean(id);

  $("detailView").hidden = !id;

  document.title = current
    ? current.name[lang] + " | PromptFinder"
    : "PromptFinder";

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

  const layout = document.createElement("div");

  layout.className = "detail-layout";

  layout.innerHTML = `

    <img
      class="detail-image"
      src="${escapeHTML(item.image)}"
      alt="${escapeHTML(item.name[lang])}"
    >

    <div class="detail-info">

      <span class="tag style-${escapeHTML(item.style)}">
        ${escapeHTML(t(item.style))}
      </span>

      <h1>${escapeHTML(item.name[lang])}</h1>

      <p>${escapeHTML(item.description[lang])}</p>

      <h3>${escapeHTML(t("promptText"))}</h3>

      <div class="prompt-box">${escapeHTML(item.prompt)}</div>

      <div class="detail-actions"></div>

      <h3>${escapeHTML(t("tips"))}</h3>

      <p>${escapeHTML(item.tips[lang])}</p>

      <div class="tags">

        ${(item.uses || []).map(entry => `
          <span class="tag">
            ${escapeHTML(t(entry))}
          </span>
        `).join("")}

      </div>

    </div>

  `;

  box.append(layout);

  const actions = layout.querySelector(".detail-actions");

  const mainCopy = copyButton(item, "main-copy");

  actions.append(
    mainCopy,
    favoriteButton(item),

    actionButton("share", button => {
      sharePrompt(item, button);
    })
  );

  /* Similar Prompts */

  const section = document.createElement("section");

  section.className = "similar";

  section.innerHTML = `
    <h2>${escapeHTML(t("similar"))}</h2>
  `;

  const similar = prompts.filter(entry => {

    if (entry.id === item.id) return false;

    return (
      (item.similar || []).includes(entry.id) ||
      entry.style === item.style
    );

  });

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

  if (scroll) window.scrollTo(0, 0);

}

/* =========================================
   NAVIGATION
========================================= */

$("backButton").onclick = () => {

  const url = new URL(location.href);

  url.searchParams.delete("prompt");

  url.hash = "library";

  location.href = url.href;

};

window.addEventListener("popstate", () => {
  route();
});

/* =========================================
   INITIALIZE
========================================= */

setLanguage(lang);
