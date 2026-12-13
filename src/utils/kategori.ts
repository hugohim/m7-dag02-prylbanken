// Bonus · Record<Kategori, string>: ett objekt med EN nyckel för varje kategori.
// UPPGIFT: Fyll i en kort beskrivning för varje kategori. TypeScript klagar om du glömmer en.
import type { Kategori } from "../types.ts";

export const kategoriBeskrivning: Record<Kategori, string> = {
  Verktyg: "Saker du kan bygga med",
  Sport: "Ha kul och tävla",
  Fest: "Musik, dans och häng",
  Trädgård: "Väx blommor och ta hand om växter",
  Teknik: "Lär dig teknik och hur saker fungerar",
};

// UPPGIFT: returnera beskrivningen för kategorin
export function beskrivKategori(kategori: Kategori): string {
  return kategoriBeskrivning[kategori];
}
