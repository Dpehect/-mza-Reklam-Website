// Portföy verisi.
// NOT: Markalar ve işler yer tutucudur. Videolar Mixkit'in ücretsiz lisanslı
// gerçek çekim kliplerinden hotlink edilir. Kendi filmlerinizi /public/media
// altına koyup `video` ve `poster` alanlarını değiştirmeniz yeterli.

export type Category = "reklam-filmi" | "kampanya" | "sosyal-medya" | "baski";

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: "reklam-filmi", label: "Reklam Filmi" },
  { id: "kampanya", label: "Kampanya" },
  { id: "sosyal-medya", label: "Sosyal Medya" },
  { id: "baski", label: "Baskı" },
];

export const categoryLabel = (c: Category) =>
  CATEGORIES.find((x) => x.id === c)?.label ?? c;

export interface Work {
  slug: string;
  title: string;
  brand: string;
  category: Category;
  year: number;
  duration: string;
  description: string;
  video: string;
  poster: string;
  /** Hero'da dönecek, yazısız/kısa versiyon (opsiyonel) */
  heroVideo?: string;
  heroPoster?: string;
  /** Hero'da başlık okunsun diye video parlaklığı (0–1). Açık tonlu videolar için. */
  heroDim?: number;
}

const mixkit = (id: number) => ({
  video: `https://assets.mixkit.co/videos/${id}/${id}-720.mp4`,
  poster: `https://assets.mixkit.co/videos/${id}/${id}-thumb-720-0.jpg`,
});

