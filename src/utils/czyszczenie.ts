export function wyczyscTytul(surowyTytul: string): string {
    const pozycjaMyslnika = surowyTytul.lastIndexOf(" - ");

    if (pozycjaMyslnika !== -1) {
        const ucietyTytul = surowyTytul.slice(0, pozycjaMyslnika);
        return ucietyTytul.trim();
    }

    return surowyTytul.trim();
}

// const test1 = wyczyscTytul("Dotacje na start firmy w 2027 - PARP");
// const test2 = wyczyscTytul("Program PFRON - nowe stawki - gov.pl");
// const test3 = wyczyscTytul("    Wsparcie dla startupow        ");

// console.log(test1);
// console.log(test2);
// console.log(test3);