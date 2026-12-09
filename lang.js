const translations = {
  ar: {
    page_title: "خريطة أوروبا التعليمية | الأصول اللغوية والجغرافية",
    main_heading: "خريطة أوروبا التعليمية (381 منطقة)",
    sub_heading: "التوزيع الجغرافي واللغوي والأقاليم التاريخية (البادئات: Br-, Bra-, Bri-, Bro-)",
    tab_map: "🗺 الخريطة التفاعلية",
    tab_quiz: "🧠 الاختبار التفاعلي",
    stat_river: "مناطق نهرية",
    stat_inland: "مناطق داخلية",
    stat_mountain: "مناطق جبلية",
    stat_coastal: "مناطق ساحلية",
    stat_island: "مناطق جزرية",
    filter_all: "الكل (8 أقاليم رئيسية)",
    filter_celtic: "🟢 أصول كلتية (Celtic)",
    filter_germanic: "🔵 أصول جرمانية (Germanic)",
    filter_slavic: "🟠 أصول سلافية (Slavic)",
    guide_title: "اختر إقليماً من الخريطة أو البطاقات أدناه دليل تفاعلي",
    guide_desc: "انقر على أي نقطة ملونة في الخريطة لاستكشاف أصل التسمية (Br-, Bra-, Bri-, Bro-)، والتصنيف الجغرافي، والدولة الحالية للإقليم.",
    quiz_progress: "السؤال 1 من 6",
    quiz_score: "النقاط: 0",
    quiz_next: "السؤال التالي ⬅",
    quiz_finish: "🎉 أحسنت! أنهيت الاختبار",
    quiz_restart: "إعادة الاختبار 🔄"
  },
  en: {
    page_title: "Educational Map of Europe | Linguistic & Geographic Origins",
    main_heading: "Educational Map of Europe (381 Regions)",
    sub_heading: "Geographic and Linguistic Distribution & Historical Regions (Prefixes: Br-, Bra-, Bri-, Bro-)",
    tab_map: "🗺 Interactive Map",
    tab_quiz: "🧠 Interactive Quiz",
    stat_river: "River Regions",
    stat_inland: "Inland Regions",
    stat_mountain: "Mountain Regions",
    stat_coastal: "Coastal Regions",
    stat_island: "Island Regions",
    filter_all: "All (8 Main Regions)",
    filter_celtic: "🟢 Celtic Origins",
    filter_germanic: "🔵 Germanic Origins",
    filter_slavic: "🟠 Slavic Origins",
    guide_title: "Select a region from the map or cards below - Interactive Guide",
    guide_desc: "Click on any colored dot on the map to explore the origin of the name (Br-, Bra-, Bri-, Bro-), geographic classification, and current country of the region.",
    quiz_progress: "Question 1 of 6",
    quiz_score: "Score: 0",
    quiz_next: "Next Question ➡",
    quiz_finish: "🎉 Well done! You finished the quiz",
    quiz_restart: "Restart Quiz 🔄"
  }
};

function setLanguage(lang) {
  // حفظ اللغة المختارة في المتصفح
  localStorage.setItem('site_lang', lang);

  // تحديث اتجاه الصفحة ولغتها
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';

  // تفعيل شكل الزر المختار
  document.getElementById('btn-ar').classList.toggle('active', lang === 'ar');
  document.getElementById('btn-en').classList.toggle('active', lang === 'en');

  // ترجمة جميع النصوص في الصفحة
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (translations[lang][key]) {
      element.textContent = translations[lang][key];
    }
  });
}

// تشغيل اللغة المحفوظة تلقائياً عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('site_lang') || 'ar';
  setLanguage(savedLang);
});
