// Bonus 1 · L'ascensore con while
// La consegna è nel README, alla voce "Bonus 1 · L'ascensore con while".

/*
  STEPS
  1 - Mi segno che si parte dal piano 0
  2 - Chiedo all'utente a che piano vuole andare
  3 - Se il piano non è valido mostro `Piano non valido`, 
      altrimenti mostro in console tutti in piani in cui passa l'ascensore, spostandomi di un piano alla volta, fino a stampare `Sei arrivato al piano ` aggiungendo il piano scelto dall'utente
  4 - Mostro tutto in un alert
*/

// # Fase di preparazione
const pianoPartenza = 0;
let messaggioPiano = "";

// # Fase di raccolta dati
const pianoUtente = parseInt(prompt("A che piano vuoi andare ?"));

// # Fase di elaborazione
if (isNaN(pianoUtente) || pianoUtente < pianoPartenza) {
  messaggioPiano = "Piano non valido";
} else {
  let conteggioPiani = pianoPartenza;
  while (conteggioPiani <= pianoUtente) {
    console.log(`Piano ${conteggioPiani}`);
    conteggioPiani++;
  }
  messaggioPiano = `Sei arrivato al piano ${pianoUtente}`;

}

// # Fase di output
alert(messaggioPiano);

