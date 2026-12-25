import { Suspense } from "react";
import { eserler } from "@/lib/eserler";
import Link from "next/link";
import { notFound } from "next/navigation";
import ComicReader from "./ComicReader";

export function generateStaticParams() {
  return eserler.map((eser) => ({
    id: String(eser.id),
  }));
}

async function OkuIcerik({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const eser = eserler.find((item) => item.id === id);

  if (!eser) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#111013] text-[#eee8df]">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#111013]/95 px-6 py-5 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href={`/eserler/${eser.id}`}
            className="group flex items-center gap-3 text-sm text-[#b58a72] transition hover:text-[#eee8df]"
          >
            <span className="transition-transform group-hover:-translate-x-1">
              ←
            </span>
            Eser detayına dön
          </Link>

          <Link
            href="/"
            className="text-lg font-bold tracking-[0.22em]"
          >
            NKVERSE<span className="text-[#b58a72]">.</span>
          </Link>
        </div>
      </header>

      <section className="mx-auto w-full max-w-[1600px] px-5 pb-10 pt-10 md:px-10 md:pt-14">
        <div className="mb-10 flex flex-col items-center text-center">
          <p className="mb-5 text-[10px] tracking-[0.4em] text-[#b58a72]">
            NKVERSE / DİJİTAL OKUYUCU
          </p>

          <h1 className="font-serif text-3xl tracking-wide text-[#eee8df] md:text-5xl">
            {eser.baslik}
          </h1>

          <div className="mt-6 flex items-center gap-4">
            <span className="h-px w-10 bg-[#b58a72]/50" />
            <span className="text-[10px] tracking-[0.25em] text-[#77716d]">
              OKUMA SÜRÜMÜ
            </span>
            <span className="h-px w-10 bg-[#b58a72]/50" />
          </div>
        </div>

        {eser.sayfalar.length > 0 ? (
          <ComicReader
            sayfalar={eser.sayfalar}
            baslik={eser.baslik}
          />
        ) : (
          <div className="mx-auto max-w-4xl border border-white/10 px-8 py-20 text-center">
            <p className="font-serif text-2xl text-[#d2b6a5]">
              Sayfalar hazırlanıyor.
            </p>

            <p className="mt-4 text-sm text-[#77716d]">
              Bu eserin okuma sürümü henüz yayınlanmadı.
            </p>
          </div>
        )}
      </section>

      <footer className="border-t border-white/10 px-6 py-6">
        <p className="text-center text-[10px] tracking-[0.25em] text-[#625d59]">
          NKVERSE © 2026 · HİKÂYELERİN DİJİTAL EVRENİ
        </p>
      </footer>
    </main>
  );
}

export default function Oku({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#111013]" />}>
      <OkuIcerik params={params} />
    </Suspense>
  );
}
