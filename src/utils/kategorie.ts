
export function rozpoznajKategorie(tytul: string): string {
    const maleLitery = tytul.toLowerCase();

    if (maleLitery.includes("sturtup") || maleLitery.includes("inkubator")) {
        return "startupy";
    }

    if (maleLitery.includes("pfron") || maleLitery.includes("niepełnosprawn")) {
        return "niepelnosprawnosc";
    }

    if (maleLitery.includes("unia") || maleLitery.includes("europejsk")) {
        return "europejskie"
    }

    if(maleLitery.includes("urząd pracy") || maleLitery.includes("bezrobotn")) {
        return "urzad-pracy"
    }

    return "ogolne";
}

// const wynik1 = rozpoznajKategorie("Dotacja PFRON na start firmy.")
// const wynik2 = rozpoznajKategorie("Inkubator dla młodych startupów.")
// const wynik3 = rozpoznajKategorie("Dofinansowanie na sprzęt biurowy.")
// const wynik4 = rozpoznajKategorie("Fundusze Europejskie dla nowych firm.")
// const wynik5 = rozpoznajKategorie("Dla bezrobotnych z Urzędu Pracy.")

// console.log(wynik1)
// console.log(wynik2)
// console.log(wynik3)
// console.log(wynik4)
// console.log(wynik5)