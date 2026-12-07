// Traccia 01 · Le ripetizioni
// La consegna è nel README, alla voce "01 · Le ripetizioni".

/*
  STEPS
  1 - Mi segno che il conto parte da 1 e arriva fino a 10, salendo di uno ad ogni ripetizione finita
  2 - Per ogni giro stampo in console il numero della ripetizione effettuata
  3 - Al termine delle ripetizioni stampo in console `Serie finita`
*/

// # Fase di preparazione
const inizioSerie = 1;
const fineSerie = 10;

// # Fase di raccolta dati


// # Fase di elaborazione
for (let conteggioRipetizioni = inizioSerie; conteggioRipetizioni <= fineSerie; conteggioRipetizioni++) {
  console.log(`Ripetizione ${conteggioRipetizioni}`);
}

// # Fase di output
console.log("Serie finita!");
