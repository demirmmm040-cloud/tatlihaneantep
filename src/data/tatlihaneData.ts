export const BRAND_IMAGES = {
  hero: '/src/assets/images/hero_chocolate_dessert_1798296103807.jpg',
  pakize: '/src/assets/images/signature_pakize_dessert_1798296104716.jpg',
  sanSebastian: '/src/assets/images/pistachio_san_sebastian_1798296104608.jpg',
  dubaiCup: '/src/assets/images/dubai_cup_dessert_1798296104587.jpg',
  interior: '/src/assets/images/tatlihane_cafe_interior_1798296104446.jpg',
  artisanTable: '/src/assets/images/artisan_desserts_table_1798296105196.jpg',
  coffeeBeans: '/src/assets/images/coffee_step_beans_1798453053265.jpg',
  coffeeGrinding: '/src/assets/images/coffee_step_grinding_1798453053348.jpg',
  coffeeExtraction: '/src/assets/images/coffee_step_extraction_v2.jpg',
  coffeeMilk: '/src/assets/images/coffee_step_milk_1798453054834.jpg',
  coffeeLatteArt: '/src/assets/images/coffee_step_latte_art_1798453054716.jpg',
  eventBirthday: '/src/assets/images/event_birthday_1798453608375.jpg',
  eventFriends: '/src/assets/images/event_friends_1798453608225.jpg',
  eventFamily: '/src/assets/images/event_family_1798453608833.jpg',
  eventGroup: '/src/assets/images/event_group_table_1798453609327.jpg',
  eventBusiness: '/src/assets/images/event_business_meeting_1798453610094.jpg',
  eventSpecial: '/src/assets/images/event_special_occasion_1798453609671.jpg',
} as const;

export const BRAND_CONTACT = {
  name: 'Tatlıhane',
  city: 'Gaziantep',
  address: 'Değirmiçem, Mehmet Emin Kılıçkale Cd., 27090 Şehitkamil/Gaziantep',
  phoneDisplay: '0342 909 55 17',
  phoneHref: 'tel:+903429095517',
  // WhatsApp Business numarasını ülke kodu ile, boşluk ve "+" olmadan güncelleyebilirsiniz (ör. '905XXXXXXXXX').
  whatsappNumber: '903429095517',
  instagramHandle: '@gaziantep_tatlihane',
  instagramUrl: 'https://www.instagram.com/gaziantep_tatlihane/',
  onlineMenuUrl: 'https://qrmenuapp.akinsoft.com.tr/N7VBHF/merkez/menu',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=De%C4%9Firmi%C3%A7em%2C+Mehmet+Emin+K%C4%B1l%C4%B1%C3%A7kale+Cd.%2C+27090+%C5%9Eehitkamil%2FGaziantep',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Tatl%C4%B1hane+De%C4%9Firmi%C3%A7em+Mehmet+Emin+K%C4%B1l%C4%B1%C3%A7kale+Cd.+%C5%9Eehitkamil+Gaziantep',
  googleRating: '4.3/5',
  googleReviewCount: '1.100+ yorum',
} as const;

export type DessertCategory = 'all' | 'imza' | 'cheesecake' | 'geleneksel';

export interface DessertItem {
  id: string;
  orderNumber: string;
  name: string;
  category: Exclude<DessertCategory, 'all'>;
  categoryLabel: string;
  shortDescription: string;
  detailedDescription: string;
  flavorNotes: string[];
  pairing: string;
  image?: string;
  imageAlt?: string;
  imageObjectPosition?: string;
  isFeatured?: boolean;
  isSignature?: boolean;
}

export const DESSERT_CATEGORIES: { id: DessertCategory; label: string }[] = [
  { id: 'all', label: 'Tüm Lezzetler' },
  { id: 'imza', label: 'İmza & Çikolatalı' },
  { id: 'cheesecake', label: 'San Sebastian' },
  { id: 'geleneksel', label: 'Geleneksel & Sütlü' },
];

