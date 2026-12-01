// showcase.js - Main logic for RoadCast public showcase (static data only)
// Handles: iPhone mockup, Leaflet map with static POIs, audio player, city filtering

import { initI18n, getCurrentLang, setLanguage, t, tPlural, initLanguageSelector } from './i18n.js';

// ========================================
// State Management
// ========================================
const state = {
  allPois: [],
  cities: [],
  selectedCity: 'all',
  map: null,
  markersLayer: null,
  currentAudio: null,
  yarimburgazPoi: null
};

// ========================================
// Static Showcase Data (Turkey & Europe)
// ========================================
const YARIMBURGAZ_POI = {
  id: 'poi_istanbul_yarimburgaz_magaralari',
  names: { tr: 'Yarımburgaz Mağarası', en: 'Yarımburgaz Cave' },
  descriptions: { 
    tr: "İstanbul'un tarihi yarımadasındaki bu mağara, insanlık tarihinin en eski yerleşim yerlerinden biridir. 400 bin yıllık izler...", 
    en: "Located on Istanbul's historic peninsula, this cave is one of humanity's oldest settlement sites. Traces dating back 400,000 years..." 
  },
  description: "İstanbul'un tarihi yarımadasındaki bu mağara, insanlık tarihinin en eski yerleşim yerlerinden biridir. 400 bin yıllık izler...",
  audio_urls: { 
    tr: 'https://firebasestorage.googleapis.com/v0/b/yol-hikayeleri.firebasestorage.app/o/audio%2Ftr%2Fpoi_istanbul_yarimburgaz_magaralari_admin.mp3?alt=media&token=f3d70136-f58a-4736-bb3f-3279b8998c59',
    en: 'https://firebasestorage.googleapis.com/v0/b/yol-hikayeleri.firebasestorage.app/o/audio%2Fen%2Fpoi_istanbul_yarimburgaz_magaralari_admin.mp3?alt=media&token=1821aa35-f4ef-469d-84f6-602b3e8221b8'
  },
  audio_url: 'https://firebasestorage.googleapis.com/v0/b/yol-hikayeleri.firebasestorage.app/o/audio%2Ftr%2Fpoi_istanbul_yarimburgaz_magaralari_admin.mp3?alt=media&token=f3d70136-f58a-4736-bb3f-3279b8998c59',
  image_url: 'https://lh3.googleusercontent.com/gps-cs-s/ANWiy9SWWjjafBvUcWlu1urpllSLzdgv-BgTZhTYQwdHeKX0rLwWJkGPSNY3Gz12d5UcZZqqxuJP6F0mHo38ulbYoeGUZEIENN5zyDd7cvLQ03poOT8MTBkSQPjv-mSmQyz13kkLsQ0=s1360-w1360-h1020-rw',
  image_storage_path: 'poi-images/poi_istanbul_yarimburgaz_magaralari.jpg',
  image_mime_type: 'image/jpeg',
  latitude: 41.0082,
  longitude: 28.9784,
  city: 'İstanbul',
  country: 'Türkiye',
  countryCode: 'TR',
  category: 'Tarih & Kültür',
  tts_status: 'completed',
  content_status: 'completed',
  source: 'admin',
  updatedAt: new Date().toISOString()
};

const STATIC_CITIES = [
  { name: 'İstanbul', count: 13, lat: 41.0082, lng: 28.9784, country: 'Türkiye', countryCode: 'TR' },
  { name: 'İzmir', count: 8, lat: 38.4237, lng: 27.1428, country: 'Türkiye', countryCode: 'TR' },
  { name: 'Antalya', count: 10, lat: 36.8969, lng: 30.7133, country: 'Türkiye', countryCode: 'TR' },
  { name: 'Nevşehir', count: 6, lat: 38.6248, lng: 34.7139, country: 'Türkiye', countryCode: 'TR' },
  { name: 'Muğla', count: 7, lat: 37.2154, lng: 28.3636, country: 'Türkiye', countryCode: 'TR' },
  { name: 'Ankara', count: 5, lat: 39.9334, lng: 32.8597, country: 'Türkiye', countryCode: 'TR' },
  { name: 'Bursa', count: 6, lat: 40.1885, lng: 29.0610, country: 'Türkiye', countryCode: 'TR' },
  { name: 'Çanakkale', count: 5, lat: 40.1467, lng: 26.4086, country: 'Türkiye', countryCode: 'TR' },
  { name: 'Trabzon', count: 4, lat: 41.0027, lng: 39.7168, country: 'Türkiye', countryCode: 'TR' },
  { name: 'Konya', count: 5, lat: 37.8713, lng: 32.4846, country: 'Türkiye', countryCode: 'TR' },
  { name: 'Athens', count: 4, lat: 37.9838, lng: 23.7275, country: 'Greece', countryCode: 'GR' },
  { name: 'Thessaloniki', count: 3, lat: 40.6401, lng: 22.9444, country: 'Greece', countryCode: 'GR' },
  { name: 'Sofia', count: 3, lat: 42.6977, lng: 23.3219, country: 'Bulgaria', countryCode: 'BG' },
  { name: 'Plovdiv', count: 3, lat: 42.1354, lng: 24.7453, country: 'Bulgaria', countryCode: 'BG' },
  { name: 'Belgrade', count: 3, lat: 44.7866, lng: 20.4489, country: 'Serbia', countryCode: 'RS' },
  { name: 'Bucharest', count: 3, lat: 44.4268, lng: 26.1025, country: 'Romania', countryCode: 'RO' },
  { name: 'Skopje', count: 2, lat: 41.9981, lng: 21.4254, country: 'North Macedonia', countryCode: 'MK' },
  { name: 'Tirana', count: 2, lat: 41.3275, lng: 19.8187, country: 'Albania', countryCode: 'AL' }
];

