// Portföy verisi.
// NOT: Markalar ve işler yer tutucudur. Videolar Mixkit'in ücretsiz lisanslı
// gerçek çekim kliplerinden hotlink edilir. Kendi filmlerinizi /public/media
// altına koyup `video` ve `poster` alanlarını değiştirmeniz yeterli.

export type Category = "reklam-filmi" | "kampanya" | "sosyal-medya";

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: "reklam-filmi", label: "Reklam Filmi" },
  { id: "kampanya", label: "Kampanya" },
  { id: "sosyal-medya", label: "Sosyal Medya" },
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
