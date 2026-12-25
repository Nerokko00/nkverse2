import { Suspense } from "react";
import { eserler } from "@/lib/eserler";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";

export function generateStaticParams() {
  return eserler.map((eser) => ({
    id: String(eser.id),
  }));
}

async function EserDetayIcerik({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const eser = eserler.find((item) => item.id === id);

  if (!eser) notFound();

  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden bg-[#0e0c0f] text-[#eee8df]">
      <header className="flex h-[84px] shrink-0 items-center justify-between border-b border-white/10 bg-[#111013]/55 px-4 backdrop-blur-[3px] sm:px-6 md:h-[104px] md:px-12">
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

        <Link
          href="/#kutuphane"
          className="text-[9px] tracking-[0.22em] text-[#c99b80] transition hover:text-[#eee2d4] sm:text-[10px] sm:tracking-[0.3em]"
        >
          KÜTÜPHANE
        </Link>
      </header>

      <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 py-8 sm:px-8 md:px-10 md:py-6">
        <Link
          href="/#kutuphane"
          className="group mb-6 inline-flex w-fit shrink-0 items-center gap-3 text-[11px] tracking-[0.12em] text-[#8e8580] transition hover:text-[#d2b6a5] md:mb-5"
        >
          <span className="transition-transform group-hover:-translate-x-1">
            ←
          </span>
          Kütüphaneye dön
        </Link>

        <div className="grid flex-1 items-center gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12 lg:gap-16">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[280px] overflow-hidden border border-[#b58a72]/20 bg-[#1b181c] shadow-[0_25px_70px_rgba(0,0,0,0.55)] sm:max-w-[340px] md:max-h-[62svh] md:max-w-[380px]">
            {eser.kapak ? (
              <Image
                src={eser.kapak}
                alt={`${eser.baslik} kapak görseli`}
                fill
                priority
                className="object-cover transition duration-700 hover:scale-[1.02]"
                sizes="(max-width: 768px) 80vw, 35vw"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-[#292026] to-[#131014] p-6 text-center sm:p-8">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#b58a72]/35 font-serif text-lg tracking-[0.25em] text-[#d2b6a5] sm:mb-5 sm:h-20 sm:w-20 sm:text-xl">
                  NKV
                </div>
                <span className="font-serif text-2xl font-bold tracking-wide text-[#eee2d4] sm:text-3xl">
                  {eser.baslik}
                </span>
                <span className="mt-3 text-[9px] tracking-[0.22em] text-[#8e8580] sm:text-[10px] sm:tracking-[0.25em]">
                  KAPAK HAZIRLANIYOR
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-center">
            <h1 className="font-serif text-3xl font-bold leading-[1.1] tracking-[0.04em] text-[#eee2d4] sm:text-5xl md:text-6xl lg:text-7xl">
              {eser.baslik}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-3 sm:mt-5 sm:gap-4">
              <span className="border border-[#b58a72]/60 px-3.5 py-1.5 text-[9px] tracking-[0.22em] text-[#d6b39d] sm:px-4 sm:py-2 sm:tracking-[0.25em]">
                {eser.durum === "tamamlandi"
                  ? "TAMAMLANDI"
                  : "DEVAM EDİYOR"}
              </span>

              <span className="text-[10px] tracking-[0.2em] text-[#8e8580]">
                {(eser.tur || "ÇİZGİ ROMAN").toLocaleUpperCase("tr-TR")}
              </span>
            </div>

            <div className="my-5 h-px w-full bg-white/10" />

            <p className="max-w-xl whitespace-pre-line text-[13px] font-light leading-[1.75] text-[#c0b7af] sm:text-sm">
              {eser.aciklama || "Bu eserin tanıtım yazısı hazırlanıyor."}
            </p>

            <Link
              href={`/eserler/${eser.id}/oku`}
              className="group relative mt-7 flex h-[54px] w-full items-center justify-center border border-[#c99b80] bg-[#c99b80] text-[#171316] transition-colors duration-300 hover:border-[#e1b89d] hover:bg-[#e1b89d] sm:mt-6 sm:h-[58px] sm:w-[275px]"
            >
              <span className="text-[11px] font-bold leading-none tracking-[0.18em]">
                ESERİ OKU
              </span>

              <span className="absolute right-6 top-1/2 -translate-y-[56%] text-lg leading-none transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      <footer className="flex h-[52px] shrink-0 items-center justify-center border-t border-white/10 px-5 sm:px-6">
        <p className="text-center text-[9px] tracking-[0.22em] text-[#625d59] sm:tracking-[0.28em]">
          NKVERSE © 2026 · HİKÂYELERİN DİJİTAL EVRENİ
        </p>
      </footer>
    </main>
  );
}

export default function EserDetay({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0e0c0f]" />}>
      <EserDetayIcerik params={params} />
    </Suspense>
  );
}
