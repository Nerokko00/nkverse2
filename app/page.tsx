"use client";

import { useEffect, useState } from "react";
import { eserler, Eser } from "@/lib/eserler";
import Link from "next/link";

const gorseller = Array.from(
  { length: 47 },
  (_, index) => `/kolaj/${index + 1}.jpeg`
);

const SUTUN_SAYISI = 6;
const SUTUN_BASI_GORSEL = 4;
const GORSEL_SAYISI = SUTUN_SAYISI * SUTUN_BASI_GORSEL;

function karistir(dizi: string[]) {
  const yeniDizi = [...dizi];

  for (let i = yeniDizi.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [yeniDizi[i], yeniDizi[j]] = [yeniDizi[j], yeniDizi[i]];
  }

  return yeniDizi;
}

function yeniKolaj() {
  return karistir(gorseller).slice(0, GORSEL_SAYISI);
}

export default function Home() {
  const [kolaj, setKolaj] = useState<string[]>([]);
  const [aktifEser, setAktifEser] = useState(0);
  const [seciliFiltre, setSeciliFiltre] = useState<
    "tumu" | "tamamlandi" | "devam-ediyor"
  >("tumu");
  const [kaymaYuzdesi, setKaymaYuzdesi] = useState(0);

  useEffect(() => {
    setKolaj(yeniKolaj());
  }, []);

  // Doğrudan React state ile sürekli güncellenen akış döngüsü
  useEffect(() => {
    const aralik = setInterval(() => {
      setKaymaYuzdesi((onceki) => (onceki >= 50 ? 0 : onceki + 0.03));
    }, 16);

    return () => clearInterval(aralik);
  }, []);

  const eser = eserler[aktifEser];

  const filtrelenmisEserler = eserler.filter((item) => {
    if (seciliFiltre === "tumu") return true;
    return item.durum === seciliFiltre;
  });

  function sonrakiEser() {
    setAktifEser((onceki) => (onceki + 1) % eserler.length);
  }

  function oncekiEserGoster() {
    setAktifEser(
      (onceki) => (onceki - 1 + eserler.length) % eserler.length
    );
  }

  function yumusakKaydir(hedefId: string) {
    const hedef = document.getElementById(hedefId);
    if (!hedef) return;

    const baslangicY = window.scrollY;
    const hedefY = hedef.getBoundingClientRect().top + window.scrollY;
    const mesafe = hedefY - baslangicY;
    const sure = 1100;
    let baslangicZamani: number | null = null;

    function easeInOutCubic(t: number) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function adim(suAn: number) {
      if (baslangicZamani === null) baslangicZamani = suAn;
      const gecen = suAn - baslangicZamani;
      const oran = Math.min(gecen / sure, 1);
      window.scrollTo(0, baslangicY + mesafe * easeInOutCubic(oran));

      if (oran < 1) {
        requestAnimationFrame(adim);
      }
    }

    requestAnimationFrame(adim);
  }

  const sutunlar = Array.from(
    { length: SUTUN_SAYISI },
    (_, sIndex) =>
      kolaj.slice(
        sIndex * SUTUN_BASI_GORSEL,
        (sIndex + 1) * SUTUN_BASI_GORSEL
      )
  );

  const sutunAyarları = [
    { kayma: "-translate-y-12", donus: "-4deg", derinlik: "50px" },
    { kayma: "translate-y-8", donus: "3deg", derinlik: "15px" },
    { kayma: "-translate-y-10", donus: "-2deg", derinlik: "75px" },
    { kayma: "translate-y-12", donus: "4deg", derinlik: "20px" },
    { kayma: "-translate-y-8", donus: "-3deg", derinlik: "60px" },
    { kayma: "translate-y-6", donus: "2deg", derinlik: "25px" },
  ];

  function KolajKopyasi() {
    return (
      <div className="flex h-full w-1/2 shrink-0 items-start justify-around gap-2 px-1 sm:gap-3 sm:px-1.5">
        {sutunlar.map((sutunGorselleri, sIndex) => {
          const ayar = sutunAyarları[sIndex];

          return (
            <div
              key={sIndex}
              className={`flex flex-1 flex-col gap-2 sm:gap-3 ${ayar.kayma}`}
              style={{
                transform: `rotateZ(${ayar.donus}) translateZ(${ayar.derinlik})`,
                transformStyle: "preserve-3d",
              }}
            >
              {sutunGorselleri.map((gorsel, gIndex) => {
                const acilar = [-2, 2, -1, 1];
                const boyutlar = [
                  "aspect-[4/5]",
                  "aspect-[3/4]",
                  "aspect-[5/4]",
                  "aspect-[3/4]",
                ];

                return (
                  <div
                    key={`${gorsel}-${gIndex}`}
                    className={`relative w-full overflow-hidden rounded-[2px] bg-[#1a1619] ${boyutlar[gIndex]}`}
                    style={{
                      transform: `rotateZ(${acilar[(sIndex + gIndex) % 4]}deg)`,
                      boxShadow:
                        "0 18px 40px rgba(0,0,0,0.75), 0 4px 12px rgba(0,0,0,0.5)",
                      border: "1px solid rgba(210,182,165,0.12)",
                    }}
                  >
                    <img
                      src={gorsel}
                      alt=""
                      draggable={false}
                      className="h-full w-full object-cover brightness-90 contrast-125 sepia-[.25]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-black/30" />
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0e0c0f] text-[#eee8df]">
      {/* TÜM SAYFA BOYUNCA DEVAM EDEN SABİT 3D AKIŞKAN ARKA PLAN */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        style={{ perspective: "1400px" }}
      >
        <div
          className="absolute"
          style={{
            width: "180%",
            height: "145%",
            left: "-40%",
            top: "-22%",
            transform:
              "rotateZ(-10deg) rotateY(-18deg) rotateX(7deg) scale(0.84)",
            transformStyle: "preserve-3d",
          }}
        >
          <div
            className="flex h-full w-[200%]"
            style={{
              transform: `translate3d(-${kaymaYuzdesi}%, 0, 0)`,
            }}
          >
            <KolajKopyasi />
            <KolajKopyasi />
          </div>
        </div>

        {/* KOYU KATMAN VE DERİNLİK GÖLGELERİ */}
        <div className="absolute inset-0 bg-[#120f12]/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e0c0f]/95 via-[#0e0c0f]/55 to-[#0e0c0f]/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c0f]/95 via-transparent to-[#0e0c0f]/80" />
        <div className="absolute inset-0 shadow-[inset_0_0_180px_65px_rgba(0,0,0,0.75)]" />
      </div>

      {/* BÖLÜM 1: ANA SAHNE (HERO) */}
      <section id="ana-sayfa" className="relative z-10 flex min-h-screen flex-col">
        {/* ÜST MENÜ */}
        <header className="relative z-10 flex h-[80px] items-center justify-between border-b border-white/10 bg-[#111013]/55 px-4 backdrop-blur-[3px] sm:px-6 md:h-[104px] md:px-12">
          <button
            type="button"
            onClick={() => yumusakKaydir("ana-sayfa")}
            className="group relative flex shrink-0 items-center py-2 text-left"
            aria-label="NKV Ana Sayfa"
          >
            <div className="relative flex h-12 w-12 items-center justify-center sm:h-14 sm:w-14 md:h-[72px] md:w-[72px]">
              <span className="absolute inset-0 rounded-full border border-[#d2b6a5]/25 transition-all duration-700 ease-out group-hover:scale-110 group-hover:border-[#c99b80]/70" />
              <span className="absolute -inset-1 rounded-full border border-dashed border-[#c99b80]/0 transition-all duration-1000 ease-out group-hover:rotate-45 group-hover:border-[#c99b80]/45" />
              <span
                className="absolute inset-[1px] rounded-full transition-all duration-500 group-hover:scale-105"
                style={{
                  boxShadow:
                    "-4px 0px 14px rgba(201, 155, 128, 0.55), inset 4px 0px 8px rgba(238, 232, 223, 0.45)",
                  borderLeft: "2px solid #e6c1a8",
                }}
              />
              <span className="absolute inset-[3px] rounded-full bg-[#0e0c0f] transition-transform duration-500 ease-out group-hover:translate-x-[3px]" />
            </div>

            <span className="relative z-10 -ml-7 font-serif text-base font-medium tracking-[0.32em] text-[#eee8df] transition-all duration-500 group-hover:tracking-[0.42em] group-hover:text-white sm:-ml-8 sm:text-lg md:-ml-10 md:text-2xl md:tracking-[0.38em]">
              NKV
            </span>
          </button>

          <nav className="flex items-center gap-3.5 text-[9px] tracking-[0.16em] text-[#c1b8b0] sm:gap-6 sm:text-[10px] sm:tracking-[0.22em] md:absolute md:left-1/2 md:-translate-x-1/2 md:gap-10 md:text-xs">
            <button
              type="button"
              onClick={() => yumusakKaydir("ana-sayfa")}
              className="border-b-2 border-[#b58a72] py-5 text-[#d2b6a5] md:py-6"
            >
              ANA SAYFA
            </button>

            <button
              type="button"
              onClick={() => yumusakKaydir("kutuphane")}
              className="py-5 transition hover:text-white md:py-6"
            >
              KÜTÜPHANE
            </button>

            <Link
              href="/hakkinda"
              className="py-5 transition hover:text-white md:py-6"
            >
              HAKKINDA
            </Link>
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <span className="h-px w-8 bg-[#b58a72]/40" />
            <span className="text-[10px] tracking-[0.25em] text-[#b58a72]">
              DİJİTAL YAYIN ARŞİVİ
            </span>
            <span className="h-1 w-1 rounded-full bg-[#b58a72]" />
          </div>
        </header>

        {/* ANA SAHNE İÇERİĞİ */}
        <div className="relative z-10 flex flex-1 flex-col justify-between px-5 pb-8 pt-8 sm:px-8 md:justify-center md:px-16 md:py-16">
          <div className="relative z-10 w-full">
            <div className="mb-5 flex items-center gap-3 sm:mb-10 sm:gap-4">
              <p className="text-[9px] tracking-[0.3em] text-[#d2b6a5] sm:text-[10px] sm:tracking-[0.4em]">
                BAĞIMSIZ DİJİTAL YAYINCILIK
              </p>
              <span className="h-px w-8 bg-[#b58a72]/50 sm:w-12" />
            </div>

            <div className="border-l border-[#b58a72] pl-4 sm:pl-8 md:pl-14">
              <h1 className="font-serif text-[2.4rem] font-bold leading-none tracking-[0.08em] text-[#eee8df] sm:text-6xl sm:tracking-[0.12em] md:text-8xl">
                NKVERSE<span className="text-[#c99b80]">.</span>
              </h1>

              <p className="mt-4 max-w-lg text-[10px] leading-relaxed tracking-[0.2em] text-[#c1b8b0] sm:mt-6 sm:text-xs sm:leading-loose sm:tracking-[0.28em] md:text-sm">
                ÇİZGİ ROMANLAR, HİKÂYELER
                <br />
                VE DAHA FAZLASI.
              </p>
            </div>

            <div className="mt-7 pl-4 sm:mt-12 sm:pl-8 md:pl-14">
              <button
                type="button"
                onClick={() => yumusakKaydir("kutuphane")}
                className="inline-flex items-center gap-3 bg-[#c99b80] px-4 py-2.5 text-[9px] font-semibold tracking-[0.18em] text-[#171316] transition hover:bg-[#dfb59c] sm:gap-5 sm:px-6 sm:py-3.5 sm:text-[10px] sm:tracking-[0.22em]"
              >
                <span>KÜTÜPHANEYİ KEŞFET</span>
                <span className="text-sm leading-none sm:text-base">→</span>
              </button>
            </div>
          </div>

          {/* ÖNE ÇIKAN ESER */}
          {eser && (
            <div className="relative z-10 mt-8 w-full border border-white/10 bg-[#110e13]/75 p-3.5 backdrop-blur-md sm:max-w-[430px] sm:p-4 md:absolute md:bottom-12 md:right-12 md:mt-0 md:w-[430px] md:border-none md:bg-transparent md:p-0 md:backdrop-blur-none">
              <div className="mb-2.5 flex items-center gap-3 md:mb-5">
                <p className="text-[9px] tracking-[0.28em] text-[#d2b6a5] md:text-[10px] md:tracking-[0.3em]">
                  ÖNE ÇIKAN ESER
                </p>
                <span className="h-px w-10 bg-[#b58a72] md:w-14" />
              </div>

              <div className="flex items-center gap-3.5 md:gap-6">
                <Link
                  href={`/eserler/${eser.id}`}
                  className="group relative h-20 w-[64px] shrink-0 overflow-hidden border border-white/20 shadow-xl shadow-black/40 md:h-32 md:w-[100px]"
                >
                  {eser.kapak ? (
                    <img
                      src={eser.kapak}
                      alt={eser.baslik}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-[#292329] font-serif text-base tracking-widest text-[#b58a72] md:text-xl">
                      NK
                    </div>
                  )}
                </Link>

                <div className="min-w-0 flex-1">
                  <Link href={`/eserler/${eser.id}`}>
                    <h2 className="truncate font-serif text-base font-semibold transition hover:text-[#d2b6a5] sm:text-lg md:text-2xl">
                      {eser.baslik}
                    </h2>
                  </Link>

                  <p className="mt-1.5 text-[8px] tracking-[0.16em] text-[#aaa29b] sm:text-[9px] md:mt-3 md:text-[10px] md:tracking-[0.2em]">
                    {(eser.tur || "ÇİZGİ ROMAN").toUpperCase()}
                    <span className="mx-2 md:mx-3">·</span>
                    {eser.durum === "tamamlandi"
                      ? "TAMAMLANDI"
                      : "DEVAM EDİYOR"}
                  </p>
                </div>

                <div className="flex shrink-0 gap-1.5 md:gap-2">
                  <button
                    onClick={oncekiEserGoster}
                    disabled={eserler.length < 2}
                    aria-label="Önceki eser"
                    className="h-8 w-8 border border-white/25 text-sm transition hover:border-[#b58a72] hover:text-[#d2b6a5] disabled:opacity-30 md:h-10 md:w-10 md:text-lg"
                  >
                    ←
                  </button>

                  <button
                    onClick={sonrakiEser}
                    disabled={eserler.length < 2}
                    aria-label="Sonraki eser"
                    className="h-8 w-8 border border-white/25 text-sm transition hover:border-[#b58a72] hover:text-[#d2b6a5] disabled:opacity-30 md:h-10 md:w-10 md:text-lg"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ALT GÖSTERGE & KAYDIRMA OKU */}
          <div className="mt-5 flex items-center justify-between md:mt-0">
            <div className="flex items-center gap-3 md:absolute md:bottom-12 md:left-16">
              {eserler.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => setAktifEser(index)}
                  aria-label={`${item.baslik} seç`}
                  className={`h-2 w-2 rounded-full transition-all ${
                    aktifEser === index
                      ? "w-5 bg-[#c99b80]"
                      : "bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => yumusakKaydir("kutuphane")}
              className="text-2xl font-light text-[#d2b6a5] transition hover:translate-y-1 sm:text-3xl md:absolute md:bottom-8 md:left-1/2 md:-translate-x-1/2"
              aria-label="Kütüphaneye kaydır"
            >
              ⌄
            </button>
          </div>
        </div>
      </section>

      {/* BÖLÜM 2: KÜTÜPHANE ARŞİVİ */}
      <section
        id="kutuphane"
        className="relative z-10 min-h-screen border-t border-white/10 bg-[#0e0c0f]/55 px-4 py-14 backdrop-blur-[1px] sm:px-8 md:px-16 md:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-6 md:flex-row md:items-end md:gap-8 md:pb-10">
            <div>
              <div className="mb-2.5 flex items-center gap-3 sm:mb-4 sm:gap-4">
                <p className="text-[8px] tracking-[0.28em] text-[#b58a72] sm:text-[10px] sm:tracking-[0.4em]">
                  NKVERSE / ARŞİV KOLEKSİYONU
                </p>
                <span className="h-px w-8 bg-[#b58a72]/50 sm:w-10" />
              </div>

              <h2 className="font-serif text-2xl font-bold tracking-[0.06em] text-[#eee8df] sm:text-4xl sm:tracking-[0.08em] md:text-6xl">
                KÜTÜPHANE<span className="text-[#c99b80]">.</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5 sm:gap-3">
              {[
                { id: "tumu", etiket: `TÜMÜ (${eserler.length})` },
                {
                  id: "tamamlandi",
                  etiket: `TAMAMLANAN (${
                    eserler.filter((e) => e.durum === "tamamlandi").length
                  })`,
                },
                {
                  id: "devam-ediyor",
                  etiket: `DEVAM EDEN (${
                    eserler.filter((e) => e.durum === "devam-ediyor").length
                  })`,
                },
              ].map((filtre) => (
                <button
                  key={filtre.id}
                  onClick={() =>
                    setSeciliFiltre(
                      filtre.id as "tumu" | "tamamlandi" | "devam-ediyor"
                    )
                  }
                  className={`border px-2.5 py-2 text-[8px] tracking-[0.14em] backdrop-blur-sm transition sm:px-5 sm:py-3 sm:text-[10px] sm:tracking-[0.2em] ${
                    seciliFiltre === filtre.id
                      ? "border-[#c99b80] bg-[#c99b80] font-bold text-[#171316]"
                      : "border-white/15 bg-[#0e0c0f]/60 text-[#c1b8b0] hover:border-[#b58a72] hover:text-white"
                  }`}
                >
                  {filtre.etiket}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3.5 sm:mt-14 sm:gap-8 lg:grid-cols-3 lg:gap-10">
            {filtrelenmisEserler.map((item: Eser, index: number) => {
              const yayindaMi = item.sayfalar.length > 0;

              return (
                <Link
                  key={item.id}
                  href={`/eserler/${item.id}`}
                  className="group flex flex-col border border-white/15 bg-[#141115]/85 backdrop-blur-md transition-all duration-500 hover:border-[#b58a72]/70 hover:bg-[#18141a]/95"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden border-b border-white/10 bg-[#1a161c]/80">
                    {item.kapak ? (
                      <img
                        src={item.kapak}
                        alt={item.baslik}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#1c171e]/90 to-[#110e12]/90 p-3 text-center sm:p-8">
                        <span className="mb-2 text-[7px] tracking-[0.25em] text-[#b58a72]/70 sm:mb-4 sm:text-[10px] sm:tracking-[0.35em]">
                          ARŞİV NO · 0{index + 1}
                        </span>
                        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#b58a72]/30 font-serif text-xs tracking-[0.2em] text-[#d2b6a5] transition duration-500 group-hover:scale-110 group-hover:border-[#c99b80] sm:h-20 sm:w-20 sm:text-xl sm:tracking-[0.25em]">
                          NKV
                        </div>
                        <span className="mt-2.5 text-[7px] tracking-[0.18em] text-[#77716d] sm:mt-5 sm:text-[10px] sm:tracking-[0.25em]">
                          KAPAK HAZIRLANIYOR
                        </span>
                      </div>
                    )}

                    <div className="absolute left-2 top-2 border border-white/15 bg-[#0e0c0f]/85 px-2 py-1 backdrop-blur-sm sm:left-4 sm:top-4 sm:px-3 sm:py-1.5">
                      <span
                        className={`text-[7px] font-semibold tracking-[0.14em] sm:text-[9px] sm:tracking-[0.2em] ${
                          item.durum === "tamamlandi"
                            ? "text-[#c99b80]"
                            : "text-[#aaa29b]"
                        }`}
                      >
                        {item.durum === "tamamlandi"
                          ? "TAMAMLANDI"
                          : "DEVAM EDİYOR"}
                      </span>
                    </div>

                    {yayindaMi && (
                      <div className="absolute bottom-2 right-2 border border-white/15 bg-[#0e0c0f]/85 px-2 py-1 backdrop-blur-sm sm:bottom-4 sm:right-4 sm:px-3 sm:py-1.5">
                        <span className="text-[7px] tracking-[0.14em] text-[#eee8df] sm:text-[9px] sm:tracking-[0.2em]">
                          {item.sayfalar.length} SAYFA
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-7">
                    <div>
                      <p className="text-[8px] tracking-[0.18em] text-[#b58a72] sm:text-[10px] sm:tracking-[0.25em]">
                        {(item.tur || "ÇİZGİ ROMAN").toUpperCase()}
                      </p>

                      <h3 className="mt-1.5 font-serif text-sm font-bold tracking-wide text-[#eee8df] transition group-hover:text-[#d2b6a5] sm:mt-3 sm:text-2xl">
                        {item.baslik}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-[10px] leading-relaxed text-[#9e9690] sm:mt-4 sm:line-clamp-3 sm:text-xs">
                        {item.aciklama
                          ? item.aciklama
                          : "Bu eserin hikâye özeti ve ilk bölümleri hazırlanıyor."}
                      </p>
                    </div>

                    <div className="mt-3.5 flex items-center justify-between border-t border-white/10 pt-2.5 sm:mt-8 sm:pt-5">
                      <span className="text-[8px] font-semibold tracking-[0.16em] text-[#d2b6a5] sm:text-[10px] sm:tracking-[0.22em]">
                        {yayindaMi ? "ESERİ İNCELE" : "DETAYLARI GÖR"}
                      </span>

                      <span className="text-xs text-[#c99b80] transition-transform duration-300 group-hover:translate-x-1.5 sm:text-base sm:group-hover:translate-x-2">
                        →
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ALT BİLGİ (FOOTER) */}
      <footer className="relative z-10 border-t border-white/10 bg-[#0b090c]/90 px-4 py-7 backdrop-blur-md sm:px-8 md:px-16 md:py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:gap-4 sm:text-left">
          <span className="font-serif text-xs font-bold tracking-[0.25em] text-[#eee8df] sm:text-sm">
            NKVERSE<span className="text-[#c99b80]">.</span>
          </span>

          <p className="text-[8px] tracking-[0.2em] text-[#625d59] sm:text-[10px] sm:tracking-[0.25em]">
            NKVERSE © 2026 · HİKÂYELERİN DİJİTAL EVRENİ
          </p>
        </div>
      </footer>
    </div>
  );
}



