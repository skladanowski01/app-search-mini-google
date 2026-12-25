export interface WynikWyszukiwania {
    tytul: string;
    link: string;
    kategoria: string;
    data: string;
    punkty: number;
}

export function posortujWyniki(lista: WynikWyszukiwania[]): WynikWyszukiwania[] {
    const kopia = [...lista];

    kopia.sort(function (a, b) {
        return b.punkty - a.punkty;
    })
    
    

    return kopia;
}

// const testowaLista: WynikWyszukiwania[] = [
//   { tytul: "Słabszy wynik", link: "", kategoria: "ogolne", data: "", punkty: 3 },
//   { tytul: "Najlepszy wynik", link: "", kategoria: "ogolne", data: "", punkty: 18 },
//   { tytul: "Średni wynik", link: "", kategoria: "ogolne", data: "", punkty: 10 },
// ];

// const podium = posortujWyniki(testowaLista);

// for (const wynik of podium) {
//   console.log(wynik.punkty, "pkt ->", wynik.tytul);
// }

