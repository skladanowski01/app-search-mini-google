import { readFileSync } from "fs";
import { policzPunkty } from "../utils/trafnosc";
import { posortujWyniki } from "../utils/sortowanie";
import type { WynikWyszukiwania } from "../utils/sortowanie";

interface Dotacja {
    tytul: string;
    link: string;
    kategoria: string;
    data: string;
}

function szukajDotacji(baza: Dotacja[], szukaneSlowo: string): WynikWyszukiwania[] {
    const znalezione: WynikWyszukiwania[] = [];

    for (const dotacja of baza) {
        const punkty = policzPunkty(dotacja.tytul, dotacja.kategoria, szukaneSlowo);

        if (punkty > 0) {
            znalezione.push({
                tytul: dotacja.tytul,
                link: dotacja.link,
                kategoria: dotacja.kategoria,
                data: dotacja.data,
                punkty: punkty
            })
        }
    }

    return posortujWyniki(znalezione);
}

const surowyTekst = readFileSync("src/data/dotacje.json", "utf-8");
const wszystkieDotacje: Dotacja [] = JSON.parse(surowyTekst);

const wyniki = szukajDotacji(wszystkieDotacje, "nabór");

console.log("Znaleziono pasujących ogłoszeń:", wyniki.length);

for (const wynik of wyniki) {
    console.log("-------------------------------------");
    console.log("Tytuł:", wynik.tytul);
    console.log("Kategoria:", wynik.kategoria);
    console.log("Link:", wynik.link);
}