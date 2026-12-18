import { SITE, telHref } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="ftr">
      <div className="wrap ftr__top">
        <p className="label">© {year} İMZA REKLAM · Adana</p>
        <a href={telHref(SITE.phone)} className="ftr__tel">
          {SITE.phone}
        </a>
        <nav className="ftr__links" aria-label="Alt menü">
          <a href="#isler">İşler</a>
          <a href="#hakkimizda">Hakkımızda</a>
          <a href="#hizmetler">Hizmetler</a>
          <a href="#iletisim">İletişim</a>
        </nav>
        <nav className="ftr__links" aria-label="Sosyal medya">
          {SITE.social.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          ))}
        </nav>
        <a href="#top" className="label ftr__up">
          Başa dön ↑
        </a>
      </div>
      <p className="ftr__mark" aria-hidden="true">
        <span className="ftr__i">
          I<i />
        </span>
        MZA
      </p>
    </footer>
  );
}
