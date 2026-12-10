import readlineSync from "readline-sync";

let currentLocation = "Magazyn";
let playerPŻ = 8;
let input: string;

while (true) {
  displayTitle(currentLocation, playerPŻ);
  displayDialogs(currentLocation);
  console.log(
    "[i] Postać i plecak  [z] Zadania  [s] Zapisz  [w] Wczytaj  [q] Wyjdź",
  );
  input = readlineSync.question("Wybierz opcje: ");
  actions(input);
  console.log();
}

function displayTitle(currentLocation: string, playerPŻ: number) {
  console.log(`PORT / ${currentLocation} | PŻ: ${playerPŻ}/8`);
}

function displayDialogs(currentLocation: string) {
  if (currentLocation === "Nabrzeże") {
    console.log("1. Porozmawiaj: Latarnik");
    console.log("2. Otwórz skrzynię");
    console.log("3. Idź: Magazyn");
    console.log("4. Idź: Podnóże");
  }
  if (currentLocation === "Magazyn") {
    console.log("1. Atakuj: Krab");
    console.log("2. Wycofaj się");
  }
}

function actions(input: string) {
  console.log(`Wybrałeś opcje: ${input}`);
}

// console.log("Latarnia na Mewiej Wyspie");
// console.log("");
// console.log("PORT / Nabrzeże | PŻ: 8/8");
// console.log("Przy pomoście czeka Latarnik. Obok niego stoi skrzynia.");
// console.log("Cel: Porozmawiaj z miejscowym NPC.");
// console.log("1. Porozmawiaj: Latarnik");
// console.log("2. Otwórz skrzynię");
// console.log("3. Idź: Magazyn");
// console.log("4. Idź: Podnóże");
// console.log(
//   "[i] Postać i plecak  [z] Zadania  [s] Zapisz  [w] Wczytaj  [q] Wyjdź",
// );