export const DESSERT_ITEMS: DessertItem[] = [
  {
    id: 'pakize',
    orderNumber: '01',
    name: 'Pakize',
    category: 'imza',
    categoryLabel: 'İmza Lezzet',
    shortDescription:
      'Tatlıhane’ye özgü, kadifemsi dokusu ve dengeli çikolata-fıstık uyumuyla markamızın en çok merak edilen imza tatlısı.',
    detailedDescription:
      'Tatlıhane mutfağının kendine has yorumu olarak hazırlanan Pakize, ilk kaşıkta yoğun krema kıvamını ve çıtır katmanların zarif dengesini hissettirir. Alışılmış tatlıların ötesinde özel bir deneyim arayan misafirlerimizin favorisidir.',
    flavorNotes: ['Yoğun kakao kreması', 'Çıtır katman dengesi', 'Antep fıstığı dokunuşu'],
    pairing: 'Sade Türk kahvesi veya sıcak espresso',
    image: BRAND_IMAGES.pakize,
    imageAlt: 'Pakize tatlısı için temsili çikolatalı ve fıstıklı butik tatlı sunumu',
    isFeatured: true,
    isSignature: true,
  },
  {
    id: 'dubai-cup',
    orderNumber: '02',
    name: 'Dubai Cup',
    category: 'imza',
    categoryLabel: 'İmza & Çikolatalı',
    shortDescription:
      'Çıtır kadayıf katmanı, yoğun Antep fıstığı kreması ve akışkan bitter çikolatanın modern kup yorumu.',
    detailedDescription:
      'Her kaşıkta çıtır kavrulmuş kadayıf ile ipeksi çikolata katmanlarının buluştuğu Dubai Cup, zengin fıstık aromasıyla çikolata tutkunlarının vazgeçilmez duraklarından biridir.',
    flavorNotes: ['Kavrulmuş çıtır kadayıf', 'Bitter çikolata ganaj', 'Yoğun fıstık kreması'],
    pairing: 'Americano veya sade filtre kahve',
    image: BRAND_IMAGES.dubaiCup,
    imageAlt: 'Dubai Cup için temsili katmanlı fıstıklı kadayıf ve çikolatalı kup sunumu',
    isFeatured: true,
  },
  {
    id: 'fistikli-san-sebastian',
    orderNumber: '03',
    name: 'Fıstıklı San Sebastian',
    category: 'cheesecake',
    categoryLabel: 'San Sebastian',
    shortDescription:
      'Karamelize dış yüzeyi, akışkan iç kıvamı ve üzerine dökülen bol Antep fıstığı sosuyla eşsiz bir buluşma.',
    detailedDescription:
      'Yüksek ısıda özenle pişirilen kremamsı San Sebastian dilimi, Gaziantep’in en sevilen aroması olan taze fıstık sosuyla tamamlanarak servis edilir.',
    flavorNotes: ['Karamelize kabuk', 'Akışkan cheesecake dokusu', 'Sıcak fıstık sosu'],
    pairing: 'Latte veya demli siyah çay',
    image: BRAND_IMAGES.sanSebastian,
    imageAlt: 'Fıstıklı San Sebastian için temsili dilim ve fıstık soslu sunum',
    isFeatured: true,
  },
  {
    id: 'asuman',
    orderNumber: '04',
    name: 'Asuman',
    category: 'imza',
    categoryLabel: 'İmza & Çikolatalı',
    shortDescription:
      'Bol çikolata, yumuşak kek ve taze dokunuşların dengeli bir araya geldiği, kaşığa gelen yoğun lezzet.',
    detailedDescription:
      'Çikolata krizlerine en zarif yanıtı veren Asuman, yoğun kıvamlı sosu ve katmanlı yapısıyla Tatlıhane misafirlerinin sıkça tercih ettiği klasikleşmiş bir seçenektir.',
    flavorNotes: ['İpeksi sütlü-bitter çikolata', 'Yumuşak katman', 'Taze dokunuşlar'],
    pairing: 'Double espresso veya soğuk latte',
  },
  {
    id: 'klasik-san-sebastian',
    orderNumber: '05',
    name: 'Klasik San Sebastian',
    category: 'cheesecake',
    categoryLabel: 'San Sebastian',
    shortDescription:
      'Sade zarafet sevenler için içi kadifemsi ve akışkan, üzeri özenle karamelize edilmiş orijinal Bask yorumu.',
    detailedDescription:
      'Dengeli tatlılığı ve yoğun peynir aromasıyla yalın bir şıklık sunan Klasik San Sebastian, kahve sohbetlerinize eşlik edecek zamansız bir lezzettir.',
    flavorNotes: ['Doğal vanilya esintisi', 'Kremamsı orta kısım', 'Hafif yanık karamel aroması'],
    pairing: 'Cortado veya taze demlenmiş filtre kahve',
  },
  {
    id: 'fistikli-trilece',
    orderNumber: '06',
    name: 'Fıstıklı Trileçe',
    category: 'geleneksel',
    categoryLabel: 'Geleneksel & Sütlü',
    shortDescription:
      'Sütlü ıslak pandispanya üzerinde hafif krema ve kavrulmuş Antep fıstığıyla ferahlatıcı bir tatlı.',
    detailedDescription:
      'Hafif ve serinletici bir mola arayanlar için hazırlanan Fıstıklı Trileçe, sütlü yumuşak dokusu ve dengeli karamel-fıstık katmanlarıyla öne çıkar.',
    flavorNotes: ['Sütlü hafif sünger kek', 'Yumuşak süt kreması', 'Antep fıstığı serpiştirmesi'],
    pairing: 'Türk kahvesi veya demli çay',
    image: BRAND_IMAGES.artisanTable,
    imageAlt: 'Fıstıklı trileçe ve geleneksel tatlılardan temsili masa sunumu',
    imageObjectPosition: '15% 32%',
  },
  {
    id: 'sufle',
    orderNumber: '07',
    name: 'Sufle',
    category: 'imza',
    categoryLabel: 'İmza & Çikolatalı',
    shortDescription:
      'Sıcak servis edilen, incecik pişmiş kabuğunun içinden yoğun akışkan bitter çikolata çıkan klasik favori.',
    detailedDescription:
      'Sipariş üzerine sıcaklığı korunarak hazırlanan suflemiz, özellikle akşam tatlı molalarında çikolatanın en saf ve davetkâr halini sunar.',
    flavorNotes: ['Sıcak akışkan iç dolgu', 'Yoğun bitter kakao', 'Hafif pudra şekeri'],
    pairing: 'Sade Türk kahvesi veya macchiato',
    image: BRAND_IMAGES.artisanTable,
    imageAlt: 'Sufle için temsili sıcak çikolatalı sufle sunumu',
    imageObjectPosition: '62% 28%',
  },
  {
    id: 'hatay-kabak-tatlisi',
    orderNumber: '08',
    name: 'Hatay Usulü Kabak Tatlısı',
    category: 'geleneksel',
    categoryLabel: 'Geleneksel & Sütlü',
    shortDescription:
      'Dışı hafif kıtır, içi lokum gibi pişmiş Hatay usulü kabak tatlısı; tahin ve cevizin zamansız uyumuyla.',
    detailedDescription:
      'Geleneksel tariflere saygıyla hazırlanan Hatay usulü kabak tatlısı, kireçte beklemiş karakteristik çıtır dış dokusu, bol cevizi ve tahin gezdirmesiyle fark yaratır.',
    flavorNotes: ['Karakteristik kıtır dış doku', 'Kavrulmuş tahin', 'Bol kırılmış ceviz'],
    pairing: 'İnce belli bardakta sıcak çay',
    image: BRAND_IMAGES.artisanTable,
    imageAlt: 'Hatay usulü kabak tatlısı için temsili tahinli ve cevizli sunum',
    imageObjectPosition: '28% 82%',
  },
  {
    id: 'visneli-ekmek-kadayifi',
    orderNumber: '09',
    name: 'Vişneli Ekmek Kadayıfı',
    category: 'geleneksel',
    categoryLabel: 'Geleneksel & Sütlü',
    shortDescription:
      'Tatlı şerbetin vişnenin hafif ekşiliğiyle dengelendiği, kaymak eşliğinde servis edilen şölen tadında klasik.',
    detailedDescription:
      'Geleneksel ekmek kadayıfına modern bir ferahlık katan vişne sosu, kadifemsi kaymak ile birleşerek hem göz alıcı hem de dengeli bir bitiş sunar.',
    flavorNotes: ['Hafif ekşi vişne sosu', 'Şerbetli kadayıf dokusu', 'Taze kaymak'],
    pairing: 'Sıcak çay veya sade kahve',
    image: BRAND_IMAGES.artisanTable,
    imageAlt: 'Vişneli ekmek kadayıfı için temsili kaymaklı ve vişneli sunum',
    imageObjectPosition: '78% 78%',
  },
  {
    id: 'diger-ozel-tatlilar',
    orderNumber: '10',
    name: 'Diğer Özel Tatlılar',
    category: 'imza',
    categoryLabel: 'Günlük Seçki',
    shortDescription:
      'Snickers yorumumuzdan dönemsel vitrin sürprizlerine kadar Tatlıhane tezgâhındaki diğer özel çeşitler.',
    detailedDescription:
      'Her ziyarette yeni bir lezzet keşfedebilmeniz için vitrinimizde taze olarak hazırlanan Snickers gibi sevilen tatlar ve dönemsel butik tatlılarımız sizi bekliyor.',
    flavorNotes: ['Günlük taze vitrin', 'Karamel & fıstık çeşitleri', 'Mevsimsel özel dokunuşlar'],
    pairing: 'Baristamızdan günün kahve önerisi',
  },
];

