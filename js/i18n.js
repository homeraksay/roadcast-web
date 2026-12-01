// i18n.js - Internationalization for RoadCast showcase
// Supports Turkish (tr) and English (en)

const translations = {
  tr: {
    // Navigation & Header
    navContact: 'Bize ulaşın',
    
    // Hero Section
    heroEyebrow: 'Konuma duyarlı sesli yol rehberi',
    heroTitle: 'Yol alırken <em>hikâyeyi</em> dinleyin.',
    heroLead: 'RoadCast, geçtiğiniz yerlerin tarihini, doğasını ve kültürünü doğru anda sesli olarak anlatır. Ekrana değil, yolculuğa odaklanın.',
    heroPrimaryBtn: 'App Store\'dan İndir',
    heroSecondaryBtn: 'Nasıl çalışır?',
    
    // iPhone Mockup Section
    phoneMockupTitle: 'Örnek Hikaye: Yarımburgaz Mağarası',
    phoneMockupFallbackTitle: 'Yarımburgaz Mağarası',
    phoneMockupDesc: 'İstanbul\'un tarihi yarımadasındaki bu mağara, insanlık tarihinin en eski yerleşim yerlerinden biridir. 400 bin yıllık izler...',
    phoneMockupPlayBtn: 'Dinle',
    phoneMockupPauseBtn: 'Duraklat',
    phoneMockupLoading: 'Yükleniyor...',
    phoneMockupError: 'Ses yüklenemedi',
    phoneMockupCtaText: 'Diğer tüm hikayeleri yolda dinlemek için uygulamayı indirin',
    phoneMockupAppStore: 'App Store\'dan İndir',
    phoneMockupPlayStore: 'Google Play (Yakında)',
    
    // Map/Showcase Section
    showcaseEyebrow: 'Keşfetmek için hazır hikayeler',
    showcaseTitle: 'Harita üzerinden rotanızı planlayın',
    showcaseSubtitle: 'Aktif şehirlerdeki tüm POI noktalarını görün. Şehre tıklayarak odaklanın, noktalara tıklayarak detayları okuyun.',
    showcaseAllCities: 'Tüm Şehirler',
    showcasePoiCount: 'hikaye',
    showcasePoiCountPlural: 'hikaye',
    showcasePopupListen: 'Bu hikayeyi dinlemek için TheRoadCast\'i indirin',
    showcasePopupDownload: 'Uygulamayı İndir',
    showcaseLoading: 'Harita ve hikayeler yükleniyor...',
    showcaseError: 'Veriler yüklenemedi. Lütfen sayfayı yenileyin.',
    showcaseNoPois: 'Bu şehirde henüz yayınlanmış hikaye yok.',
    showcaseOfflineNotice: 'Çevrimdışı mod: Örnek veriler gösteriliyor.',
    
    // Roadio Section
    roadioEyebrow: 'Yeni Nesil Yol Arkadaşı',
    roadioTitle: 'Roadio — Seçtiğin Konularda Günün Kişisel Yol Radyosu',
    roadioSubtitle: 'Sabah yola çıkarken gündemi yakala, yolculuğunda ilham al, akşam eve dönerken günü özetle.',
    roadioFeature1Title: 'Sabah Yola Çıkarken Güncel Kal',
    roadioFeature1Desc: 'Güne başlarken veya işe giderken seçtiğin haber başlıklarını dinleyerek gündemi yakala. Ekrana bakmadan, sadece dinleyerek bilgilen.',
    roadioFeature2Title: 'Kişiselleştirilebilir Konu Başlıkları & Sıralama',
    roadioFeature2Desc: 'Türkiye Gündemi, Dünya, Bilim, Sanat, Spor, Etkinlikler ve takım bültenleri arasından istediklerini seç, sırasını yukarı/aşağı taşı. Sadece ilgilendiğin konular çalsın.',
    roadioFeature3Title: 'Akıllı Dinleme Modları & Auto-Ducking',
    roadioFeature3Desc: 'Konuları art arda "Kesintisiz" dinle ya da "3\'er Dakika Aralıklarla" mola vererek dinle; arka planda müzik çalarken ses seviyesini otomatik kısan (%20 Auto-Ducking) akıllı ses yönetimiyle sürüşe odaklan.',
    roadioFeature4Title: 'Hem Tatilde Hem Günlük Hayatta',
    roadioFeature4Desc: 'Uzun yolda ve tatilde etrafındaki tarihi/kültürel noktaları keşfederken, günlük şehir içi yolculuklarında ise kişisel radyonla güncel kal. RoadCast + Roadio = Tam yol deneyimi.',
    roadioCtaText: 'Roadio\'yu Keşfet',
    
    // Features Section (existing)
    featuresEyebrow: 'Yolculuğunuzla birlikte',
    featuresTitle: 'Her rota, keşfedilecek yeni bir anlatı.',
    featuresCopy: 'RoadCast, yolculuğa bakışınızı değiştirmek için hazırlanıyor. Ayrıntıları ilk deneyenler öğrenecek.',
    feature1Title: 'Yol sizi çağırır',
    feature1Desc: 'Haritada görünen bir nokta, doğru anda unutulmayacak bir hikâyeye dönüşebilir.',
    feature2Title: 'Dinlemek için yola çıkın',
    feature2Desc: 'Telefonu kenara bırakın. Yolculuk, etrafınızdaki dünyayı anlatmaya başlasın.',
    feature3Title: 'Sürekli Büyüyen Rotalar',
    feature3Desc: 'Yeni şehirler, hikayeler ve keşif rotaları sürekli ekleniyor. Haritanız her gün daha zenginleşiyor.',
    
    // Journey/CTA Section (existing)
    journeyEyebrow: 'Yolculuğa Şimdi Başla',
    journeyTitle: 'Yolculuğunuzun Sesini Bugün Keşfedin.',
    journeyCopy: 'RoadCast artık App Store\'da. Tarihi yerler, doğa harikaları ve kültür rotaları size bir dokunmak kadar yakın.',
    journeyBtn: 'App Store\'dan İndir',
    journeyNote: 'Uygulamayı indirip tüm hikayelere anında erişin. Kişisel verileriniz paylaşılmaz, yalnızca uygulama deneyimi için kullanılır.',
    journeyItem1: '📍 50+ şehir, 500+ hikaye noktası',
    journeyItem2: '🎧 Türkçe ve İngilizce sesli anlatım',
    journeyItem3: '🗺️ Çevrimdışı harita ve rota planlama',
    journeyItem4: '✨ Roadio: Kişisel yol radyonuz',
    
    // Footer
    footerCopyright: '© 2026 Nextron. Tüm hakları saklıdır.',
    footerEmail: 'info@nextron.com.tr',
    
    // Language Selector
    langLabel: 'Dil',
    langTr: 'TR',
    langEn: 'EN',
    
    // Common
    loading: 'Yükleniyor...',
    error: 'Bir hata oluştu',
    retry: 'Tekrar dene'
  },
  
  en: {
    // Navigation & Header
    navContact: 'Contact Us',
    
    // Hero Section
    heroEyebrow: 'Location-aware audio travel guide',
    heroTitle: 'Listen to the <em>story</em> while on the road.',
    heroLead: 'RoadCast narrates the history, nature, and culture of the places you pass in real-time audio. Focus on the journey, not the screen.',
    heroPrimaryBtn: 'Download on the App Store',
    heroSecondaryBtn: 'How it works?',
    
    // iPhone Mockup Section
    phoneMockupTitle: 'Sample Story: Yarımburgaz Cave',
    phoneMockupFallbackTitle: 'Yarımburgaz Cave',
    phoneMockupDesc: 'Located on Istanbul\'s historic peninsula, this cave is one of humanity\'s oldest settlement sites. Traces dating back 400,000 years...',
    phoneMockupPlayBtn: 'Play',
    phoneMockupPauseBtn: 'Pause',
    phoneMockupLoading: 'Loading...',
    phoneMockupError: 'Audio failed to load',
    phoneMockupCtaText: 'Download the app to listen to all stories on the road',
    phoneMockupAppStore: 'Download on the App Store',
    phoneMockupPlayStore: 'Google Play (Soon)',
    
    // Map/Showcase Section
    showcaseEyebrow: 'Stories ready to explore',
    showcaseTitle: 'Plan your route on the map',
    showcaseSubtitle: 'View all POI points in active cities. Click a city to focus, click points to read details.',
    showcaseAllCities: 'All Cities',
    showcasePoiCount: 'story',
    showcasePoiCountPlural: 'stories',
    showcasePopupListen: 'Download TheRoadCast to listen to this story',
    showcasePopupDownload: 'Download App',
    showcaseLoading: 'Loading map and stories...',
    showcaseError: 'Failed to load data. Please refresh the page.',
    showcaseNoPois: 'No published stories in this city yet.',
    showcaseOfflineNotice: 'Offline mode: Showing sample data.',
    
    // Roadio Section
    roadioEyebrow: 'Next-Gen Road Companion',
    roadioTitle: 'Roadio — Your Personal Daily Drive Radio, Curated by You',
    roadioSubtitle: 'Catch up on the news as you start your day, get inspired on your journey, unwind with a summary on your way home.',
    roadioFeature1Title: 'Stay Informed on Your Morning Commute',
    roadioFeature1Desc: 'Listen to your selected news headlines while starting your day or heading to work. Stay informed without looking at a screen — just listen.',
    roadioFeature2Title: 'Customizable Topics & Ordering',
    roadioFeature2Desc: 'Pick from Turkey News, World, Science, Art, Sports, Events, and team bulletins. Drag to reorder. Only the topics you care about play.',
    roadioFeature3Title: 'Smart Listening Modes & Auto-Ducking',
    roadioFeature3Desc: 'Play topics back-to-back in "Continuous" mode or with "3-Minute Gaps" for breathing room. Background music? Auto-Ducking lowers narration to 20% so you stay focused on driving.',
    roadioFeature4Title: 'For Both Travel & Daily Life',
    roadioFeature4Desc: 'On road trips and vacations, discover nearby historical and cultural spots. On daily commutes, stay current with your personal radio. RoadCast + Roadio = The complete journey experience.',
    roadioCtaText: 'Discover Roadio',
    
    // Features Section (existing)
    featuresEyebrow: 'Along with your journey',
    featuresTitle: 'Every route, a new narrative to discover.',
    featuresCopy: 'RoadCast is preparing to change how you experience travel. Early adopters will learn the details first.',
    feature1Title: 'The road calls you',
    feature1Desc: 'A point on the map can turn into an unforgettable story at just the right moment.',
    feature2Title: 'Hit the road to listen',
    feature2Desc: 'Put your phone away. Let the journey start narrating the world around you.',
    feature3Title: 'Continuously Expanding Routes',
    feature3Desc: 'New cities, stories, and discovery routes are added continuously. Your map gets richer every day.',
    
    // Journey/CTA Section (existing)
    journeyEyebrow: 'Start Your Journey Today',
    journeyTitle: 'Discover the Sound of Your Journey Today.',
    journeyCopy: 'RoadCast is now on the App Store. Historical sites, natural wonders, and culture routes are just a tap away.',
    journeyBtn: 'Download on the App Store',
    journeyNote: 'Download the app for instant access to all stories. Your personal data is never shared, used only for the app experience.',
    journeyItem1: '📍 50+ cities, 500+ story points',
    journeyItem2: '🎧 Turkish and English audio narration',
    journeyItem3: '🗺️ Offline maps and route planning',
    journeyItem4: '✨ Roadio: Your personal drive radio',
    
    // Footer
    footerCopyright: '© 2026 Nextron. All rights reserved.',
    footerEmail: 'info@nextron.com.tr',
    
    // Language Selector
    langLabel: 'Language',
    langTr: 'TR',
    langEn: 'EN',
    
    // Common
    loading: 'Loading...',
    error: 'An error occurred',
    retry: 'Try again'
  }
};