export const WORKS: Work[] = [
  {
    slug: "her-sayfada-bir-imza",
    title: "Her Sayfada Bir İmza",
    brand: "İMZA REKLAM",
    category: "reklam-filmi",
    year: 2026,
    duration: "0:17",
    description:
      "Broşür ve katalog işlerimizin tanıtım filmi. Bakır folyo baskılı kapak, sayfa sayfa açılan bir koleksiyon kataloğu ve yelpaze gibi açılan baskılar.",
    video: "/media/imza-katalog.mp4",
    poster: "/media/imza-katalog.jpg",
    heroVideo: "/media/imza-katalog-hero.mp4",
    heroPoster: "/media/imza-katalog-hero.jpg",
  },
  {
    slug: "urun-katalogu",
    title: "Ürün Kataloğu",
    brand: "İMZA REKLAM",
    category: "reklam-filmi",
    year: 2026,
    duration: "0:15",
    description:
      "Mobilya ve dekorasyon koleksiyonu için hazırladığımız ürün kataloğunun tanıtım filmi. Sayfa düzeni, ürün fotoğrafları ve baskı detayları.",
    video: "/media/urun-katalogu.mp4",
    poster: "/media/urun-katalogu.jpg",
    heroVideo: "/media/urun-katalogu-hero.mp4",
    heroDim: 0.5,
  },
  {
    slug: "brosur",
    title: "Broşür",
    brand: "İMZA REKLAM",
    category: "baski",
    year: 2026,
    duration: "0:15",
    description: "Sayfaları tek tek çevrilen, ürün fotoğraflarıyla öne çıkan sezon broşürleri.",
    video: "/media/hizmet-01.mp4",
    poster: "/media/hizmet-01.jpg",
    heroVideo: "/media/hizmet-01-hero.mp4",
    heroDim: 0.68,
  },
  {
    slug: "katalog",
    title: "Katalog",
    brand: "İMZA REKLAM",
    category: "baski",
    year: 2026,
    duration: "0:15",
    description: "Kalın kapaklı, ağır sayfalı ürün katalogları. Ölçüler, malzemeler ve fiyatlar tek bakışta.",
    video: "/media/hizmet-02.mp4",
    poster: "/media/hizmet-02.jpg",
    heroVideo: "/media/hizmet-02-hero.mp4",
    heroDim: 0.68,
  },
  {
    slug: "kartvizit",
    title: "Kartvizit",
    brand: "İMZA REKLAM",
    category: "baski",
    year: 2026,
    duration: "0:15",
    description: "Mat ve parlak yüzeyli, tek ve çift taraflı kurumsal kartvizitler.",
    video: "/media/hizmet-03.mp4",
    poster: "/media/hizmet-03.jpg",
    heroVideo: "/media/hizmet-03-hero.mp4",
    heroDim: 0.68,
  },
  {
    slug: "afis-poster",
    title: "Afiş & Poster",
    brand: "İMZA REKLAM",
    category: "baski",
    year: 2026,
    duration: "0:15",
    description: "Etkinlik ve kampanyalar için büyük boy, yüksek çözünürlüklü afiş baskıları.",
    video: "/media/hizmet-04.mp4",
    poster: "/media/hizmet-04.jpg",
    heroVideo: "/media/hizmet-04-hero.mp4",
    heroDim: 0.68,
  },
  {
    slug: "el-ilani",
    title: "El İlanı",
    brand: "İMZA REKLAM",
    category: "baski",
    year: 2026,
    duration: "0:15",
    description: "Açılış, indirim ve etkinlik duyuruları için dikkat çeken el ilanları.",
    video: "/media/hizmet-05.mp4",
    poster: "/media/hizmet-05.jpg",
    heroVideo: "/media/hizmet-05-hero.mp4",
    heroDim: 0.68,
  },
  {
    slug: "ambalaj-kutu",
    title: "Ambalaj & Kutu",
    brand: "İMZA REKLAM",
    category: "baski",
    year: 2026,
    duration: "0:15",
    description: "Kraft ve beyaz karton, markaya özel baskılı ürün kutuları ve ambalajlar.",
    video: "/media/hizmet-06.mp4",
    poster: "/media/hizmet-06.jpg",
    heroVideo: "/media/hizmet-06-hero.mp4",
    heroDim: 0.68,
  },
  {
    slug: "etiket",
    title: "Etiket",
    brand: "İMZA REKLAM",
    category: "baski",
    year: 2026,
    duration: "0:15",
    description: "Rulo ve kesim etiketler; ürün adı, içerik ve barkod baskısı.",
    video: "/media/hizmet-07.mp4",
    poster: "/media/hizmet-07.jpg",
    heroVideo: "/media/hizmet-07-hero.mp4",
    heroDim: 0.68,
  },
  {
    slug: "restoran-menusu",
    title: "Restoran Menüsü",
    brand: "İMZA REKLAM",
    category: "baski",
    year: 2026,
    duration: "0:15",
    description: "Deri kaplı ve kâğıt menüler; okunaklı, şık ve dayanıklı.",
    video: "/media/hizmet-08.mp4",
    poster: "/media/hizmet-08.jpg",
    heroVideo: "/media/hizmet-08-hero.mp4",
    heroDim: 0.68,
  },
  {
    slug: "kurumsal-kimlik",
    title: "Kurumsal Kimlik",
    brand: "İMZA REKLAM",
    category: "baski",
    year: 2026,
    duration: "0:15",
    description: "Kartvizit, antetli kâğıt, zarf ve dosya: uyumlu tek bir kimlik seti.",
    video: "/media/hizmet-09.mp4",
    poster: "/media/hizmet-09.jpg",
    heroVideo: "/media/hizmet-09-hero.mp4",
    heroDim: 0.68,
  },
  {
    slug: "davetiye",
    title: "Davetiye",
    brand: "İMZA REKLAM",
    category: "baski",
    year: 2026,
    duration: "0:15",
    description: "Düğün, nişan ve özel günler için zarif davetiye ve zarf baskısı.",
    video: "/media/hizmet-10.mp4",
    poster: "/media/hizmet-10.jpg",
    heroVideo: "/media/hizmet-10-hero.mp4",
    heroDim: 0.68,
  },
  {
    slug: "sticker",
    title: "Sticker & Çıkartma",
    brand: "İMZA REKLAM",
    category: "baski",
    year: 2026,
    duration: "0:15",
    description: "Kesim stickerlar ve sticker sayfaları; parlak, canlı ve dayanıklı.",
    video: "/media/hizmet-11.mp4",
    poster: "/media/hizmet-11.jpg",
    heroVideo: "/media/hizmet-11-hero.mp4",
    heroDim: 0.68,
  },
  {
    slug: "roll-up",
    title: "Roll-up Banner",
    brand: "İMZA REKLAM",
    category: "baski",
    year: 2026,
    duration: "0:15",
    description: "Fuar ve mağazalar için taşınabilir, saniyeler içinde kurulan roll-up'lar.",
    video: "/media/hizmet-12.mp4",
    poster: "/media/hizmet-12.jpg",
    heroVideo: "/media/hizmet-12-hero.mp4",
    heroDim: 0.68,
  },
  {
    slug: "magnet",
    title: "Magnet",
    brand: "İMZA REKLAM",
    category: "baski",
    year: 2026,
    duration: "0:15",
    description: "Paket servis, klinik ve işletmeler için buzdolabı magnetleri.",
    video: "/media/hizmet-13.mp4",
    poster: "/media/hizmet-13.jpg",
    heroVideo: "/media/hizmet-13-hero.mp4",
    heroDim: 0.68,
  },
  {
    slug: "fatura-evrak",
    title: "Fatura & Evrak",
    brand: "İMZA REKLAM",
    category: "baski",
    year: 2026,
    duration: "0:15",
    description: "Fatura, irsaliye ve antetli evrak baskısı; düzgün, net ve seri numaralı.",
    video: "/media/hizmet-14.mp4",
    poster: "/media/hizmet-14.jpg",
    heroVideo: "/media/hizmet-14-hero.mp4",
    heroDim: 0.68,
  },
  {
    slug: "promosyon",
    title: "Promosyon Ürünleri",
    brand: "İMZA REKLAM",
    category: "baski",
    year: 2026,
    duration: "0:15",
    description: "Kalem, defter, bez çanta, anahtarlık, USB ve kupaya logolu baskı.",
    video: "/media/hizmet-15.mp4",
    poster: "/media/hizmet-15.jpg",
    heroVideo: "/media/hizmet-15-hero.mp4",
    heroDim: 0.68,
  },
  {
    slug: "gun-dogmadan",
    title: "Gün Doğmadan",
    brand: "Arka Otomotiv",
    category: "reklam-filmi",
    year: 2025,
    duration: "0:45",
    description:
      "Yeni coupé modelin lansman filmi. Şafakla gün doğumu arasındaki kırk dakikalık ışıkta, tek çekim gününde çekildi.",
    ...mixkit(52427),
  },
  {
    slug: "kirmizi-oda",
    title: "Kırmızı Oda",
    brand: "Lera Moda",
    category: "kampanya",
    year: 2025,
    duration: "0:30",
    description:
      "Sonbahar koleksiyonu için stüdyo kampanyası. Tek renk, tek mekân, altı bölümlük kısa film serisi.",
    ...mixkit(50639),
  },
  {
    slug: "isik-kapanmadan",
    title: "Işık Kapanmadan",
    brand: "İstanbul Kısa Film Günleri",
    category: "kampanya",
    year: 2024,
    duration: "0:40",
    description:
      "Festivalin tanıtım kampanyası. Bir film setinin son çekim gecesini, ekibin gözünden anlatıyor.",
    ...mixkit(13241),
  },
  {
    slug: "ikinci-bakis",
    title: "İkinci Bakış",
    brand: "Ela Kozmetik",
    category: "sosyal-medya",
    year: 2025,
    duration: "0:15",
    description:
      "Dikey ve yatay formatta kurgulanmış on iki parçalık içerik serisi. Makyaj masasından yakın planlar.",
    ...mixkit(52055),
  },
  {
    slug: "yagmurdan-sonra",
    title: "Yağmurdan Sonra",
    brand: "Volta Mobilite",
    category: "reklam-filmi",
    year: 2023,
    duration: "0:30",
    description:
      "Islak asfalt, şehir ışıklarının yansıması ve sessiz bir elektrikli sürüş. Sesi yalnızca yağmur.",
    ...mixkit(4331),
  },
  {
    slug: "kontak",
    title: "Kontak",
    brand: "Rota Sigorta",
    category: "kampanya",
    year: 2023,
    duration: "0:20",
    description:
      "Gece yolculuklarına dair üç bölümlük dijital kampanya. Arabanın içinde, tek kadrajda geçen hikâyeler.",
    ...mixkit(44541),
  },
  {
    slug: "basamak",
    title: "Basamak",
    brand: "Nord Ayakkabı",
    category: "sosyal-medya",
    year: 2024,
    duration: "0:12",
    description:
      "Tek ürün, tek merdiven. Ritmini kurgudan alan kısa sosyal medya filmleri.",
    ...mixkit(35987),
  },
  {
    slug: "son-masa",
    title: "Son Masa",
    brand: "Galata Bar Kulübü",
    category: "sosyal-medya",
    year: 2024,
    duration: "0:20",
    description:
      "Bir akşamın ritmini mekânın kendi sesiyle anlatan içerik paketi. Işık, kalabalık ve kapanış saati.",
    ...mixkit(4043),
  },
  {
    slug: "klaket",
    title: "Klaket",
    brand: "Atölye Sinema Okulu",
    category: "reklam-filmi",
    year: 2024,
    duration: "0:35",
    description:
      "Kameranın arkasını anlatan okul tanıtım filmi. Gölgeler ve tek bir ışık kaynağıyla kuruldu.",
    ...mixkit(46353),
  },
];

export const workBySlug = (slug: string) => WORKS.find((w) => w.slug === slug);

/**
 * Hero'da art arda dönen filmler: videosu /media altında olan (yani kendi
 * yaptığımız) bütün işler, WORKS'teki sırayla. Yeni bir iş eklediğinizde
 * hero'ya kendiliğinden girer. Hiç yoksa yedek liste kullanılır.
 */
const isOwn = (w: Work) => w.video.startsWith("/media/");
const FALLBACK_REEL = ["isik-kapanmadan", "gun-dogmadan", "ikinci-bakis"];
export const HERO_REEL = WORKS.some(isOwn) ? WORKS.filter(isOwn).map((w) => w.slug) : FALLBACK_REEL;
/** Ana sayfadaki büyük vitrin */
export const SHOWCASE = ["urun-katalogu", "kirmizi-oda", "kontak", "yagmurdan-sonra"];

export const ABOUT_IMAGE = "https://assets.mixkit.co/videos/50641/50641-thumb-720-0.jpg";