const STATIC_POIS = {
  // İstanbul - 13 POIs (including Yarımburgaz)
  'poi_istanbul_yarimburgaz_magaralari': YARIMBURGAZ_POI,
  'poi_istanbul_hagia_sophia': { id: 'poi_istanbul_hagia_sophia', names: { tr: 'Aya Sofya', en: 'Hagia Sophia' }, descriptions: { tr: '1500 yıl önce inşa edilen bu mimari harika, Bizans ve Osmanlı mimarisinin zirvesidir.', en: 'Built 1500 years ago, this architectural marvel represents the pinnacle of Byzantine and Ottoman architecture.' }, audio_urls: { tr: 'https://example.com/hagia_tr.mp3', en: 'https://example.com/hagia_en.mp3' }, image_url: 'https://example.com/hagia.jpg', latitude: 41.0086, longitude: 28.9802, city: 'İstanbul', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Kültür', tts_status: 'completed', content_status: 'completed' },
  'poi_istanbul_galata': { id: 'poi_istanbul_galata', names: { tr: 'Galata Kulesi', en: 'Galata Tower' }, descriptions: { tr: "İstanbul'un simgesi olan ortaçağ kulesi, Beyoğlu'nu ve Boğazı domin eder.", en: 'The medieval tower that is Istanbul\'s icon dominates Beyoğlu and the Bosphorus.' }, audio_urls: { tr: 'https://example.com/galata_tr.mp3', en: 'https://example.com/galata_en.mp3' }, image_url: 'https://example.com/galata.jpg', latitude: 41.0256, longitude: 28.9742, city: 'İstanbul', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Kültür', tts_status: 'completed', content_status: 'completed' },
  'poi_istanbul_basilica_cistern': { id: 'poi_istanbul_basilica_cistern', names: { tr: 'Yerebatan Sarnıcı', en: 'Basilica Cistern' }, descriptions: { tr: 'Bizans döneminin dev su deposu, Medusa başlı sütunlarıyla ünlüdür.', en: 'Byzantine era massive water reservoir, famous for its Medusa-head columns.' }, audio_urls: { tr: 'https://example.com/cistern_tr.mp3', en: 'https://example.com/cistern_en.mp3' }, image_url: 'https://example.com/cistern.jpg', latitude: 41.0081, longitude: 28.9779, city: 'İstanbul', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Kültür', tts_status: 'completed', content_status: 'completed' },
  'poi_istanbul_chora': { id: 'poi_istanbul_chora', names: { tr: 'Kariye Müzesi', en: 'Chora Museum' }, descriptions: { tr: 'Muzikleriyle ünlü Bizans kilisesi, dünyanın en güzel mozaiklerine ev sahipliği yapar.', en: 'Byzantine church famous for mosaics, hosting some of the world\'s finest.' }, audio_urls: { tr: 'https://example.com/chora_tr.mp3', en: 'https://example.com/chora_en.mp3' }, image_url: 'https://example.com/chora.jpg', latitude: 41.0317, longitude: 28.9397, city: 'İstanbul', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Kültür', tts_status: 'completed', content_status: 'completed' },
  'poi_istanbul_dolmabahce': { id: 'poi_istanbul_dolmabahce', names: { tr: 'Dolmabahçe Sarayı', en: 'Dolmabahçe Palace' }, descriptions: { tr: "Osmanlı'nın son sarayı, Boğaz manzaralı 285 odalı devasa yapı.", en: "Ottoman's last palace, massive 285-room structure with Bosphorus views." }, audio_urls: { tr: 'https://example.com/dolmabahce_tr.mp3', en: 'https://example.com/dolmabahce_en.mp3' }, image_url: 'https://example.com/dolmabahce.jpg', latitude: 41.0393, longitude: 29.0008, city: 'İstanbul', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Kültür', tts_status: 'completed', content_status: 'completed' },
  'poi_istanbul_topkapi': { id: 'poi_istanbul_topkapi', names: { tr: 'Topkapı Sarayı', en: 'Topkapi Palace' }, descriptions: { tr: 'Osmanlı padişahların 400 yıl ev sahipliği yaptığı saray, kutsal emanetler ve hazine.', en: 'Palace that hosted Ottoman sultans for 400 years, holy relics and treasury.' }, audio_urls: { tr: 'https://example.com/topkapi_tr.mp3', en: 'https://example.com/topkapi_en.mp3' }, image_url: 'https://example.com/topkapi.jpg', latitude: 41.0115, longitude: 28.9833, city: 'İstanbul', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Kültür', tts_status: 'completed', content_status: 'completed' },
  'poi_istanbul_suleymaniye': { id: 'poi_istanbul_suleymaniye', names: { tr: 'Süleymaniye Camii', en: 'Suleymaniye Mosque' }, descriptions: { tr: "Mimar Sinan'ın ustalık eseri, İstanbul siluetinin vazgeçilmez parçası.", en: "Mimar Sinan's masterpiece, indispensable part of Istanbul's silhouette." }, audio_urls: { tr: 'https://example.com/suleymaniye_tr.mp3', en: 'https://example.com/suleymaniye_en.mp3' }, image_url: 'https://example.com/suleymaniye.jpg', latitude: 41.0168, longitude: 28.9641, city: 'İstanbul', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Kültür', tts_status: 'completed', content_status: 'completed' },
  'poi_istanbul_grand_bazaar': { id: 'poi_istanbul_grand_bazaar', names: { tr: 'Kapalıçarşı', en: 'Grand Bazaar' }, descriptions: { tr: "Dünyanın en eski ve büyük kapalı çarşısı, 4000'den fazla dükkan.", en: "World's oldest and largest covered market, 4000+ shops." }, audio_urls: { tr: 'https://example.com/bazaar_tr.mp3', en: 'https://example.com/bazaar_en.mp3' }, image_url: 'https://example.com/bazaar.jpg', latitude: 41.0106, longitude: 28.9680, city: 'İstanbul', country: 'Türkiye', countryCode: 'TR', category: 'Alışveriş & Kültür', tts_status: 'completed', content_status: 'completed' },
  'poi_istanbul_spice_bazaar': { id: 'poi_istanbul_spice_bazaar', names: { tr: 'Mısır Çarşısı', en: 'Spice Bazaar' }, descriptions: { tr: 'Baharat ve şifa kokan tarihi çarşı, 1660\'dan beri hizmet veriyor.', en: 'Historic market scented with spices and healing, serving since 1660.' }, audio_urls: { tr: 'https://example.com/spice_tr.mp3', en: 'https://example.com/spice_en.mp3' }, image_url: 'https://example.com/spice.jpg', latitude: 41.0161, longitude: 28.9704, city: 'İstanbul', country: 'Türkiye', countryCode: 'TR', category: 'Alışveriş & Kültür', tts_status: 'completed', content_status: 'completed' },
  'poi_istanbul_pierre_loti': { id: 'poi_istanbul_pierre_loti', names: { tr: 'Pierre Loti Tepesi', en: 'Pierre Loti Hill' }, descriptions: { tr: 'Haliç manzaralı meşhur kahve ve teleferik, Fransız yazar Pierre Loti\'nin adıyla anılır.', en: 'Famous cafe and cable car with Golden Horn view, named after French writer Pierre Loti.' }, audio_urls: { tr: 'https://example.com/pierre_tr.mp3', en: 'https://example.com/pierre_en.mp3' }, image_url: 'https://example.com/pierre.jpg', latitude: 41.0458, longitude: 28.9497, city: 'İstanbul', country: 'Türkiye', countryCode: 'TR', category: 'Manzara & Kültür', tts_status: 'completed', content_status: 'completed' },
  'poi_istanbul_maidens_tower': { id: 'poi_istanbul_maidens_tower', names: { tr: 'Kız Kulesi', en: 'Maiden\'s Tower' }, descriptions: { tr: 'Boğaz ortasındaki efsanevi kule, Roma ve Bizans dönemlerine dayanır.', en: 'Legendary tower in the middle of Bosphorus, dating back to Roman and Byzantine eras.' }, audio_urls: { tr: 'https://example.com/maiden_tr.mp3', en: 'https://example.com/maiden_en.mp3' }, image_url: 'https://example.com/maiden.jpg', latitude: 41.0217, longitude: 29.0047, city: 'İstanbul', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Efsane', tts_status: 'completed', content_status: 'completed' },
  'poi_istanbul_balaton': { id: 'poi_istanbul_balaton', names: { tr: 'Balat Mahallesi', en: 'Balat District' }, descriptions: { tr: 'Renkli evleri, camileri, kiliseleri ve sinagoglarıyla UNESCO korumalı tarihi mahalle.', en: 'UNESCO-protected historic district with colorful houses, mosques, churches and synagogues.' }, audio_urls: { tr: 'https://example.com/balat_tr.mp3', en: 'https://example.com/balat_en.mp3' }, image_url: 'https://example.com/balat.jpg', latitude: 41.0300, longitude: 28.9480, city: 'İstanbul', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Kültür', tts_status: 'completed', content_status: 'completed' },
  'poi_istanbul_ortakoy': { id: 'poi_istanbul_ortakoy', names: { tr: 'Ortaköy', en: 'Ortaköy' }, descriptions: { tr: 'Boğaz kıyısındaki canlı semt, meşhur kumpır ve sanat galerileriyle ünlüdür.', en: 'Lively Bosphorus district famous for baked potatoes and art galleries.' }, audio_urls: { tr: 'https://example.com/ortakoy_tr.mp3', en: 'https://example.com/ortakoy_en.mp3' }, image_url: 'https://example.com/ortakoy.jpg', latitude: 41.0550, longitude: 29.0270, city: 'İstanbul', country: 'Türkiye', countryCode: 'TR', category: 'Yaşam & Kültür', tts_status: 'completed', content_status: 'completed' },

  // İzmir - 8 POIs
  'poi_izmir_ephesus': { id: 'poi_izmir_ephesus', names: { tr: 'Efes Antik Kenti', en: 'Ephesus Ancient City' }, descriptions: { tr: 'Dünya mirası listedeki Roma metropolü, Celsus Kütüphanesi ve Büyük Tiyatro.', en: 'Roman metropolis on World Heritage list, Library of Celsus and Grand Theatre.' }, audio_urls: { tr: 'https://example.com/ephesus_tr.mp3', en: 'https://example.com/ephesus_en.mp3' }, image_url: 'https://example.com/ephesus.jpg', latitude: 37.9497, longitude: 27.3639, city: 'İzmir', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Arkeoloji', tts_status: 'completed', content_status: 'completed' },
  'poi_izmir_agora': { id: 'poi_izmir_agora', names: { tr: 'İzmir Agorası', en: 'Smyrna Agora' }, descriptions: { tr: 'Antik alışveriş ve yönetim merkezi, dünya\'nın en iyi korunmuş agoralarından biri.', en: 'Ancient shopping and administrative center, one of world\'s best preserved agoras.' }, audio_urls: { tr: 'https://example.com/agora_tr.mp3', en: 'https://example.com/agora_en.mp3' }, image_url: 'https://example.com/agora.jpg', latitude: 38.4188, longitude: 27.1285, city: 'İzmir', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Arkeoloji', tts_status: 'completed', content_status: 'completed' },
  'poi_izmir_kadifekale': { id: 'poi_izmir_kadifekale', names: { tr: 'Kadifekale', en: 'Kadifekale Castle' }, descriptions: { tr: 'İzmir\'i gözetleyen antik kale, Alexandre Büyük dönemine dayanan surlarıyla.', en: 'Ancient castle overlooking İzmir, walls dating to Alexander the Great.' }, audio_urls: { tr: 'https://example.com/kadifekale_tr.mp3', en: 'https://example.com/kadifekale_en.mp3' }, image_url: 'https://example.com/kadifekale.jpg', latitude: 38.4188, longitude: 27.1285, city: 'İzmir', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Manzara', tts_status: 'completed', content_status: 'completed' },
  'poi_izmir_clock_tower': { id: 'poi_izmir_clock_tower', names: { tr: 'İzmir Saat Kulesi', en: 'Izmir Clock Tower' }, descriptions: { tr: "Konak Meydanı'nın simgesi, 1901 yapımı Osmanlı mimarisi.", en: "Icon of Konak Square, built in 1901, Ottoman architecture." }, audio_urls: { tr: 'https://example.com/clock_tr.mp3', en: 'https://example.com/clock_en.mp3' }, image_url: 'https://example.com/clock.jpg', latitude: 38.4232, longitude: 27.1386, city: 'İzmir', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Sembol', tts_status: 'completed', content_status: 'completed' },
  'poi_izmir_asansor': { id: 'poi_izmir_asansor', names: { tr: 'Asansör', en: 'Asansor' }, descriptions: { tr: 'Karşıyaka\'yı bağlayan tarihi asansör, Dario Moreno sokakının simgesi.', en: 'Historic elevator connecting Karşıyaka, icon of Dario Moreno street.' }, audio_urls: { tr: 'https://example.com/asansor_tr.mp3', en: 'https://example.com/asansor_en.mp3' }, image_url: 'https://example.com/asansor.jpg', latitude: 38.4384, longitude: 27.1289, city: 'İzmir', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Mimarî', tts_status: 'completed', content_status: 'completed' },
  'poi_izmir_konak_square': { id: 'poi_izmir_konak_square', names: { tr: 'Konak Meydanı', en: 'Konak Square' }, descriptions: { tr: "İzmir'in kalbi, sahil şeridi ve tarihi konak binası.", en: "Heart of İzmir, waterfront promenade and historic governor's building." }, audio_urls: { tr: 'https://example.com/konak_tr.mp3', en: 'https://example.com/konak_en.mp3' }, image_url: 'https://example.com/konak.jpg', latitude: 38.4232, longitude: 27.1386, city: 'İzmir', country: 'Türkiye', countryCode: 'TR', category: 'Yaşam & Tarih', tts_status: 'completed', content_status: 'completed' },
  'poi_izmir_alsancak': { id: 'poi_izmir_alsancak', names: { tr: 'Alsancak', en: 'Alsancak' }, descriptions: { tr: 'Eğlence ve alışveriş merkezi semt, Kordon boyu yürüyüş rotası.', en: 'Entertainment and shopping district, Kordon waterfront walking path.' }, audio_urls: { tr: 'https://example.com/alsancak_tr.mp3', en: 'https://example.com/alsancak_en.mp3' }, image_url: 'https://example.com/alsancak.jpg', latitude: 38.4385, longitude: 27.1444, city: 'İzmir', country: 'Türkiye', countryCode: 'TR', category: 'Yaşam & Eğlence', tts_status: 'completed', content_status: 'completed' },
  'poi_izmir_kemeralti': { id: 'poi_izmir_kemeralti', names: { tr: 'Kemeraltı Çarşısı', en: 'Kemeralti Bazaar' }, descriptions: { tr: 'Tarihi doku içinde devasa açık hava çarşısı, 300 yıldır ticaret merkezi.', en: 'Massive open-air bazaar in historic fabric, trade center for 300 years.' }, audio_urls: { tr: 'https://example.com/kemeralti_tr.mp3', en: 'https://example.com/kemeralti_en.mp3' }, image_url: 'https://example.com/kemeralti.jpg', latitude: 38.4212, longitude: 27.1367, city: 'İzmir', country: 'Türkiye', countryCode: 'TR', category: 'Alışveriş & Tarih', tts_status: 'completed', content_status: 'completed' },

  // Antalya - 10 POIs
  'poi_antalya_hadrian_gate': { id: 'poi_antalya_hadrian_gate', names: { tr: 'Hadrian Kapısı', en: 'Hadrian\'s Gate' }, descriptions: { tr: 'Roma İmparatoru Hadrian\'a armağan edilen kapı, Antalya\'nın kapısı.', en: 'Gate gifted to Roman Emperor Hadrian, gateway to Antalya.' }, audio_urls: { tr: 'https://example.com/hadrian_tr.mp3', en: 'https://example.com/hadrian_en.mp3' }, image_url: 'https://example.com/hadrian.jpg', latitude: 36.8855, longitude: 30.7057, city: 'Antalya', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Arkeoloji', tts_status: 'completed', content_status: 'completed' },
  'poi_antalya_perge': { id: 'poi_antalya_perge', names: { tr: 'Perge Antik Kenti', en: 'Perge Ancient City' }, descriptions: { tr: "Pamfilya'nın başkenti, stadı ve sütunlu caddesi ünlüdür.", en: "Capital of Pamphylia, famous for its stadium and colonnaded street." }, audio_urls: { tr: 'https://example.com/perge_tr.mp3', en: 'https://example.com/perge_en.mp3' }, image_url: 'https://example.com/perge.jpg', latitude: 36.9594, longitude: 30.8528, city: 'Antalya', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Arkeoloji', tts_status: 'completed', content_status: 'completed' },
  'poi_antalya_aspendos': { id: 'poi_antalya_aspendos', names: { tr: 'Aspendos Antik Tiyatrosu', en: 'Aspendos Theatre' }, descriptions: { tr: "Dünyanın en iyi korunmuş Roma tiyatrosu, 15.000 kişilik kapasite.", en: "World's best preserved Roman theatre, 15,000 capacity." }, audio_urls: { tr: 'https://example.com/aspendos_tr.mp3', en: 'https://example.com/aspendos_en.mp3' }, image_url: 'https://example.com/aspendos.jpg', latitude: 36.9389, longitude: 31.1725, city: 'Antalya', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Arkeoloji', tts_status: 'completed', content_status: 'completed' },
  'poi_antalya_termessos': { id: 'poi_antalya_termessos', names: { tr: 'Termessos Antik Kenti', en: 'Termessos Ancient City' }, descriptions: { tr: 'Dağ tepesindeki, işgal edilemeyen antik kent, doğa ile tarihin buluştuğu yer.', en: 'Ancient city on mountain peak, never conquered, where nature meets history.' }, audio_urls: { tr: 'https://example.com/termessos_tr.mp3', en: 'https://example.com/termessos_en.mp3' }, image_url: 'https://example.com/termessos.jpg', latitude: 36.9878, longitude: 30.4614, city: 'Antalya', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Doğa', tts_status: 'completed', content_status: 'completed' },
  'poi_antalya_olympos': { id: 'poi_antalya_olympos', names: { tr: 'Olympos Antik Kenti', en: 'Olympos Ancient City' }, descriptions: { tr: 'Sahil şeridinde doğa ile tarihin buluştuğu yer, Yanartaş (Chimera) yakını.', en: 'Where nature meets history on coastline, near Yanartaş (Chimera).' }, audio_urls: { tr: 'https://example.com/olympos_tr.mp3', en: 'https://example.com/olympos_en.mp3' }, image_url: 'https://example.com/olympos.jpg', latitude: 36.3967, longitude: 30.4783, city: 'Antalya', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Doğa', tts_status: 'completed', content_status: 'completed' },
  'poi_antalya_phaselis': { id: 'poi_antalya_phaselis', names: { tr: 'Phaselis Antik Kenti', en: 'Phaselis Ancient City' }, descriptions: { tr: 'Üç limanı olan antik liman kenti, orman içinde saklı bir cennet.', en: 'Ancient port city with three harbors, hidden paradise in the forest.' }, audio_urls: { tr: 'https://example.com/phaselis_tr.mp3', en: 'https://example.com/phaselis_en.mp3' }, image_url: 'https://example.com/phaselis.jpg', latitude: 36.5333, longitude: 30.5583, city: 'Antalya', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Deniz', tts_status: 'completed', content_status: 'completed' },
  'poi_antalya_kaleici': { id: 'poi_antalya_kaleici', names: { tr: 'Kaleiçi', en: 'Kaleici Old Town' }, descriptions: { tr: 'Osmanlı evleri ve Roma limanı kalıntıları, dar sokakların labirenti.', en: 'Ottoman houses and Roman harbor ruins, labyrinth of narrow streets.' }, audio_urls: { tr: 'https://example.com/kaleici_tr.mp3', en: 'https://example.com/kaleici_en.mp3' }, image_url: 'https://example.com/kaleici.jpg', latitude: 36.8855, longitude: 30.7057, city: 'Antalya', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Yaşam', tts_status: 'completed', content_status: 'completed' },
  'poi_antalya_duzlercami': { id: 'poi_antalya_duzlercami', names: { tr: 'Düzlerçamı', en: 'Duzlercami' }, descriptions: { tr: 'Doğa ve tarih iç içe geçen piknik alanı, antik yol kalıntıları.', en: 'Picnic area where nature and history intertwine, ancient road remnants.' }, audio_urls: { tr: 'https://example.com/duzlercami_tr.mp3', en: 'https://example.com/duzlercami_en.mp3' }, image_url: 'https://example.com/duzlercami.jpg', latitude: 36.9456, longitude: 30.6789, city: 'Antalya', country: 'Türkiye', countryCode: 'TR', category: 'Doğa & Tarih', tts_status: 'completed', content_status: 'completed' },
  'poi_antalya_karain': { id: 'poi_antalya_karain', names: { tr: 'Karain Mağarası', en: 'Karain Cave' }, descriptions: { tr: "Anadolu'da insan varlığının en eski kanıtları, 500.000 yıllık izler.", en: "Oldest evidence of human presence in Anatolia, 500,000-year traces." }, audio_urls: { tr: 'https://example.com/karain_tr.mp3', en: 'https://example.com/karain_en.mp3' }, image_url: 'https://example.com/karain.jpg', latitude: 37.0667, longitude: 30.5833, city: 'Antalya', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Arkeoloji', tts_status: 'completed', content_status: 'completed' },
  'poi_antalya_myra': { id: 'poi_antalya_myra', names: { tr: 'Myra Antik Kenti', en: 'Myra Ancient City' }, descriptions: { tr: 'Likya mezarları ve antik tiyatrosu, Aziz Nikolaos kilisesi yakını.', en: 'Lycean tombs and ancient theatre, near Church of St. Nicholas.' }, audio_urls: { tr: 'https://example.com/myra_tr.mp3', en: 'https://example.com/myra_en.mp3' }, image_url: 'https://example.com/myra.jpg', latitude: 36.2583, longitude: 29.9861, city: 'Antalya', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Arkeoloji', tts_status: 'completed', content_status: 'completed' },

  // Nevşehir (Kapadokya) - 6 POIs
  'poi_nevsehir_goreme': { id: 'poi_nevsehir_goreme', names: { tr: 'Göreme Açık Hava Müzesi', en: 'Goreme Open Air Museum' }, descriptions: { tr: 'Peri bacaları ve kazı kiliseler, UNESCO Dünya Mirası.', en: 'Fairy chimneys and rock-cut churches, UNESCO World Heritage.' }, audio_urls: { tr: 'https://example.com/goreme_tr.mp3', en: 'https://example.com/goreme_en.mp3' }, image_url: 'https://example.com/goreme.jpg', latitude: 38.6431, longitude: 34.8289, city: 'Nevşehir', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Doğa', tts_status: 'completed', content_status: 'completed' },
  'poi_nevsehir_underground': { id: 'poi_nevsehir_underground', names: { tr: 'Derinkuyu Yeraltı Şehri', en: 'Derinkuyu Underground City' }, descriptions: { tr: '18 kat derinliğinde dev yeraltı şehri, 20.000 kişiye ev sahipliği.', en: 'Massive underground city 18 levels deep, housed 20,000 people.' }, audio_urls: { tr: 'https://example.com/derinkuyu_tr.mp3', en: 'https://example.com/derinkuyu_en.mp3' }, image_url: 'https://example.com/derinkuyu.jpg', latitude: 38.3731, longitude: 34.7394, city: 'Nevşehir', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Mühendislik', tts_status: 'completed', content_status: 'completed' },
  'poi_nevsehir_uzengi': { id: 'poi_nevsehir_uzengi', names: { tr: 'Uzengi Vadisi', en: 'Uzengi Valley' }, descriptions: { tr: 'Yürüyüş rotaları ve peri bacaları, balon turlarının geçtiği vadilerden biri.', en: 'Hiking trails and fairy chimneys, one of valleys crossed by balloon tours.' }, audio_urls: { tr: 'https://example.com/uzengi_tr.mp3', en: 'https://example.com/uzengi_en.mp3' }, image_url: 'https://example.com/uzengi.jpg', latitude: 38.6667, longitude: 34.8500, city: 'Nevşehir', country: 'Türkiye', countryCode: 'TR', category: 'Doğa & Yürüyüş', tts_status: 'completed', content_status: 'completed' },
  'poi_nevsehir_pasabag': { id: 'poi_nevsehir_pasabag', names: { tr: 'Paşabağ (Rahipler Vadisi)', en: 'Pasabag Valley' }, descriptions: { tr: 'Mantarlı peri bacalarının en yoğun olduğu vadide, keşişlerin yaşadığı yer.', en: 'Valley with densest mushroom fairy chimneys, where hermits lived.' }, audio_urls: { tr: 'https://example.com/pasabag_tr.mp3', en: 'https://example.com/pasabag_en.mp3' }, image_url: 'https://example.com/pasabag.jpg', latitude: 38.6683, longitude: 34.8583, city: 'Nevşehir', country: 'Türkiye', countryCode: 'TR', category: 'Doğa & Tarih', tts_status: 'completed', content_status: 'completed' },
  'poi_nevsehir_devrent': { id: 'poi_nevsehir_devrent', names: { tr: 'Devrent Vadisi (Hayal Vadisi)', en: 'Devrent Valley' }, descriptions: { tr: 'Hayvan figürlerine benzeyen peri bacaları, doğanın heykel atölyesi.', en: 'Fairy chimneys resembling animal figures, nature\'s sculpture workshop.' }, audio_urls: { tr: 'https://example.com/devrent_tr.mp3', en: 'https://example.com/devrent_en.mp3' }, image_url: 'https://example.com/devrent.jpg', latitude: 38.6767, longitude: 34.8733, city: 'Nevşehir', country: 'Türkiye', countryCode: 'TR', category: 'Doğa & Mimarî', tts_status: 'completed', content_status: 'completed' },
  'poi_nevsehir_ortahisar': { id: 'poi_nevsehir_ortahisar', names: { tr: 'Ortahisar Kalesi', en: 'Ortahisar Castle' }, descriptions: { tr: 'Doğal bir peri bacası üzerine inşa edilmiş kale, bölgenin stratejik noktası.', en: 'Castle built on a natural fairy chimney, strategic point of region.' }, audio_urls: { tr: 'https://example.com/ortahisar_tr.mp3', en: 'https://example.com/ortahisar_en.mp3' }, image_url: 'https://example.com/ortahisar.jpg', latitude: 38.6167, longitude: 34.7833, city: 'Nevşehir', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Doğa', tts_status: 'completed', content_status: 'completed' },

  // Muğla - 7 POIs
  'poi_mugla_bodrum_castle': { id: 'poi_mugla_bodrum_castle', names: { tr: 'Bodrum Kalesi', en: 'Bodrum Castle' }, descriptions: { tr: 'Rhodesli Şovalyeler tarafından inşa edilen kale, Sualtı Arkeoloji Müzesi.', en: 'Castle built by Knights of Rhodes, Museum of Underwater Archaeology.' }, audio_urls: { tr: 'https://example.com/bodrum_tr.mp3', en: 'https://example.com/bodrum_en.mp3' }, image_url: 'https://example.com/bodrum.jpg', latitude: 37.0344, longitude: 27.4306, city: 'Muğla', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Müzecilik', tts_status: 'completed', content_status: 'completed' },
  'poi_mugla_knidos': { id: 'poi_mugla_knidos', names: { tr: 'Knidos Antik Kenti', en: 'Knidos Ancient City' }, descriptions: { tr: 'Aphrodite heykeli ve çifte limanı, bilim ve sanat merkezi.', en: 'Aphrodite statue and double harbor, center of science and art.' }, audio_urls: { tr: 'https://example.com/knidos_tr.mp3', en: 'https://example.com/knidos_en.mp3' }, image_url: 'https://example.com/knidos.jpg', latitude: 36.6833, longitude: 27.3667, city: 'Muğla', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Arkeoloji', tts_status: 'completed', content_status: 'completed' },
  'poi_mugla_kaunos': { id: 'poi_mugla_kaunos', names: { tr: 'Kaunos Antik Kenti', en: 'Kaunos Ancient City' }, descriptions: { tr: 'Kral mezarları ve antik tiyatro, Dalyan Çayı kıyısında.', en: 'King tombs and ancient theatre, on banks of Dalyan River.' }, audio_urls: { tr: 'https://example.com/kaunos_tr.mp3', en: 'https://example.com/kaunos_en.mp3' }, image_url: 'https://example.com/kaunos.jpg', latitude: 36.8333, longitude: 28.6333, city: 'Muğla', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Doğa', tts_status: 'completed', content_status: 'completed' },
  'poi_mugla_letoon': { id: 'poi_mugla_letoon', names: { tr: 'Letoon Antik Kenti', en: 'Letoon Ancient City' }, descriptions: { tr: 'Leto tapınağı ve mozaikler, Xanthos ile birlikte UNESCO mirası.', en: 'Leto temple and mosaics, UNESCO heritage with Xanthos.' }, audio_urls: { tr: 'https://example.com/letoon_tr.mp3', en: 'https://example.com/letoon_en.mp3' }, image_url: 'https://example.com/letoon.jpg', latitude: 36.7833, longitude: 28.7833, city: 'Muğla', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Arkeoloji', tts_status: 'completed', content_status: 'completed' },
  'poi_mugla_xanthos': { id: 'poi_mugla_xanthos', names: { tr: 'Xanthos Antik Kenti', en: 'Xanthos Ancient City' }, descriptions: { tr: 'Likya federasyonunun başkenti, Nereid Anıtı ve Harpy Anıtı.', en: 'Capital of Lycian Federation, Nereid Monument and Harpy Tomb.' }, audio_urls: { tr: 'https://example.com/xanthos_tr.mp3', en: 'https://example.com/xanthos_en.mp3' }, image_url: 'https://example.com/xanthos.jpg', latitude: 36.3500, longitude: 29.3167, city: 'Muğla', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Arkeoloji', tts_status: 'completed', content_status: 'completed' },
  'poi_mugla_patara': { id: 'poi_mugla_patara', names: { tr: 'Patara Antik Kenti ve Plajı', en: 'Patara Ancient City & Beach' }, descriptions: { tr: "Dünyanın en eski parlamentosu ve 18 km plaj, deniz kaplumbağaları yumurtlama yeri.", en: "World's oldest parliament and 18km beach, sea turtle nesting ground." }, audio_urls: { tr: 'https://example.com/patara_tr.mp3', en: 'https://example.com/patara_en.mp3' }, image_url: 'https://example.com/patara.jpg', latitude: 36.2667, longitude: 29.2833, city: 'Muğla', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Plaj', tts_status: 'completed', content_status: 'completed' },
  'poi_mugla_saklikent': { id: 'poi_mugla_saklikent', names: { tr: 'Saklıkent Kanyonu', en: 'Saklikent Canyon' }, descriptions: { tr: "Türkiye'nin en uzun kanyonu, yürüyüş rotası ve soğuk su kaynağı.", en: "Turkey's longest canyon, hiking trail and cold water source." }, audio_urls: { tr: 'https://example.com/saklikent_tr.mp3', en: 'https://example.com/saklikent_en.mp3' }, image_url: 'https://example.com/saklikent.jpg', latitude: 36.5833, longitude: 29.3833, city: 'Muğla', country: 'Türkiye', countryCode: 'TR', category: 'Doğa & Macera', tts_status: 'completed', content_status: 'completed' },

  // Ankara - 5 POIs
  'poi_ankara_anitkabir': { id: 'poi_ankara_anitkabir', names: { tr: 'Anıtkabir', en: 'Anitkabir' }, descriptions: { tr: "Mustafa Kemal Atatürk'ün anıt mezarı, Türk milletinin saygısının sembolü.", en: "Mausoleum of Mustafa Kemal Atatürk, symbol of Turkish nation's respect." }, audio_urls: { tr: 'https://example.com/anitkabir_tr.mp3', en: 'https://example.com/anitkabir_en.mp3' }, image_url: 'https://example.com/anitkabir.jpg', latitude: 39.9251, longitude: 32.8364, city: 'Ankara', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Anıt', tts_status: 'completed', content_status: 'completed' },
  'poi_ankara_museum_of_anatolian': { id: 'poi_ankara_museum_of_anatolian', names: { tr: 'Anadolu Medeniyetleri Müzesi', en: 'Museum of Anatolian Civilizations' }, descriptions: { tr: 'Hitit, Frig, Urartu eserlerinin sergilendiği dünya çapında ünlü müze.', en: 'World-renowned museum exhibiting Hittite, Phrygian, Urartian artifacts.' }, audio_urls: { tr: 'https://example.com/anatolian_tr.mp3', en: 'https://example.com/anatolian_en.mp3' }, image_url: 'https://example.com/anatolian.jpg', latitude: 39.9431, longitude: 32.8578, city: 'Ankara', country: 'Türkiye', countryCode: 'TR', category: 'Müzecilik & Tarih', tts_status: 'completed', content_status: 'completed' },
  'poi_ankara_haci_bayram': { id: 'poi_ankara_haci_bayram', names: { tr: 'Hacı Bayram Camii', en: 'Haci Bayram Mosque' }, descriptions: { tr: "Ankara'nın simgesi olan 15. yüzyıl camii, Hacı Bayram Veli türbesi.", en: "15th century mosque, symbol of Ankara, Hacı Bayram Veli tomb." }, audio_urls: { tr: 'https://example.com/haci_bayram_tr.mp3', en: 'https://example.com/haci_bayram_en.mp3' }, image_url: 'https://example.com/haci_bayram.jpg', latitude: 39.9431, longitude: 32.8578, city: 'Ankara', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Din', tts_status: 'completed', content_status: 'completed' },
  'poi_ankara_roman_bath': { id: 'poi_ankara_roman_bath', names: { tr: 'Roma Hamamı', en: 'Roman Bath' }, descriptions: { tr: '3. yüzyıl Roma hamamı kalıntıları, Ankara\'nın Roma geçmişinin kanıtı.', en: '3rd century Roman bath ruins, proof of Ankara\'s Roman past.' }, audio_urls: { tr: 'https://example.com/roman_bath_tr.mp3', en: 'https://example.com/roman_bath_en.mp3' }, image_url: 'https://example.com/roman_bath.jpg', latitude: 39.9417, longitude: 32.8567, city: 'Ankara', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Arkeoloji', tts_status: 'completed', content_status: 'completed' },
  'poi_ankara_citadel': { id: 'poi_ankara_citadel', names: { tr: 'Ankara Kalesi', en: 'Ankara Castle' }, descriptions: { tr: 'Şehri gözetleyen tarihi kale ve mahalle, Hitit\'lerden Osmanlılara kalıntılar.', en: 'Historic castle and neighborhood overlooking city, remains from Hittites to Ottomans.' }, audio_urls: { tr: 'https://example.com/ankara_castle_tr.mp3', en: 'https://example.com/ankara_castle_en.mp3' }, image_url: 'https://example.com/ankara_castle.jpg', latitude: 39.9406, longitude: 32.8625, city: 'Ankara', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Manzara', tts_status: 'completed', content_status: 'completed' },

  // Bursa - 6 POIs
  'poi_bursa_ulu_cami': { id: 'poi_bursa_ulu_cami', names: { tr: 'Ulu Cami', en: 'Grand Mosque of Bursa' }, descriptions: { tr: 'Osmanlı mimarisinin erken dönemi örneklerinden biri, 20 kubbeli.', en: 'Early Ottoman architecture example, 20 domes.' }, audio_urls: { tr: 'https://example.com/ulu_cami_tr.mp3', en: 'https://example.com/ulu_cami_en.mp3' }, image_url: 'https://example.com/ulu_cami.jpg', latitude: 40.1835, longitude: 29.0575, city: 'Bursa', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Mimarî', tts_status: 'completed', content_status: 'completed' },
  'poi_bursa_yesil_turbe': { id: 'poi_bursa_yesil_turbe', names: { tr: 'Yeşil Türbe', en: 'Green Tomb' }, descriptions: { tr: 'Çelebi Sultan Mehmed\'in türbesi, çini kaplamasıyla ünlüdür.', en: 'Tomb of Çelebi Sultan Mehmed, famous for tile decoration.' }, audio_urls: { tr: 'https://example.com/yesil_turbe_tr.mp3', en: 'https://example.com/yesil_turbe_en.mp3' }, image_url: 'https://example.com/yesil_turbe.jpg', latitude: 40.1878, longitude: 29.0672, city: 'Bursa', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Mimarî', tts_status: 'completed', content_status: 'completed' },
  'poi_bursa_koza_han': { id: 'poi_bursa_koza_han', names: { tr: 'Koza Han', en: 'Koza Han' }, descriptions: { tr: 'Tarihi ipek pazarı, Osmanlı döneminden beri ticaret merkezi.', en: 'Historic silk market, trade center since Ottoman era.' }, audio_urls: { tr: 'https://example.com/koza_han_tr.mp3', en: 'https://example.com/koza_han_en.mp3' }, image_url: 'https://example.com/koza_han.jpg', latitude: 40.1830, longitude: 29.0580, city: 'Bursa', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Ticaret', tts_status: 'completed', content_status: 'completed' },
  'poi_bursa_uludag': { id: 'poi_bursa_uludag', names: { tr: 'Uludağ', en: 'Mount Uludag' }, descriptions: { tr: 'Marmara\'nın en yüksek dağı, kış sporları ve doğa yürüyüşleri merkezi.', en: 'Highest mountain in Marmara, winter sports and nature hiking center.' }, audio_urls: { tr: 'https://example.com/uludag_tr.mp3', en: 'https://example.com/uludag_en.mp3' }, image_url: 'https://example.com/uludag.jpg', latitude: 40.0783, longitude: 29.1867, city: 'Bursa', country: 'Türkiye', countryCode: 'TR', category: 'Doğa & Spor', tts_status: 'completed', content_status: 'completed' },
  'poi_bursa_cumalikizik': { id: 'poi_bursa_cumalikizik', names: { tr: 'Cumalıkızık Köyü', en: 'Cumalikizik Village' }, descriptions: { tr: 'UNESCO Dünya Mirası, 700 yıllık Osmanlı köyü, ahşap evler.', en: 'UNESCO World Heritage, 700-year Ottoman village, wooden houses.' }, audio_urls: { tr: 'https://example.com/cumalikizik_tr.mp3', en: 'https://example.com/cumalikizik_en.mp3' }, image_url: 'https://example.com/cumalikizik.jpg', latitude: 40.1667, longitude: 29.1500, city: 'Bursa', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Kültür', tts_status: 'completed', content_status: 'completed' },
  'poi_bursa_murat_hudavendigar': { id: 'poi_bursa_murat_hudavendigar', names: { tr: 'Murat Hüdavendigar Külliyesi', en: 'Murad Hudavendigar Complex' }, descriptions: { tr: 'I. Murat\'a ait külliye, cami, medrese, imaret ve türbe.', en: 'Complex of Murad I, mosque, madrasa, soup kitchen and tomb.' }, audio_urls: { tr: 'https://example.com/murat_hudavendigar_tr.mp3', en: 'https://example.com/murat_hudavendigar_en.mp3' }, image_url: 'https://example.com/murat_hudavendigar.jpg', latitude: 40.1890, longitude: 29.0620, city: 'Bursa', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Mimarî', tts_status: 'completed', content_status: 'completed' },

  // Çanakkale - 5 POIs
  'poi_canakkale_troia': { id: 'poi_canakkale_troia', names: { tr: 'Troya Antik Kenti', en: 'Troy Ancient City' }, descriptions: { tr: 'İlyada efsanesinin geçtiği 9 katlı antik kent, UNESCO mirası.', en: '9-layer ancient city of Iliad legend, UNESCO heritage.' }, audio_urls: { tr: 'https://example.com/troia_tr.mp3', en: 'https://example.com/troia_en.mp3' }, image_url: 'https://example.com/troia.jpg', latitude: 39.9575, longitude: 26.2389, city: 'Çanakkale', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Efsane', tts_status: 'completed', content_status: 'completed' },
  'poi_canakkale_gelibolu': { id: 'poi_canakkale_gelibolu', names: { tr: 'Gelibolu Yarımadası', en: 'Gallipoli Peninsula' }, descriptions: { tr: 'Çanakkale Savaşı anıtları ve mezarlıkları, barış ve hatıra parkı.', en: 'Gallipoli Campaign monuments and cemeteries, peace and memorial park.' }, audio_urls: { tr: 'https://example.com/gelibolu_tr.mp3', en: 'https://example.com/gelibolu_en.mp3' }, image_url: 'https://example.com/gelibolu.jpg', latitude: 40.3833, longitude: 26.8333, city: 'Çanakkale', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Anıt', tts_status: 'completed', content_status: 'completed' },
  'poi_canakkale_assos': { id: 'poi_canakkale_assos', names: { tr: 'Assos (Behramkale)', en: 'Assos' }, descriptions: { tr: 'Aristo\'nun okulu kurduğu antik kent, Athena tapınağı ve manzara.', en: 'Ancient city where Aristotle founded school, Athena temple and views.' }, audio_urls: { tr: 'https://example.com/assos_tr.mp3', en: 'https://example.com/assos_en.mp3' }, image_url: 'https://example.com/assos.jpg', latitude: 39.4917, longitude: 26.3367, city: 'Çanakkale', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Felsefe', tts_status: 'completed', content_status: 'completed' },
  'poi_canakkale_bozcaada': { id: 'poi_canakkale_bozcaada', names: { tr: 'Bozcaada', en: 'Bozcaada' }, descriptions: { tr: 'Ege\'nin incisi, şarap bağları, kale ve sakin plajları.', en: 'Gem of Aegean, vineyards, castle and serene beaches.' }, audio_urls: { tr: 'https://example.com/bozcaada_tr.mp3', en: 'https://example.com/bozcaada_en.mp3' }, image_url: 'https://example.com/bozcaada.jpg', latitude: 39.8333, longitude: 26.0667, city: 'Çanakkale', country: 'Türkiye', countryCode: 'TR', category: 'Ada & Yaşam', tts_status: 'completed', content_status: 'completed' },
  'poi_canakkale_ayvalik': { id: 'poi_canakkale_ayvalik', names: { tr: 'Ayvalık ve Cunda Adası', en: 'Ayvalik & Cunda Island' }, descriptions: { tr: 'Zeytin ağaçları, tarihi Rum evleri ve meşhur şeytan sofrası manzarası.', en: 'Olive groves, historic Greek houses and famous Devil\'s Table view.' }, audio_urls: { tr: 'https://example.com/ayvalik_tr.mp3', en: 'https://example.com/ayvalik_en.mp3' }, image_url: 'https://example.com/ayvalik.jpg', latitude: 39.3167, longitude: 26.7000, city: 'Çanakkale', country: 'Türkiye', countryCode: 'TR', category: 'Ada & Kültür', tts_status: 'completed', content_status: 'completed' },

  // Trabzon - 4 POIs
  'poi_trabzon_sumela': { id: 'poi_trabzon_sumela', names: { tr: 'Sümela Manastırı', en: 'Sumela Monastery' }, descriptions: { tr: 'Kaya kütlemesine asılı 1600 yıllık manastır, Karadeniz\'in mucizesi.', en: '1600-year-old monastery clinging to cliff, miracle of Black Sea.' }, audio_urls: { tr: 'https://example.com/sumela_tr.mp3', en: 'https://example.com/sumela_en.mp3' }, image_url: 'https://example.com/sumela.jpg', latitude: 40.6886, longitude: 39.6500, city: 'Trabzon', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Doğa', tts_status: 'completed', content_status: 'completed' },
  'poi_trabzon_ayder': { id: 'poi_trabzon_ayder', names: { tr: 'Ayder Yaylası', en: 'Ayder Plateau' }, descriptions: { tr: 'Termal suları, şelaleleri ve yeşil doğasıyla ünlü yayla.', en: 'Famous plateau with thermal waters, waterfalls and green nature.' }, audio_urls: { tr: 'https://example.com/ayder_tr.mp3', en: 'https://example.com/ayder_en.mp3' }, image_url: 'https://example.com/ayder.jpg', latitude: 40.9667, longitude: 40.9333, city: 'Trabzon', country: 'Türkiye', countryCode: 'TR', category: 'Doğa & Sağlık', tts_status: 'completed', content_status: 'completed' },
  'poi_trabzon_uzungol': { id: 'poi_trabzon_uzungol', names: { tr: 'Uzungöl', en: 'Uzungol' }, descriptions: { tr: 'Baraj gölü çevresinde dağlar içinde gömülü cennet köy.', en: 'Paradise village nestled in mountains around dam lake.' }, audio_urls: { tr: 'https://example.com/uzungol_tr.mp3', en: 'https://example.com/uzungol_en.mp3' }, image_url: 'https://example.com/uzungol.jpg', latitude: 40.9167, longitude: 40.2833, city: 'Trabzon', country: 'Türkiye', countryCode: 'TR', category: 'Doğa & Manzara', tts_status: 'completed', content_status: 'completed' },
  'poi_trabzon_hagia_sophia': { id: 'poi_trabzon_hagia_sophia', names: { tr: 'Trabzon Aya Sofya Müzesi', en: 'Trabzon Hagia Sophia Museum' }, descriptions: { tr: '13. yüzyıl Bizans kilisesi, freskleri ve Boğaz manzarası.', en: '13th century Byzantine church, frescoes and Bosphorus view.' }, audio_urls: { tr: 'https://example.com/trabzon_hagia_tr.mp3', en: 'https://example.com/trabzon_hagia_en.mp3' }, image_url: 'https://example.com/trabzon_hagia.jpg', latitude: 41.0050, longitude: 39.7333, city: 'Trabzon', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Müzecilik', tts_status: 'completed', content_status: 'completed' },

  // Konya - 5 POIs
  'poi_konya_mevlana': { id: 'poi_konya_mevlana', names: { tr: 'Mevlana Müzesi', en: 'Mevlana Museum' }, descriptions: { tr: 'Mevlana Celaleddin Rumi\'nin türbesi ve semahane, tasavvuf merkezi.', en: 'Tomb of Mevlana Celaleddin Rumi and semahane, sufism center.' }, audio_urls: { tr: 'https://example.com/mevlana_tr.mp3', en: 'https://example.com/mevlana_en.mp3' }, image_url: 'https://example.com/mevlana.jpg', latitude: 37.8713, longitude: 32.4846, city: 'Konya', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Tasavvuf', tts_status: 'completed', content_status: 'completed' },
  'poi_konya_catalhoyuk': { id: 'poi_konya_catalhoyuk', names: { tr: 'Çatalhöyük', en: 'Catalhoyuk' }, descriptions: { tr: '9000 yıllık neolitik kentleşme, UNESCO Dünya Mirası.', en: '9000-year-old Neolithic settlement, UNESCO World Heritage.' }, audio_urls: { tr: 'https://example.com/catalhoyuk_tr.mp3', en: 'https://example.com/catalhoyuk_en.mp3' }, image_url: 'https://example.com/catalhoyuk.jpg', latitude: 37.6667, longitude: 32.8333, city: 'Konya', country: 'Türkiye', countryCode: 'TR', category: 'Arkeoloji & Tarih', tts_status: 'completed', content_status: 'completed' },
  'poi_konya_alaeddin': { id: 'poi_konya_alaeddin', names: { tr: 'Alaeddin Tepesi ve Camii', en: 'Alaeddin Hill and Mosque' }, descriptions: { tr: 'Selçuklu dönemine ait kale tepesindeki cami ve şehzade türbeleri.', en: 'Seljuk mosque on castle hill and prince tombs.' }, audio_urls: { tr: 'https://example.com/alaeddin_tr.mp3', en: 'https://example.com/alaeddin_en.mp3' }, image_url: 'https://example.com/alaeddin.jpg', latitude: 37.8733, longitude: 32.4917, city: 'Konya', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Mimarî', tts_status: 'completed', content_status: 'completed' },
  'poi_konya_karatay': { id: 'poi_konya_karatay', names: { tr: 'Karatay Medresesi', en: 'Karatay Madrasa' }, descriptions: { tr: 'Selçuklu çini sanatının zirvesi, mavi çinilerle ünlüdür.', en: 'Pinnacle of Seljuk tile art, famous for blue tiles.' }, audio_urls: { tr: 'https://example.com/karatay_tr.mp3', en: 'https://example.com/karatay_en.mp3' }, image_url: 'https://example.com/karatay.jpg', latitude: 37.8700, longitude: 32.4883, city: 'Konya', country: 'Türkiye', countryCode: 'TR', category: 'Tarih & Sanat', tts_status: 'completed', content_status: 'completed' },
  'poi_konya_tuz_golu': { id: 'poi_konya_tuz_golu', names: { tr: 'Tuz Gölü', en: 'Lake Tuz' }, descriptions: { tr: "Türkiye'nin ikinci büyük gölü, flamingo sürüleri ve tuz kristalleri.", en: "Turkey's second largest lake, flamingo flocks and salt crystals." }, audio_urls: { tr: 'https://example.com/tuz_golu_tr.mp3', en: 'https://example.com/tuz_golu_en.mp3' }, image_url: 'https://example.com/tuz_golu.jpg', latitude: 38.6667, longitude: 33.3333, city: 'Konya', country: 'Türkiye', countryCode: 'TR', category: 'Doğa & Kuş Cenneti', tts_status: 'completed', content_status: 'completed' },

  // Athens - 4 POIs
  'poi_athens_acropolis': { id: 'poi_athens_acropolis', names: { tr: 'Akropol', en: 'Acropolis' }, descriptions: { tr: 'Antik Yunan uygarlığının simgesi, Parthenon tapınağı.', en: 'Symbol of ancient Greek civilization, Parthenon temple.' }, audio_urls: { tr: 'https://example.com/acropolis_tr.mp3', en: 'https://example.com/acropolis_en.mp3' }, image_url: 'https://example.com/acropolis.jpg', latitude: 37.9715, longitude: 23.7267, city: 'Athens', country: 'Greece', countryCode: 'GR', category: 'Tarih & Arkeoloji', tts_status: 'completed', content_status: 'completed' },
  'poi_athens_agora': { id: 'poi_athens_agora', names: { tr: 'Antik Agora', en: 'Ancient Agora' }, descriptions: { tr: 'Antik Atina\'nın ticaret ve toplum merkezi, Hephaestus tapınağı.', en: 'Trade and civic center of ancient Athens, Temple of Hephaestus.' }, audio_urls: { tr: 'https://example.com/athens_agora_tr.mp3', en: 'https://example.com/athens_agora_en.mp3' }, image_url: 'https://example.com/athens_agora.jpg', latitude: 37.9750, longitude: 23.7225, city: 'Athens', country: 'Greece', countryCode: 'GR', category: 'Tarih & Arkeoloji', tts_status: 'completed', content_status: 'completed' },
  'poi_athens_plaka': { id: 'poi_athens_plaka', names: { tr: 'Plaka Mahallesi', en: 'Plaka District' }, descriptions: { tr: 'Akropol eteklerindeki tarihi mahalle, dar sokaklar ve tavernalar.', en: 'Historic district under Acropolis slopes, narrow streets and tavernas.' }, audio_urls: { tr: 'https://example.com/plaka_tr.mp3', en: 'https://example.com/plaka_en.mp3' }, image_url: 'https://example.com/plaka.jpg', latitude: 37.9700, longitude: 23.7300, city: 'Athens', country: 'Greece', countryCode: 'GR', category: 'Yaşam & Kültür', tts_status: 'completed', content_status: 'completed' },
  'poi_athens_syntagma': { id: 'poi_athens_syntagma', names: { tr: 'Syntagma Meydanı', en: 'Syntagma Square' }, descriptions: { tr: 'Atina\'nın ana meydanı, Parlamento binası ve muhafız töreni.', en: 'Athens\' main square, Parliament building and changing of the guard.' }, audio_urls: { tr: 'https://example.com/syntagma_tr.mp3', en: 'https://example.com/syntagma_en.mp3' }, image_url: 'https://example.com/syntagma.jpg', latitude: 37.9755, longitude: 23.7348, city: 'Athens', country: 'Greece', countryCode: 'GR', category: 'Yaşam & Siyaset', tts_status: 'completed', content_status: 'completed' },

  // Thessaloniki - 3 POIs
  'poi_thessaloniki_white_tower': { id: 'poi_thessaloniki_white_tower', names: { tr: 'Beyaz Kule', en: 'White Tower' }, descriptions: { tr: 'Selanik\'in sembolü, 15. yüzyıl Osmanlı kulesi ve müze.', en: 'Symbol of Thessaloniki, 15th century Ottoman tower and museum.' }, audio_urls: { tr: 'https://example.com/white_tower_tr.mp3', en: 'https://example.com/white_tower_en.mp3' }, image_url: 'https://example.com/white_tower.jpg', latitude: 40.6290, longitude: 22.9400, city: 'Thessaloniki', country: 'Greece', countryCode: 'GR', category: 'Tarih & Sembol', tts_status: 'completed', content_status: 'completed' },
  'poi_thessaloniki_rotunda': { id: 'poi_thessaloniki_rotunda', names: { tr: 'Rotunda', en: 'Rotunda' }, descriptions: { tr: 'Roma döneminden kalma dev sılığı yapı, mozaikleriyle ünlüdür.', en: 'Massive domed structure from Roman era, famous for mosaics.' }, audio_urls: { tr: 'https://example.com/rotunda_tr.mp3', en: 'https://example.com/rotunda_en.mp3' }, image_url: 'https://example.com/rotunda.jpg', latitude: 40.6333, longitude: 22.9500, city: 'Thessaloniki', country: 'Greece', countryCode: 'GR', category: 'Tarih & Mimarî', tts_status: 'completed', content_status: 'completed' },
  'poi_thessaloniki_aristotelous': { id: 'poi_thessaloniki_aristotelous', names: { tr: 'Aristotelous Meydanı', en: 'Aristotelous Square' }, descriptions: { tr: 'Selanik\'in ana meydanı, deniz manzaralı neoklasik mimari.', en: 'Thessaloniki\'s main square, sea-view neoclassical architecture.' }, audio_urls: { tr: 'https://example.com/aristotelous_tr.mp3', en: 'https://example.com/aristotelous_en.mp3' }, image_url: 'https://example.com/aristotelous.jpg', latitude: 40.6370, longitude: 22.9420, city: 'Thessaloniki', country: 'Greece', countryCode: 'GR', category: 'Yaşam & Mimarî', tts_status: 'completed', content_status: 'completed' },

  // Sofia - 3 POIs
  'poi_sofia_alexander_nevsky': { id: 'poi_sofia_alexander_nevsky', names: { tr: 'Aleksandr Nevski Kilisesi', en: 'Alexander Nevsky Cathedral' }, descriptions: { tr: 'Balkanların en büyük Ortodoks kilisesi, altın kubbeleriyle ünlüdür.', en: 'Largest Orthodox cathedral in Balkans, famous for golden domes.' }, audio_urls: { tr: 'https://example.com/alexander_nevsky_tr.mp3', en: 'https://example.com/alexander_nevsky_en.mp3' }, image_url: 'https://example.com/alexander_nevsky.jpg', latitude: 42.6967, longitude: 23.3292, city: 'Sofia', country: 'Bulgaria', countryCode: 'BG', category: 'Tarih & Din', tts_status: 'completed', content_status: 'completed' },
  'poi_sofia_vitosha': { id: 'poi_sofia_vitosha', names: { tr: 'Vitosha Dağı', en: 'Vitosha Mountain' }, descriptions: { tr: 'Sofia\'yı gözetleyen dağ, kayak merkezi ve yürüyüş rotaları.', en: 'Mountain overlooking Sofia, ski center and hiking trails.' }, audio_urls: { tr: 'https://example.com/vitosha_tr.mp3', en: 'https://example.com/vitosha_en.mp3' }, image_url: 'https://example.com/vitosha.jpg', latitude: 42.5500, longitude: 23.2833, city: 'Sofia', country: 'Bulgaria', countryCode: 'BG', category: 'Doğa & Spor', tts_status: 'completed', content_status: 'completed' },
  'poi_sofia_boyana': { id: 'poi_sofia_boyana', names: { tr: 'Boyana Kilisesi', en: 'Boyana Church' }, descriptions: { tr: '13. yüzyıl freskleriyle UNESCO Dünya Mirası, Orta Çağ sanatının zirvesi.', en: '13th century frescoes UNESCO World Heritage, pinnacle of medieval art.' }, audio_urls: { tr: 'https://example.com/boyana_tr.mp3', en: 'https://example.com/boyana_en.mp3' }, image_url: 'https://example.com/boyana.jpg', latitude: 42.6500, longitude: 23.2667, city: 'Sofia', country: 'Bulgaria', countryCode: 'BG', category: 'Tarih & Sanat', tts_status: 'completed', content_status: 'completed' },

  // Plovdiv - 3 POIs
  'poi_plovdiv_ancient_theatre': { id: 'poi_plovdiv_ancient_theatre', names: { tr: 'Antik Tiyatro', en: 'Ancient Theatre' }, descriptions: { tr: 'Roma döneminden kalma, hâlâ kullanılan antik tiyatro.', en: 'Roman era ancient theatre still in use today.' }, audio_urls: { tr: 'https://example.com/plovdiv_theatre_tr.mp3', en: 'https://example.com/plovdiv_theatre_en.mp3' }, image_url: 'https://example.com/plovdiv_theatre.jpg', latitude: 42.1475, longitude: 24.7500, city: 'Plovdiv', country: 'Bulgaria', countryCode: 'BG', category: 'Tarih & Arkeoloji', tts_status: 'completed', content_status: 'completed' },
  'poi_plovdiv_old_town': { id: 'poi_plovdiv_old_town', names: { tr: 'Eski Şehir (Kapana)', en: 'Old Town (Kapana)' }, descriptions: { tr: 'Uluslararası mimarlık bienali ev sahibi, revizyonist Osmanlı evleri.', en: 'Host of intl architecture biennale, revival Ottoman houses.' }, audio_urls: { tr: 'https://example.com/plovdiv_old_tr.mp3', en: 'https://example.com/plovdiv_old_en.mp3' }, image_url: 'https://example.com/plovdiv_old.jpg', latitude: 42.1500, longitude: 24.7450, city: 'Plovdiv', country: 'Bulgaria', countryCode: 'BG', category: 'Tarih & Kültür', tts_status: 'completed', content_status: 'completed' },
  'poi_plovdiv_roman_stadium': { id: 'poi_plovdiv_roman_stadium', names: { tr: 'Roma Stadyumu', en: 'Roman Stadium' }, descriptions: { tr: 'Şehir merkezinin altında yatan 30.000 kişilik Roma Stadyumu.', en: '30,000 capacity Roman Stadium lying under city center.' }, audio_urls: { tr: 'https://example.com/plovdiv_stadium_tr.mp3', en: 'https://example.com/plovdiv_stadium_en.mp3' }, image_url: 'https://example.com/plovdiv_stadium.jpg', latitude: 42.1450, longitude: 24.7470, city: 'Plovdiv', country: 'Bulgaria', countryCode: 'BG', category: 'Tarih & Arkeoloji', tts_status: 'completed', content_status: 'completed' },

  // Belgrade - 3 POIs
  'poi_belgrade_kalemegdan': { id: 'poi_belgrade_kalemegdan', names: { tr: 'Kalemegdan Kalesi', en: 'Kalemegdan Fortress' }, descriptions: { tr: 'Sava ve Danube\'nin kucaklaştığı tarihi kale ve park.', en: 'Historic fortress and park where Sava meets Danube.' }, audio_urls: { tr: 'https://example.com/kalemegdan_tr.mp3', en: 'https://example.com/kalemegdan_en.mp3' }, image_url: 'https://example.com/kalemegdan.jpg', latitude: 44.8233, longitude: 20.4500, city: 'Belgrade', country: 'Serbia', countryCode: 'RS', category: 'Tarih & Manzara', tts_status: 'completed', content_status: 'completed' },
  'poi_belgrade_saint_sava': { id: 'poi_belgrade_saint_sava', names: { tr: 'Sveti Sava Kilisesi', en: 'Saint Sava Temple' }, descriptions: { tr: 'Dünyanın en büyük Ortodoks kiliselerinden biri, mozaikleriyle ünlüdür.', en: 'One of world\'s largest Orthodox churches, famous for mosaics.' }, audio_urls: { tr: 'https://example.com/saint_sava_tr.mp3', en: 'https://example.com/saint_sava_en.mp3' }, image_url: 'https://example.com/saint_sava.jpg', latitude: 44.7983, longitude: 20.4683, city: 'Belgrade', country: 'Serbia', countryCode: 'RS', category: 'Tarih & Din', tts_status: 'completed', content_status: 'completed' },
  'poi_belgrade_skadarlija': { id: 'poi_belgrade_skadarlija', names: { tr: 'Skadarlija', en: 'Skadarlija' }, descriptions: { tr: 'Belgrad\'ın bohem mahallesi, kafeler ve sanat atölyeleri.', en: 'Belgrade\'s bohemian quarter, cafes and art studios.' }, audio_urls: { tr: 'https://example.com/skadarlija_tr.mp3', en: 'https://example.com/skadarlija_en.mp3' }, image_url: 'https://example.com/skadarlija.jpg', latitude: 44.8183, longitude: 20.4617, city: 'Belgrade', country: 'Serbia', countryCode: 'RS', category: 'Yaşam & Kültür', tts_status: 'completed', content_status: 'completed' },

  // Bucharest - 3 POIs
  'poi_bucharest_parliament': { id: 'poi_bucharest_parliament', names: { tr: 'Parlamento Sarayı', en: 'Palace of Parliament' }, descriptions: { tr: 'Dünyanın ikinci en büyük binası, Ceaușescu dönemine ait.', en: 'World\'s second largest building, Ceaușescu era.' }, audio_urls: { tr: 'https://example.com/parliament_tr.mp3', en: 'https://example.com/parliament_en.mp3' }, image_url: 'https://example.com/parliament.jpg', latitude: 44.4278, longitude: 26.0875, city: 'Bucharest', country: 'Romania', countryCode: 'RO', category: 'Tarih & Mimarî', tts_status: 'completed', content_status: 'completed' },
  'poi_bucharest_old_town': { id: 'poi_bucharest_old_town', names: { tr: 'Eski Şehir (Lipscani)', en: 'Old Town (Lipscani)' }, descriptions: { tr: 'Tarihi hanlar, kiliseler ve canlı gece hayatı.', en: 'Historic inns, churches and vibrant nightlife.' }, audio_urls: { tr: 'https://example.com/bucharest_old_tr.mp3', en: 'https://example.com/bucharest_old_en.mp3' }, image_url: 'https://example.com/bucharest_old.jpg', latitude: 44.4333, longitude: 26.1000, city: 'Bucharest', country: 'Romania', countryCode: 'RO', category: 'Tarih & Yaşam', tts_status: 'completed', content_status: 'completed' },
  'poi_bucharest_village_museum': { id: 'poi_bucharest_village_museum', names: { tr: 'Köy Müzesi', en: 'Village Museum' }, descriptions: { tr: 'Açık hava etnoğrafya müzesi, Romanya\'nın her bölgesinden evler.', en: 'Open-air ethnographic museum, houses from all Romania regions.' }, audio_urls: { tr: 'https://example.com/village_museum_tr.mp3', en: 'https://example.com/village_museum_en.mp3' }, image_url: 'https://example.com/village_museum.jpg', latitude: 44.4667, longitude: 26.0833, city: 'Bucharest', country: 'Romania', countryCode: 'RO', category: 'Kültür & Müzecilik', tts_status: 'completed', content_status: 'completed' },

  // Skopje - 2 POIs
  'poi_skopje_stone_bridge': { id: 'poi_skopje_stone_bridge', names: { tr: 'Taş Köprü', en: 'Stone Bridge' }, descriptions: { tr: 'Ottoman dönemine ait Vardar Nehri üzerindeki tarihi köprü.', en: 'Ottoman era historic bridge over Vardar River.' }, audio_urls: { tr: 'https://example.com/stone_bridge_tr.mp3', en: 'https://example.com/stone_bridge_en.mp3' }, image_url: 'https://example.com/stone_bridge.jpg', latitude: 41.9981, longitude: 21.4254, city: 'Skopje', country: 'North Macedonia', countryCode: 'MK', category: 'Tarih & Mimarî', tts_status: 'completed', content_status: 'completed' },
  'poi_skopje_matka_canyon': { id: 'poi_skopje_matka_canyon', names: { tr: 'Matka Kanyonu', en: 'Matka Canyon' }, descriptions: { tr: 'Şehir merkezine yakın doğal harika, mağaralar ve kayak rotaları.', en: 'Natural wonder near city center, caves and kayaking routes.' }, audio_urls: { tr: 'https://example.com/matka_canyon_tr.mp3', en: 'https://example.com/matka_canyon_en.mp3' }, image_url: 'https://example.com/matka_canyon.jpg', latitude: 41.9600, longitude: 21.3500, city: 'Skopje', country: 'North Macedonia', countryCode: 'MK', category: 'Doğa & Macera', tts_status: 'completed', content_status: 'completed' },

  // Tirana - 2 POIs
  'poi_tirana_skanderbeg': { id: 'poi_tirana_skanderbeg', names: { tr: 'Skanderbeg Meydanı', en: 'Skanderbeg Square' }, descriptions: { tr: 'Tiran\'ın ana meydanı, milli kahraman Skanderbeg heykeli.', en: 'Tirana\'s main square, national hero Skanderbeg statue.' }, audio_urls: { tr: 'https://example.com/skanderbeg_tr.mp3', en: 'https://example.com/skanderbeg_en.mp3' }, image_url: 'https://example.com/skanderbeg.jpg', latitude: 41.3275, longitude: 19.8187, city: 'Tirana', country: 'Albania', countryCode: 'AL', category: 'Tarih & Sembol', tts_status: 'completed', content_status: 'completed' },
  'poi_tirana_bunkart': { id: 'poi_tirana_bunkart', names: { tr: 'Bunk\'Art', en: 'BunkArt' }, descriptions: { tr: 'Soğuk Savaş dönemine ait dev bunker, sanat ve tarih müzesi.', en: 'Cold War era massive bunker, art and history museum.' }, audio_urls: { tr: 'https://example.com/bunkart_tr.mp3', en: 'https://example.com/bunkart_en.mp3' }, image_url: 'https://example.com/bunkart.jpg', latitude: 41.3150, longitude: 19.8300, city: 'Tirana', country: 'Albania', countryCode: 'AL', category: 'Tarih & Müzecilik', tts_status: 'completed', content_status: 'completed' }
};

// ========================================
// Utility Functions
// ========================================
function $(id) { return document.getElementById(id); }

function escapeHtml(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = String(str);
  return div.innerHTML;
}

function formatTime(seconds) {
  if (!seconds || isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function getPoiAudioUrl(poi, lang) {
  return poi?.audio_urls?.[lang] || poi?.audio_url || '';
}

function getPoiName(poi, lang) {
  return poi?.names?.[lang] || poi?.names?.tr || poi?.id || '';
}

function getPoiDescription(poi, lang) {
  return poi?.descriptions?.[lang] || poi?.descriptions?.tr || poi?.description || '';
}

function getPoiImageUrl(poi) {
  return poi?.image_url || '';
}

// ========================================
// Initialize Static Data
// ========================================
function initStaticData() {
  state.yarimburgazPoi = YARIMBURGAZ_POI;
  state.cities = STATIC_CITIES;
  state.allPois = Object.values(STATIC_POIS);
}

// ========================================
// iPhone Mockup - Yarımburgaz Mağarası
// ========================================
function renderIphoneMockup() {
  const lang = getCurrentLang();
  const poi = state.yarimburgazPoi;
  
  if (!poi) return;
  
  const name = getPoiName(poi, lang);
  const desc = getPoiDescription(poi, lang);
  const audioUrl = getPoiAudioUrl(poi, lang);
  const imageUrl = getPoiImageUrl(poi);
  const city = poi.city || 'İstanbul';
  
  // Update title
  const titleEl = $('phoneStoryTitle');
  if (titleEl) titleEl.textContent = name;
  
  // Update description
  const descEl = $('phoneStoryDesc');
  if (descEl) descEl.textContent = desc;
  
  // Update city badge
  const cityEl = $('phoneStoryCity');
  if (cityEl) cityEl.textContent = city;
  
  // Update cover image with error handling
  const coverImg = $('phoneStoryCover');
  const coverPlaceholder = $('phoneStoryCoverPlaceholder');
  if (coverImg) {
    if (imageUrl) {
      // Set up error handler before setting src
      coverImg.onerror = () => {
        coverImg.classList.add('hidden');
        if (coverPlaceholder) coverPlaceholder.classList.remove('hidden');
      };
      coverImg.onload = () => {
        coverImg.classList.remove('hidden');
        if (coverPlaceholder) coverPlaceholder.classList.add('hidden');
      };
      coverImg.src = imageUrl;
    } else {
      coverImg.classList.add('hidden');
      if (coverPlaceholder) coverPlaceholder.classList.remove('hidden');
    }
  }
  
  // Setup audio player
  setupEmbeddedPlayer(audioUrl, name, imageUrl, lang);
  
  // Update CTA text
  const ctaTextEl = $('phoneCtaText');
  if (ctaTextEl) ctaTextEl.textContent = t('phoneMockupCtaText');
}

// ========================================
// Embedded Audio Player
// ========================================
function setupEmbeddedPlayer(audioUrl, title, coverUrl, lang) {
  const playBtn = $('playerPlayBtn');
  const pauseBtn = $('playerPauseBtn');
  const progressBar = $('playerProgress');
  const progressFill = $('playerProgressFill');
  const currentTimeEl = $('playerCurrentTime');
  const durationEl = $('playerDuration');
  const coverImg = $('playerCover');
  
  if (!playBtn || !pauseBtn || !progressBar || !progressFill) return;
  
  // Update cover with error handling - dark gradient fallback
  if (coverImg) {
    if (coverUrl) {
      coverImg.onerror = () => {
        coverImg.src = '';
        coverImg.style.background = 'linear-gradient(135deg, #1a1436 0%, #2d2450 100%)';
      };
      coverImg.src = coverUrl;
    } else {
      coverImg.src = '';
      coverImg.style.background = 'linear-gradient(135deg, #1a1436 0%, #2d2450 100%)';
    }
  }
  
  // Update title
  const titleEl = $('playerTitleText');
  const subEl = $('playerTitleSub');
  if (titleEl) titleEl.textContent = title;
  if (subEl) subEl.textContent = t('phoneMockupFallbackTitle');
  
  // Clean up previous audio
  if (state.currentAudio) {
    state.currentAudio.pause();
    state.currentAudio.removeEventListener('timeupdate', onTimeUpdate);
    state.currentAudio.removeEventListener('loadedmetadata', onLoadedMetadata);
    state.currentAudio.removeEventListener('ended', onAudioEnded);
    state.currentAudio.removeEventListener('error', onAudioError);
    state.currentAudio = null;
  }
  
  if (!audioUrl) {
    playBtn.disabled = true;
    playBtn.title = t('phoneMockupError');
    return;
  }
  
  playBtn.disabled = false;
  
  // Create new audio element
  const audio = new Audio(audioUrl);
  state.currentAudio = audio;
  
  audio.addEventListener('timeupdate', onTimeUpdate);
  audio.addEventListener('loadedmetadata', onLoadedMetadata);
  audio.addEventListener('ended', onAudioEnded);
  audio.addEventListener('error', onAudioError);
  
  // Play button
  playBtn.onclick = () => {
    // Pause any other playing audio
    pauseAllOtherAudio(audio);
    audio.play().catch(err => {
      console.error('Audio play failed:', err);
      showPlayerError();
    });
  };
  
  // Pause button
  pauseBtn.onclick = () => {
    audio.pause();
  };
  
  // Progress bar click
  progressBar.onclick = (e) => {
    const rect = progressBar.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audio.currentTime = percent * audio.duration;
  };
  
  function onLoadedMetadata() {
    durationEl.textContent = formatTime(audio.duration);
    currentTimeEl.textContent = '0:00';
  }
  
  function onTimeUpdate() {
    const percent = (audio.currentTime / audio.duration) * 100;
    progressFill.style.width = `${percent}%`;
    currentTimeEl.textContent = formatTime(audio.currentTime);
  }
  
  function onAudioEnded() {
    playBtn.classList.remove('hidden');
    pauseBtn.classList.add('hidden');
    progressFill.style.width = '0%';
    currentTimeEl.textContent = '0:00';
  }
  
  function onAudioError() {
    showPlayerError();
  }
  
  function showPlayerError() {
    playBtn.classList.add('hidden');
    pauseBtn.classList.add('hidden');
    currentTimeEl.textContent = t('phoneMockupError');
    durationEl.textContent = '';
  }
}

function pauseAllOtherAudio(exceptAudio) {
  // In this implementation, we only have one audio player
  // But this function can be extended if needed
}

function updatePlayerUI(playing) {
  const playBtn = $('playerPlayBtn');
  const pauseBtn = $('playerPauseBtn');
  
  if (playBtn && pauseBtn) {
    if (playing) {
      playBtn.classList.add('hidden');
      pauseBtn.classList.remove('hidden');
    } else {
      playBtn.classList.remove('hidden');
      pauseBtn.classList.add('hidden');
    }
  }
}

// Listen for audio events to update UI
document.addEventListener('play', (e) => {
  if (e.target === state.currentAudio) {
    updatePlayerUI(true);
  }
}, true);

document.addEventListener('pause', (e) => {
  if (e.target === state.currentAudio) {
    updatePlayerUI(false);
  }
}, true);

// ========================================
// Leaflet Map
// ========================================
async function initMap() {
  const mapContainer = $('showcase-map');
  const errorEl = $('mapError');
  
  if (!mapContainer) return;
  
  try {
    // Wait for Leaflet to load (should already be loaded from index.html)
    if (typeof L === 'undefined') {
      await loadLeaflet();
    }
    
    // Initialize map centered on Turkey
    state.map = L.map('showcase-map', {
      center: [39.0, 35.0],
      zoom: 6,
      zoomControl: true,
      scrollWheelZoom: true,
      doubleClickZoom: true,
      boxZoom: true,
      keyboard: true,
      tap: true,
      touchZoom: true
    });
    
    // Add CartoDB Dark Matter tile layer (free, no API key)
    const cartoLayer = L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(state.map);

    // Fallback to standard OSM tiles if CartoDB fails - invert via CSS filter to keep dark theme
    cartoLayer.on('tileerror', () => {
      if (state.map && !state._fallbackApplied) {
        state._fallbackApplied = true;
        cartoLayer.remove();
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 19
        }).addTo(state.map);
        // Apply dark theme filter to tile pane
        const tilePane = state.map.getPane('tilePane');
        if (tilePane) tilePane.style.filter = 'invert(1) hue-rotate(180deg)';
      }
    });
    
    // Create markers layer group
    state.markersLayer = L.layerGroup().addTo(state.map);
    
    // Render markers
    renderMapMarkers();
    
    // Setup city filter
    setupCityFilter();
    
  } catch (error) {
    console.error('Map initialization failed:', error);
    if (errorEl) errorEl.classList.remove('hidden');
  }
}

function loadLeaflet() {
  return new Promise((resolve, reject) => {
    // Load Leaflet CSS
    const cssLink = document.createElement('link');
    cssLink.rel = 'stylesheet';
    cssLink.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    cssLink.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
    cssLink.crossOrigin = 'anonymous';
    document.head.appendChild(cssLink);
    
    // Load Leaflet JS
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';
    script.crossOrigin = 'anonymous';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Leaflet'));
    document.head.appendChild(script);
    
    // Also load MarkerCluster for clustering
    const clusterCss = document.createElement('link');
    clusterCss.rel = 'stylesheet';
    clusterCss.href = 'https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.css';
    document.head.appendChild(clusterCss);
    
    const clusterCssDefault = document.createElement('link');
    clusterCssDefault.rel = 'stylesheet';
    clusterCssDefault.href = 'https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.Default.css';
    document.head.appendChild(clusterCssDefault);
    
    const clusterScript = document.createElement('script');
    clusterScript.src = 'https://unpkg.com/leaflet.markercluster@1.5.3/dist/leaflet.markercluster.js';
    clusterScript.onload = () => {};
    clusterScript.onerror = () => console.warn('MarkerCluster failed to load');
    document.head.appendChild(clusterScript);
  });
}

function renderMapMarkers() {
  if (!state.map || !state.markersLayer) return;
  
  const lang = getCurrentLang();
  const pois = state.selectedCity === 'all' 
    ? state.allPois 
    : state.allPois.filter(p => p.city === state.selectedCity);
  
  // Clear existing markers
  state.markersLayer.clearLayers();
  
  // Check if MarkerCluster is available
  const useClustering = typeof L.MarkerClusterGroup !== 'undefined';
  let clusterGroup = null;
  
  if (useClustering) {
    clusterGroup = L.markerClusterGroup({
      spiderfyOnMaxZoom: true,
      showCoverageOnHover: false,
      zoomToBoundsOnClick: true,
      maxClusterRadius: 50,
      iconCreateFunction: (cluster) => {
        const count = cluster.getChildCount();
        return L.divIcon({
          html: `<div><span>${count}</span></div>`,
          className: 'marker-cluster',
          iconSize: L.point(48, 48)
        });
      }
    });
  }
  
  pois.forEach(poi => {
    if (!Number.isFinite(poi.latitude) || !Number.isFinite(poi.longitude)) return;
    if (poi.tts_status !== 'completed') return; // Only show completed
    
    const marker = createPoiMarker(poi, lang);
    if (marker) {
      if (useClustering && clusterGroup) {
        clusterGroup.addLayer(marker);
      } else {
        state.markersLayer.addLayer(marker);
      }
    }
  });
  
  if (useClustering && clusterGroup) {
    state.map.addLayer(clusterGroup);
  }
}

function createPoiMarker(poi, lang) {
  const name = getPoiName(poi, lang);
  const city = poi.city || '';
  const desc = getPoiDescription(poi, lang);
  const imageUrl = getPoiImageUrl(poi);
  
  // Create custom marker icon
  const markerHtml = `
    <div class="poi-marker-icon" title="${escapeHtml(name)}">
      <div class="poi-marker-pin">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
      </div>
    </div>
  `;
  
  const icon = L.divIcon({
    html: markerHtml,
    className: 'poi-marker',
    iconSize: L.point(44, 44),
    iconAnchor: L.point(22, 44)
  });
  
  const marker = L.marker([poi.latitude, poi.longitude], { icon });
  
  // Create popup content
  const popupContent = createPopupContent(poi, lang, name, city, desc, imageUrl);
  marker.bindPopup(popupContent, {
    className: 'poi-popup',
    minWidth: 280,
    maxWidth: 320
  });
  
  return marker;
}

function createPopupContent(poi, lang, name, city, desc, imageUrl) {
  const container = document.createElement('div');
  container.className = 'poi-popup-card';
  
  const shortDesc = desc.length > 180 ? desc.substring(0, 180) + '...' : desc;
  
  container.innerHTML = `
    ${imageUrl ? `<img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(name)}" class="poi-popup-cover" loading="lazy">` : ''}
    <div class="poi-popup-content">
      <h3 class="poi-popup-title">${escapeHtml(name)}</h3>
      <div class="poi-popup-meta">
        <span class="poi-popup-city">${escapeHtml(city)}</span>
      </div>
      <p class="poi-popup-desc">${escapeHtml(shortDesc)}</p>
      <button class="poi-popup-btn" data-download-btn>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="7 10 12 15 17 10"></polyline>
          <line x1="12" y1="15" x2="12" y2="3"></line>
        </svg>
        <span>${t('showcasePopupDownload')}</span>
      </button>
    </div>
  `;
  
  // Add click handler for download button
  const downloadBtn = container.querySelector('[data-download-btn]');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      // Scroll to journey section or open mailto
      const journeySection = document.getElementById('uygulama');
      if (journeySection) {
        journeySection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
  
  return container;
}

function setupCityFilter() {
  const cityList = $('cityList');
  if (!cityList) return;
  
  const lang = getCurrentLang();
  
  cityList.innerHTML = '';
  
  // "All Cities" button
  const allBtn = document.createElement('button');
  allBtn.className = 'city-item' + (state.selectedCity === 'all' ? ' active' : '');
  allBtn.setAttribute('data-city', 'all');
  allBtn.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="2" y1="12" x2="22" y2="12"></line>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
    </svg>
    <span>${t('showcaseAllCities')}</span>
    <span class="city-item-count">${state.allPois.length} ${tPlural('showcasePoiCount', 'showcasePoiCountPlural', state.allPois.length)}</span>
  `;
  allBtn.addEventListener('click', () => selectCity('all'));
  cityList.appendChild(allBtn);
  
  // City buttons
  state.cities.forEach(cityData => {
    const btn = document.createElement('button');
    btn.className = 'city-item' + (state.selectedCity === cityData.name ? ' active' : '');
    btn.setAttribute('data-city', cityData.name);
    btn.innerHTML = `
      <span>${escapeHtml(cityData.name)}</span>
      <span class="city-item-count">${cityData.count} ${tPlural('showcasePoiCount', 'showcasePoiCountPlural', cityData.count)}</span>
    `;
    btn.addEventListener('click', () => selectCity(cityData.name));
    cityList.appendChild(btn);
  });
}

function selectCity(cityName) {
  if (state.selectedCity === cityName) return;
  
  state.selectedCity = cityName;
  
  // Update active state in UI
  document.querySelectorAll('.city-item').forEach(btn => {
    if (btn.getAttribute('data-city') === cityName) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
  
  // Fly to city on map
  if (state.map && cityName !== 'all') {
    const cityData = state.cities.find(c => c.name === cityName);
    if (cityData && Number.isFinite(cityData.lat) && Number.isFinite(cityData.lng)) {
      state.map.flyTo([cityData.lat, cityData.lng], 10, {
        duration: 1.5,
        easeLinearity: 0.25
      });
    }
  } else if (state.map && cityName === 'all') {
    // Fly to Turkey overview
    state.map.flyTo([39.0, 35.0], 6, {
      duration: 1.5,
      easeLinearity: 0.25
    });
  }
  
  // Re-render markers
  renderMapMarkers();
  
  // Update URL hash for deep linking
  window.history.replaceState(null, '', cityName === 'all' ? '#' : `#city=${encodeURIComponent(cityName)}`);
}

// ========================================
// Language Change Handler
// ========================================
function onLanguageChanged(lang) {
  // Re-render iPhone mockup
  renderIphoneMockup();
  
  // Re-render city filter
  setupCityFilter();
  
  // Re-render map popups (they'll be recreated on next open)
  renderMapMarkers();
}

// ========================================
// Main Initialization
// ========================================
export async function initShowcase() {
  // Initialize i18n
  initI18n();
  initLanguageSelector();
  
  // Listen for language changes
  window.addEventListener('languageChanged', (e) => {
    onLanguageChanged(e.detail.lang);
  });
  
  // Initialize static data
  initStaticData();
  
  // Render iPhone mockup
  renderIphoneMockup();
  
  // Initialize map (using static data)
  await initMap();
  
  // Check for deep link city
  const hash = window.location.hash;
  if (hash.startsWith('#city=')) {
    const cityName = decodeURIComponent(hash.substring(6));
    if (state.cities.some(c => c.name === cityName)) {
      // Wait a bit for map to be ready
      setTimeout(() => selectCity(cityName), 500);
    }
  }
  
  state.isLoading = false;
}

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initShowcase);
} else {
  initShowcase();
}

// Export for debugging
window.RoadCastShowcase = {
  state,
  selectCity,
  getCurrentLang,
  setLanguage
};