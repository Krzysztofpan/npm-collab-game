import readlineSync from "readline-sync";

let currentLocation = "Nabrzeże";
let playerPŻ = 8;

while (true) {
  displayTitle(currentLocation, playerPŻ);
  console.log(
    "[i] Postać i plecak  [z] Zadania  [s] Zapisz  [w] Wczytaj  [q] Wyjdź",
  );
  let input: string = readlineSync.question("Wybierz opcje: ");
  console.log(`Wybrano opcje: ${input}`);
}

function displayTitle(currentLocation: string, playerPŻ: number) {
  console.log(`PORT / ${currentLocation} | PŻ: ${playerPŻ}/8`);
}

//   console.log("Latarnia na Mewiej Wyspie");
//   console.log("");
//   console.log("PORT / Nabrzeże | PŻ: 8/8");
//   console.log("Przy pomoście czeka Latarnik. Obok niego stoi skrzynia.");
//   console.log("Cel: Porozmawiaj z miejscowym NPC.");
//   console.log("1. Porozmawiaj: Latarnik");
//   console.log("2. Otwórz skrzynię");
//   console.log("3. Idź: Magazyn");
//   console.log("4. Idź: Podnóże");
//   console.log(
//     "[i] Postać i plecak  [z] Zadania  [s] Zapisz  [w] Wczytaj  [q] Wyjdź",
//   );
