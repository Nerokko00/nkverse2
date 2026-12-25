
export type EserDurumu = "tamamlandi" | "devam-ediyor";

export interface Eser {
  id: string;
  baslik: string;
  aciklama: string;
  tur: string;
  durum: EserDurumu;
  kapak: string;
  sayfalar: string[];
}

export const eserler: Eser[] = [
  {
    id: "cizgi-roman-01",
    baslik: "Kitabın Laneti",
    aciklama: `Bazı kitaplar okunmak için değil, bulunmak için vardır.

Babil'de ortaya çıkan, kapağında tek bir göz taşıyan esrarengiz bir kitap… Yüzyıllar boyunca elden ele, uygarlıktan uygarlığa geçer. Onu okuyanlar geleceğe dair görüntüler görür; kralların, rahiplerin ve sıradan insanların kaderi bu kitabın etrafında şekillenir. Fakat hiç kimse onun sırrını bütünüyle çözemez.

Babil'den Antik Mısır'a, Asur'dan Pompeii'ye uzanan bu karanlık efsane, zamanla unutulduğu sanılan bir gerçekle yeniden yüzleşir: Bazı lanetler asla sona ermez.`,
    tur: "",
    durum: "tamamlandi",
    kapak: "/eserler/cizgi-roman-01/kapak/kapak.png",
    sayfalar: Array.from(
      { length: 44 },
      (_, index) => `/eserler/cizgi-roman-01/sayfalar/${index + 1}.jpeg`
    ),
  },
  {
    id: "cizgi-roman-02",
    baslik: "Çizgi Roman 02",
    aciklama: "",
    tur: "",
    durum: "devam-ediyor",
    kapak: "",
    sayfalar: [],
  },
  {
    id: "kabil",
    baslik: "Kabil",
    aciklama: "",
    tur: "",
    durum: "devam-ediyor",
    kapak: "",
    sayfalar: [],
  },
];

