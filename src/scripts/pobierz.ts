import Parser from "rss-parser";
import { rozpoznajKategorie } from "../utils/kategorie";
import { writeFileSync } from "fs";
import { wyczyscTytul } from "../utils/czyszczenie";

interface Dotacja {
    tytul: string;
    link: string;
    kategoria: string;
    data: string;
}

function zapiszDoPliku(lista: Dotacja[]): void {
    const gotowyTekst = JSON.stringify(lista, null, 2);
    writeFileSync("src/data/dotacje.json", gotowyTekst, "utf-8");
    console.log("Sukces! Zapisano dotacji:", lista.length);
}

const czytnik = new Parser();

const ADRES_RSS =
  "https://news.google.com/rss/search?q=(dotacje+OR+dofinansowanie+OR+nabór)+(site:gov.pl+OR+site:parp.gov.pl+OR+site:pfron.org.pl+OR+site:funduszeeuropejskie.gov.pl)&hl=pl&gl=PL&ceid=PL:pl";


async function pobierzDotacje(): Promise<void> {
    console.log("Łączę się z internetem i pobieram ogłoszenia...");

    const kanal = await czytnik.parseURL(ADRES_RSS);

    const pierwszePiec = kanal.items.slice(0, 70);

    const zapisaneDotacje: Dotacja[] = [];

    for (const wpis of pierwszePiec) {        
        const link = wpis.link || "";
        const surowyTytul = wpis.title || "Brak tytułu";
        const tytul = wyczyscTytul(surowyTytul);
        const kategoria = rozpoznajKategorie(tytul);
        const data = wpis.pubDate || "Brak daty";
    

        zapisaneDotacje.push({
            tytul: tytul,
            link: link,
            kategoria: kategoria,
            data: data,
        })
    }

    zapiszDoPliku(zapisaneDotacje)
}

pobierzDotacje();