export interface GoogleReview {
  id: string;
  author: string;
  rating: number;
  text: string;
  source: 'Google Yorumu';
}

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'emre-gul',
    author: 'Emre Gül',
    rating: 5,
    text: 'Tatlıhane’de denediğim tatlılar gerçekten çok lezzetliydi. Tatların tazeliği ve kıvamı oldukça başarılı, özellikle tatlı severlerin mutlaka uğramasını tavsiye ederim.',
    source: 'Google Yorumu',
  },
  {
    id: 'amine-gns',
    author: 'Amine Gns',
    rating: 5,
    text: 'Buranın Dubai Cup ve fıstıklı San Sebastian tatlılarını denedim bence gayet başarılı. İçeri alan biraz sıkışık gibi onun dışında hizmet gayet iyiydi kesinlikle öneriyorum.',
    source: 'Google Yorumu',
  },
  {
    id: 'kadir-havar',
    author: 'Kadir Havar',
    rating: 5,
    text: 'Tatlı krizine birebir yer! Her ürün ayrı güzel ama Snickers ve Pakize tatlıları efsane.',
    source: 'Google Yorumu',
  },
  {
    id: 'beyza-coskun',
    author: 'Beyza Coskun',
    rating: 5,
    text: "Asuman ve Pakize'me övsem San Sebastianlarını mı övsem yoksa Hatay kabak tatlısını mı övsem bilemedim hepsi birbirinden güzel.",
    source: 'Google Yorumu',
  },
  {
    id: 'sina-selcuk',
    author: 'Sina Selçuk',
    rating: 5,
    text: 'Süper mekan müthiş lezzetler san sebastianı mutlaka deneyin, yediğim en iyi san sebastian olabilir.',
    source: 'Google Yorumu',
  },
  {
    id: 'nurcan-surmeneli',
    author: 'Nurcan Sürmeneli',
    rating: 5,
    text: 'Tatlıları çok güzel ve çalışanlarda ilgiliydi, çok beğendim tavsiye ederim.',
    source: 'Google Yorumu',
  },
];

