"use client";

import { useEffect, useState } from "react";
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

export default function Hakkinda() {
  const [kolaj, setKolaj] = useState<string[]>([]);

  useEffect(() => {
    setKolaj(yeniKolaj());
  }, []);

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
    <main className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#0e0c0f] text-[#eee8df]">
      <style>{`
        @keyframes nkverseLoop {
          0% {
            transform: translate3d(0%, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .nkverse-loop-track {
          animation: nkverseLoop 45s linear infinite;
          will-change: transform;
        }
      `}</style>

      {/* ANA SAYFA İLE AYNI 3D AKIŞKAN ARKA PLAN */}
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
          <div className="nkverse-loop-track flex h-full w-[200%]">
            <KolajKopyasi />
            <KolajKopyasi />
          </div>
        </div>

        {/* KOYU KATMAN VE METİN OKUNABİLİRLİK GÖLGELERİ */}
        <div className="absolute inset-0 bg-[#120f12]/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e0c0f]/95 via-[#0e0c0f]/75 to-[#0e0c0f]/85" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c0f]/95 via-transparent to-[#0e0c0f]/80" />
        <div className="absolute inset-0 shadow-[inset_0_0_180px_65px_rgba(0,0,0,0.75)]" />
      </div>

      {/* ÜST MENÜ (MOBİL + MASAÜSTÜ UYUMLU) */}
      <header className="relative z-10 flex h-[84px] shrink-0 items-center justify-between border-b border-white/10 bg-[#111013]/55 px-4 backdrop-blur-[3px] sm:px-6 md:h-[104px] md:px-12">
        <Link
          href="/"
          className="group relative flex shrink-0 items-center py-2"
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
        </Link>

        <nav className="flex items-center gap-3.5 text-[9px] tracking-[0.16em] text-[#c1b8b0] sm:gap-6 sm:text-[10px] sm:tracking-[0.22em] md:absolute md:left-1/2 md:-translate-x-1/2 md:gap-10 md:text-xs">
          <Link href="/" className="py-5 transition hover:text-white md:py-6">
            ANA SAYFA
          </Link>

          <Link
            href="/#kutuphane"
            className="py-5 transition hover:text-white md:py-6"
          >
            KÜTÜPHANE
          </Link>

          <span className="border-b-2 border-[#b58a72] py-5 text-[#d2b6a5] md:py-6">
            HAKKINDA
          </span>
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <span className="h-px w-8 bg-[#b58a72]/40" />
          <span className="text-[10px] tracking-[0.25em] text-[#b58a72]">
            DİJİTAL YAYIN ARŞİVİ
          </span>
          <span className="h-1 w-1 rounded-full bg-[#b58a72]" />
        </div>
      </header>

      {/* ANA İÇERİK */}
      <section className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 py-12 sm:px-8 md:px-16">
        <div className="max-w-4xl">
          <div className="mb-5 flex items-center gap-3 sm:mb-6 sm:gap-5">
            <span className="h-px w-8 bg-[#b58a72]/70 sm:w-12" />

            <p className="text-[9px] tracking-[0.3em] text-[#c99b80] sm:text-[10px] sm:tracking-[0.4em]">
              NKVERSE / HAKKINDA
            </p>
          </div>

          <h1 className="mb-6 font-serif text-4xl font-bold leading-none tracking-[0.06em] text-[#eee2d4] sm:text-5xl md:text-7xl">
            Hakkında<span className="text-[#c99b80]">.</span>
          </h1>

          <div className="mb-6 h-px w-full bg-white/15 sm:mb-8" />

          <div className="max-w-3xl space-y-4 border-l border-[#b58a72]/60 pl-5 text-[13px] font-light leading-[1.85] text-[#d4ccc4] sm:space-y-5 sm:pl-6 md:pl-10 md:text-[15px]">
            <p>
              <span className="font-semibold tracking-[0.12em] text-[#eee2d4]">
                NKVERSE
              </span>
              , kişisel bir yaratım evreninin dijital vitrinidir.
            </p>

            <p>
              Farklı türlerdeki çizgi roman projelerini, illüstrasyon
              serilerini ve görsel hikâye denemelerini tek bir çatı altında
              toplamak amacıyla kuruldu.
            </p>

            <p>
              Arşivde yer alan her eser, ilk fikirden son mürekkep
              dokunuşuna kadar bağımsız bir yaratım sürecinin ürünüdür.
              Yeni projeler, bölümler ve hikâyeler eklendikçe bu evren
              genişlemeye devam ediyor.
            </p>
          </div>

          <div className="mt-8 flex items-center gap-3 sm:mt-10 sm:gap-5">
            <span className="h-px w-8 bg-[#b58a72]/70 sm:w-12" />

            <p className="text-[9px] tracking-[0.28em] text-[#d2b6a5] sm:text-[10px] sm:tracking-[0.35em]">
              HİKÂYELERİN DİJİTAL EVRENİ
            </p>
          </div>
        </div>
      </section>

      {/* ALT BİLGİ (FOOTER) */}
      <footer className="relative z-10 flex h-[56px] shrink-0 items-center justify-center border-t border-white/10 bg-[#0b090c]/85 px-5 backdrop-blur-md sm:px-6">
        <p className="text-center text-[9px] tracking-[0.22em] text-[#625d59] sm:text-[10px] sm:tracking-[0.28em]">
          NKVERSE © 2026 · HİKÂYELERİN DİJİTAL EVRENİ
        </p>
      </footer>
    </main>
  );
}
