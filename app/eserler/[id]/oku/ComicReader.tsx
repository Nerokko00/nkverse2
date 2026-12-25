"use client";

import { useRef, useState, useEffect, useCallback } from "react";

interface ComicReaderProps {
  sayfalar: string[];
  baslik: string;
}

export default function ComicReader({
  sayfalar = [],
  baslik,
}: ComicReaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const currentScrollRef = useRef(0);
  const targetScrollRef = useRef(0);
  const isAnimatingRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);
  const isTouchingRef = useRef(false);

  const [buyukSayfa, setBuyukSayfa] = useState<string | null>(null);
  const [imlecY, setImlecY] = useState(0);
  const [aktifSayfa, setAktifSayfa] = useState(0);

  const odakEfektiniGuncelle = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const kartlar = container.querySelectorAll<HTMLElement>("[data-comic-card]");
    const containerRect = container.getBoundingClientRect();
    const merkez = containerRect.left + containerRect.width / 2;
    const maxMesafe = containerRect.width * 0.45;

    let enYakinSayfa = 0;
    let enKucukMesafe = Infinity;

    kartlar.forEach((kart, index) => {
      const rect = kart.getBoundingClientRect();
      const kartMerkez = rect.left + rect.width / 2;
      const mesafe = Math.abs(merkez - kartMerkez);

      if (mesafe < enKucukMesafe) {
        enKucukMesafe = mesafe;
        enYakinSayfa = index;
      }

      const yakinlik = Math.max(0, 1 - mesafe / maxMesafe);
      const eased = yakinlik * yakinlik * (3 - 2 * yakinlik);

      // Mobilde ekran dar olduğu için ölçek aralığı telefona göre optimize edildi
      const mobilMi = window.innerWidth < 640;
      const minScale = mobilMi ? 0.85 : 0.72;
      const maxScale = mobilMi ? 1.06 : 1.18;

      const scale = minScale + (maxScale - minScale) * eased;
      const opacity = 0.45 + 0.55 * eased;

      kart.style.transform = `scale(${scale.toFixed(4)})`;
      kart.style.opacity = opacity.toFixed(3);
      kart.style.zIndex = eased > 0.5 ? "10" : "1";
    });

    setAktifSayfa((prev) => (prev !== enYakinSayfa ? enYakinSayfa : prev));
  }, []);

  const startLerpLoop = useCallback(() => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;

    const step = () => {
      const container = containerRef.current;
      if (!container) {
        isAnimatingRef.current = false;
        return;
      }

      const diff = targetScrollRef.current - currentScrollRef.current;

      if (Math.abs(diff) < 0.35) {
        currentScrollRef.current = targetScrollRef.current;
        container.scrollLeft = currentScrollRef.current;
        odakEfektiniGuncelle();
        isAnimatingRef.current = false;
        rafIdRef.current = null;
        return;
      }

      currentScrollRef.current += diff * 0.085;
      container.scrollLeft = currentScrollRef.current;
      odakEfektiniGuncelle();

      rafIdRef.current = requestAnimationFrame(step);
    };

    rafIdRef.current = requestAnimationFrame(step);
  }, [odakEfektiniGuncelle]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    currentScrollRef.current = container.scrollLeft;
    targetScrollRef.current = container.scrollLeft;
    odakEfektiniGuncelle();

    const onWheel = (event: WheelEvent) => {
      const maxScroll = container.scrollWidth - container.clientWidth;
      if (maxScroll <= 0) return;

      event.preventDefault();

      const rawDelta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.deltaY;

      const unitMultiplier =
        event.deltaMode === 1 ? 32 : event.deltaMode === 2 ? 400 : 1;

      const delta = rawDelta * unitMultiplier * 1.35;

      if (!isAnimatingRef.current) {
        currentScrollRef.current = container.scrollLeft;
        targetScrollRef.current = container.scrollLeft;
      }

      targetScrollRef.current = Math.max(
        0,
        Math.min(maxScroll, targetScrollRef.current + delta)
      );

      startLerpLoop();
    };

    const onScroll = () => {
      if (!isAnimatingRef.current) {
        currentScrollRef.current = container.scrollLeft;
        targetScrollRef.current = container.scrollLeft;
        odakEfektiniGuncelle();
      }
    };

    const onResize = () => {
      odakEfektiniGuncelle();
    };

    container.addEventListener("wheel", onWheel, { passive: false });
    container.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      container.removeEventListener("wheel", onWheel);
      container.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [startLerpLoop, odakEfektiniGuncelle]);

  const sayfayaGit = useCallback(
    (index: number) => {
      const container = containerRef.current;
      if (!container) return;

      const hedefSayfa = Math.max(0, Math.min(index, sayfalar.length - 1));
      const kartlar =
        container.querySelectorAll<HTMLElement>("[data-comic-card]");
      const hedef = kartlar[hedefSayfa];
      if (!hedef) return;

      const maxScroll = container.scrollWidth - container.clientWidth;
      const hedefMerkez = hedef.offsetLeft + hedef.offsetWidth / 2;
      const yeniKonum = hedefMerkez - container.clientWidth / 2;

      if (!isAnimatingRef.current) {
        currentScrollRef.current = container.scrollLeft;
      }

      targetScrollRef.current = Math.max(0, Math.min(maxScroll, yeniKonum));
      startLerpLoop();
    },
    [sayfalar.length, startLerpLoop]
  );

  function imleciTakipEt(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const oran = (event.clientY - rect.top) / rect.height;
    setImlecY((0.5 - oran) * 30);
  }

  useEffect(() => {
    function tusKontrol(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setBuyukSayfa(null);
        setImlecY(0);
        return;
      }

      if (buyukSayfa) return;

      if (event.key === "ArrowRight") {
        event.preventDefault();
        sayfayaGit(aktifSayfa + 1);
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        sayfayaGit(aktifSayfa - 1);
      }
    }

    window.addEventListener("keydown", tusKontrol);
    return () => window.removeEventListener("keydown", tusKontrol);
  }, [buyukSayfa, aktifSayfa, sayfayaGit]);

  return (
    <div className="w-full select-none">
      <div
        ref={containerRef}
        onTouchStart={() => {
          isTouchingRef.current = true;
          isAnimatingRef.current = false;
        }}
        onTouchEnd={() => {
          isTouchingRef.current = false;
        }}
        className="flex w-full flex-row items-center gap-6 overflow-x-auto overflow-y-hidden overscroll-contain px-[15vw] py-10 comic-scrollbar sm:gap-10 sm:px-[35vw] sm:py-16"
        style={{
          scrollBehavior: "auto",
          touchAction: "pan-x",
        }}
      >
        {sayfalar.map((sayfa, index) => (
          <div
            key={index}
            data-comic-card
            onClick={() => {
              if (index === aktifSayfa) {
                setBuyukSayfa(sayfa);
              } else {
                sayfayaGit(index);
              }
            }}
            className="shrink-0 cursor-pointer will-change-transform"
            style={{
              transformOrigin: "center center",
              transition: "box-shadow 0.3s ease",
            }}
          >
            <img
              src={sayfa}
              alt={`${baslik} - Sayfa ${index + 1}`}
              draggable={false}
              className={`h-[56vh] w-auto max-w-[78vw] object-contain shadow-[0_20px_50px_rgba(0,0,0,0.85)] sm:h-[66vh] sm:max-w-[80vw] ${
                index === aktifSayfa
                  ? "cursor-zoom-in ring-1 ring-[#b58a72]/40"
                  : "cursor-pointer"
              }`}
            />
          </div>
        ))}
      </div>

      {/* ALT SAYFA KONTROLLERİ (MOBİL UYUMLU) */}
      <div className="mt-2 flex items-center justify-center gap-4 px-4 sm:gap-8">
        <button
          onClick={() => sayfayaGit(aktifSayfa - 1)}
          disabled={aktifSayfa === 0}
          className="border border-[#b58a72]/50 px-4 py-2.5 text-xs text-[#d2b6a5] transition hover:bg-[#b58a72] hover:text-[#111013] disabled:opacity-30 sm:px-6 sm:py-3 sm:text-sm"
        >
          ← Önceki
        </button>

        <span className="min-w-20 text-center text-[11px] tracking-widest text-[#d2b6a5] sm:min-w-24 sm:text-xs">
          {aktifSayfa + 1} / {sayfalar.length}
        </span>

        <button
          onClick={() => sayfayaGit(aktifSayfa + 1)}
          disabled={aktifSayfa === sayfalar.length - 1}
          className="border border-[#b58a72]/50 px-4 py-2.5 text-xs text-[#d2b6a5] transition hover:bg-[#b58a72] hover:text-[#111013] disabled:opacity-30 sm:px-6 sm:py-3 sm:text-sm"
        >
          Sonraki →
        </button>
      </div>

      <p className="mt-4 px-4 text-center text-[9px] tracking-wider text-[#77716d] sm:text-[10px]">
        PARMAĞINLA KAYDIRARAK VEYA YANDAKİ SAYFALARA DOKUNARAK GEÇEBİLİRSİN · BÜYÜTMEK İÇİN ORTADAKİ SAYFAYA DOKUN
      </p>

      {/* TAM EKRAN YAKINLAŞTIRMA PENCERESİ (MOBİLDE KAYDIRILABİLİR) */}
      {buyukSayfa && (
        <div
          onClick={() => {
            setBuyukSayfa(null);
            setImlecY(0);
          }}
          onMouseMove={imleciTakipEt}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-auto bg-black/95 p-3 sm:overflow-hidden sm:p-4"
          style={{ cursor: "zoom-out" }}
        >
          <button
            onClick={() => {
              setBuyukSayfa(null);
              setImlecY(0);
            }}
            className="fixed right-4 top-4 z-20 flex h-10 w-10 items-center justify-center border border-white/20 bg-black/70 text-2xl text-white/90 transition hover:text-white sm:right-6 sm:top-5 sm:border-none sm:bg-transparent sm:text-4xl"
            aria-label="Kapat"
          >
            ×
          </button>

          <img
            src={buyukSayfa}
            alt="Büyütülmüş çizgi roman sayfası"
            onClick={(event) => event.stopPropagation()}
            className="h-auto max-h-[88vh] w-full object-contain transition-transform duration-150 sm:h-[140vh] sm:max-h-none sm:w-auto sm:max-w-[130vw]"
            style={{
              transform:
                typeof window !== "undefined" && window.innerWidth >= 640
                  ? `translateY(${imlecY}vh)`
                  : undefined,
            }}
          />
        </div>
      )}
    </div>
  );
}