export interface GalleryFrame {
  id: string;
  image: string;
  title: string;
  alt: string;
}

export const INSTAGRAM_GALLERY: GalleryFrame[] = [
  {
    id: 'frame-pakize',
    image: BRAND_IMAGES.pakize,
    title: 'İmza Lezzet: Pakize',
    alt: 'Tatlıhane imza tatlısı Pakize için temsili sunum görseli',
  },
  {
    id: 'frame-dubai',
    image: BRAND_IMAGES.dubaiCup,
    title: 'Dubai Cup',
    alt: 'Dubai Cup için temsili katmanlı tatlı sunumu',
  },
  {
    id: 'frame-san-sebastian',
    image: BRAND_IMAGES.sanSebastian,
    title: 'Fıstıklı San Sebastian',
    alt: 'Fıstıklı San Sebastian için temsili sunum görseli',
  },
  {
    id: 'frame-hero-chocolate',
    image: BRAND_IMAGES.hero,
    title: 'Çikolata Şöleni',
    alt: 'Sıcak çikolatalı ve Antep fıstıklı temsili tatlı görseli',
  },
  {
    id: 'frame-table',
    image: BRAND_IMAGES.artisanTable,
    title: 'Geleneksel & Butik Seçki',
    alt: 'Trileçe, sufle, kabak tatlısı ve ekmek kadayıfı temsili masa sunumu',
  },
  {
    id: 'frame-interior',
    image: BRAND_IMAGES.interior,
    title: 'Tatlı Molası Atmosferi',
    alt: 'Koyu yeşil ve krem tonlarında temsili butik tatlı kafe atmosferi',
  },
];

