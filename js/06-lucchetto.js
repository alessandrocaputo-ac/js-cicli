// Traccia 06 · Il lucchetto
// La consegna è nel README, alla voce "06 · Il lucchetto".

/*
  STEPS
  1 - Mi segno che la combinazione giusta è `482`
  2 - Chiedo all'utente la combinazione. 
      Finché non inserisce la combinazione corretta, stampo in console `Combinazione sbagliata, riprova` e ritorna la domanda.
  3 - Quando l'utente inserisce la combinazione corretta, mostro in un alert `Lucchetto aperto!`
*/

// # Fase di preparazione
const combinazioneCorretta = 482;

// # Fase di raccolta dati
let tentativoUtente = parseInt(prompt("Quale è la combinazione corretta ?"));

// # Fase di elaborazione
while (tentativoUtente !== combinazioneCorretta) {
  console.log("Combinazione sbagliata, riprova");
  tentativoUtente = parseInt(prompt("Quale è la combinazione corretta ?"));
}

// # Fase di output
alert("Lucchetto aperto!");