let currentLang = 'tr';
const STORAGE_KEY = 'roadcast_lang';

// Initialize language from localStorage or browser preference
export function initI18n() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved && translations[saved]) {
    currentLang = saved;
  } else {
    const browserLang = navigator.language || navigator.userLanguage || 'en';
    currentLang = browserLang.startsWith('tr') ? 'tr' : 'en';
  }
  applyLanguage(currentLang);
  return currentLang;
}

// Get current language
export function getCurrentLang() {
  return currentLang;
}

// Set language and persist
export function setLanguage(lang) {
  if (!translations[lang]) return false;
  currentLang = lang;
  localStorage.setItem(STORAGE_KEY, lang);
  applyLanguage(lang);
  updateLanguageSelector(lang);
  return true;
}

// Toggle between TR and EN
export function toggleLanguage() {
  const newLang = currentLang === 'tr' ? 'en' : 'tr';
  setLanguage(newLang);
}

// Apply translations to DOM elements with data-i18n attribute
function applyLanguage(lang) {
  const t = translations[lang];
  document.documentElement.lang = lang;
  
  // Elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      // Check if it's HTML content (contains tags)
      if (key.includes('Title') || key.includes('Lead') || key.includes('Copy') || key.includes('Desc') || key.includes('Note')) {
        el.innerHTML = t[key];
      } else {
        el.textContent = t[key];
      }
    }
  });
  
  // Elements with data-i18n-placeholder attribute
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key]) {
      el.placeholder = t[key];
    }
  });
  
  // Update language selector buttons
  updateLanguageSelector(lang);
  
  // Dispatch custom event for other modules to react
  window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
}

// Update language selector UI
function updateLanguageSelector(lang) {
  document.querySelectorAll('[data-lang-btn]').forEach(btn => {
    const btnLang = btn.getAttribute('data-lang-btn');
    if (btnLang === lang) {
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
    } else {
      btn.classList.remove('active');
      btn.setAttribute('aria-pressed', 'false');
    }
  });
}

// Get translation for a key (for dynamic content)
export function t(key) {
  return translations[currentLang]?.[key] || translations.tr[key] || key;
}

// Get plural form based on count
export function tPlural(keySingular, keyPlural, count) {
  const t = translations[currentLang];
  if (count === 1) return t[keySingular] || keySingular;
  return t[keyPlural] || keyPlural;
}

// Initialize language selector buttons
export function initLanguageSelector() {
  document.querySelectorAll('[data-lang-btn]').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang-btn');
      setLanguage(lang);
    });
  });
}

// Export translations object for direct access if needed
export { translations };