export interface CoffeeJourneyStep {
  id: string;
  number: string;
  shortLabel: string;
  title: string;
  description: string;
  detailNote: string;
  image: string;
  imageAlt: string;
}

export const COFFEE_JOURNEY_STEPS: CoffeeJourneyStep[] = [
  {
    id: 'cekirdek-secimi',
    number: '01',
    shortLabel: 'Çekirdek Seçimi',
    title: 'Kahve Çekirdeklerinin Seçimi',
    description:
      'Her fincanın karakteri daha kavrulmuş çekirdeğe dokunulduğu anda başlar. Aroması dengeli, tatlılarımızla uyum içinde eşleşecek nitelikli çekirdeklerle yolculuğumuzun ilk adımı atılır.',
    detailNote: 'Aroma · Denge · Taze karakter',
    image: BRAND_IMAGES.coffeeBeans,
    imageAlt: 'Koyu ceviz ağacı ve yeşil keten üzerinde kavrulmuş kahve çekirdekleri için temsili yakın plan fotoğraf',
  },
  {
    id: 'ogutme-sureci',
    number: '02',
    shortLabel: 'Öğütme Süreci',
    title: 'Öğütme Süreci',
    description:
      'Çekirdeklerin kokusu ve gövdesi öğütüldüğü an ortaya çıkar. Taze öğütülen kahve, demlemeye hazır homojen dokusuyla portafiltreye özenle doldurulur.',
    detailNote: 'Taze öğütüm · İdeal incelik · Yoğun koku',
    image: BRAND_IMAGES.coffeeGrinding,
    imageAlt: 'Değirmenden portafiltreye taze öğütülmüş kahve dökülüşü için temsili yakın plan fotoğraf',
  },
  {
    id: 'kahvenin-hazirlanmasi',
    number: '03',
    shortLabel: 'Espresso Akışı',
    title: 'Kahvenin Hazırlanması',
    description:
      'Sıcak suyun taze öğütülmüş kahveden dengeli şekilde geçişiyle yoğun espresso fincana süzülür. Altın kahverengi krema tabakası, iyi hazırlanmış bir shot’ın en davetkâr imzasıdır.',
    detailNote: 'Yoğun krema · Dengeli ekstraksiyon · Sıcak akış',
    image: BRAND_IMAGES.coffeeExtraction,
    imageAlt: 'Espresso makinesinde altın kremalı kahve akışı için temsili yakın plan fotoğraf',
  },
  {
    id: 'sutun-hazirlanmasi',
    number: '04',
    shortLabel: 'Süt Köpüğü',
    title: 'Sütün Hazırlanması',
    description:
      'Sütlü kahvelerin sırrı ipeksi dokudadır. Süt buharla nazikçe ısıtılıp havalandırılarak fincana kadifemsi bir yumuşaklık kazandıracak ince mikro köpüğe dönüşür.',
    detailNote: 'İpeksi mikro köpük · Nazik buhar · Kadifemsi kıvam',
    image: BRAND_IMAGES.coffeeMilk,
    imageAlt: 'Baristanın çelik süt sürahisinde buharla süt köpürtmesi için temsili yakın plan fotoğraf',
  },
  {
    id: 'sunum-ve-son-dokunus',
    number: '05',
    shortLabel: 'Sunum & Latte Art',
    title: 'Sunum ve Son Dokunuş',
    description:
      'Köpürtülmüş süt sıcak espresso ile sabırla buluşturulur, fincanın yüzeyinde zarif bir latte art deseni oluşur. Son dokunuşla hazırlanan fincanınız tatlı molanıza eşlik etmek üzere sunulur.',
    detailNote: 'Zarif latte art · Özenli servis · Sıcak fincan',
    image: BRAND_IMAGES.coffeeLatteArt,
    imageAlt: 'Koyu yeşil mermer üzerinde fincana latte art dökülüşü için temsili yakın plan fotoğraf',
  },
];

