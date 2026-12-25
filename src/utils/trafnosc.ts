export function policzPunkty(tytul: string, opis: string, szukaneSlowo: string): number {
  let punkty = 0;
  const slowo = szukaneSlowo.toLowerCase();

  if (tytul.toLowerCase().includes(slowo)) {
    punkty = punkty + 10;
  }

  if (opis.toLowerCase().includes(slowo)) {
    punkty = punkty + 3;
  }

  if (tytul.toLowerCase().startsWith(slowo)) {
    punkty = punkty + 5;
  }

  return punkty;
}

// const wynik1 = policzPunkty(
//   "Dotacja PFRON na start",
//   "Pieniadze z PFRON na wyposażenie stanowiska pracy",
//   "PFRON"
// );

// const wynik2 = policzPunkty(
//   "Wsparcie na otwarcie firmy",
//   "Program obejmuje także dofinansowanie z PFRON",
//   "PFRON"
// );

// const wynik3 = policzPunkty(
//   "Inkubator dla młodych startupów",
//   "Bezpłatne szkolenia i pomoc mentorów",
//   "PFRON"
// );

// const wynik4 = policzPunkty(
//   "Dotacja",
//   "Dotacja na rozwój firmy",
//   "dotacja"
// );

// console.log("Ogłoszenie 1:", wynik1); // 13
// console.log("Ogłoszenie 2:", wynik2); // 3
// console.log("Ogłoszenie 3:", wynik3); // 0
// console.log("Ogłoszenie 4:", wynik4); // 18