export interface OrganizationType {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const ORGANIZATION_TYPES: OrganizationType[] = [
  {
    id: 'dogum-gunu',
    title: 'Doğum Günü Kutlaması',
    description:
      'Sevdiklerinizle sıcak bir masa etrafında tatlı ve kahve eşliğinde samimi doğum günü buluşmaları için bize ulaşın.',
    image: BRAND_IMAGES.eventBirthday,
    imageAlt: 'Mum ışıklı çikolatalı fıstıklı pasta ile temsili doğum günü kutlama masası',
  },
  {
    id: 'arkadas-bulusmasi',
    title: 'Arkadaş Buluşması',
    description:
      'Tatlı krizlerine ortak olacağınız, sohbetin kahve ve çikolatayla uzadığı keyifli arkadaş buluşmaları için planlama yapın.',
    image: BRAND_IMAGES.eventFriends,
    imageAlt: 'Arkadaşların tatlı ve kahve paylaştığı temsili buluşma masası',
  },
  {
    id: 'aile-organizasyonu',
    title: 'Aile Organizasyonu',
    description:
      'Hafta sonu tatlı molaları ve kalabalık aile çay-kahve buluşmaları için uygun masa düzeni hakkında bilgi alın.',
    image: BRAND_IMAGES.eventFamily,
    imageAlt: 'Çay, Türk kahvesi ve tatlı çeşitleriyle hazırlanmış temsili aile masası',
  },
  {
    id: 'grup-etkinligi',
    title: 'Grup Etkinliği',
    description:
      'Kalabalık ekipler, öğrenci grupları veya topluluk buluşmaları için müsaitlik durumunu önceden sorabilirsiniz.',
    image: BRAND_IMAGES.eventGroup,
    imageAlt: 'Katlı tatlı sunumlarıyla hazırlanmış temsili uzun grup masası',
  },
  {
    id: 'is-toplantisi',
    title: 'İş Toplantısı',
    description:
      'Resmiyeti yumuşatan şık bir atmosferde kahve ve tatlı eşliğinde gerçekleştirilecek görüşmeler için talebinizi iletin.',
    image: BRAND_IMAGES.eventBusiness,
    imageAlt: 'Espresso, not defteri ve tatlı tabağı ile temsili toplantı masası köşesi',
  },
  {
    id: 'diger-ozel-gunler',
    title: 'Diğer Özel Günler',
    description:
      'Yıl dönümü, küçük kutlamalar veya aklınızdaki farklı bir tatlı organizasyonu için detayları paylaşın.',
    image: BRAND_IMAGES.eventSpecial,
    imageAlt: 'Çiçek ve mumlarla süslenmiş temsili özel gün tatlı sunumu',
  },
];
