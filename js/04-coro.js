// Traccia 04 · Il coro dello stadio
// La consegna è nel README, alla voce "04 · Il coro dello stadio".

/*
  STEPS
  1 - Preparo il coro vuoto e mi segno che il contatore parte da 1
  2 - Chiedo all'utente una parola del coro e quante volte ripeterla
  3 - Parto da 1 parola stampata fino a quanto richiesto dall'utente, aggiungendo una parola per ogni riga.
      A ogni giro mi stampo in console le parole, riportando per ogni riga il numero della riga seguita da un . e aumentando di 1.
      In fondo aggiungo una parola per ogni giro
  4 - Mostro il risultato in un alert, su una sola riga
*/

// # Fase di preparazione
const partenzaContatore = 1;
let messaggioCoro = "";

// # Fase di raccolta dati
const parolaCoro = prompt("Qual è la parola ?");
const numeroRipetizioni = parseInt(prompt("Quante volte vuoi ripeterla ?"));

// # Fase di elaborazione
for (let conteggioParole = partenzaContatore; conteggioParole <= numeroRipetizioni; conteggioParole++) {
  console.log(`${conteggioParole} · ${parolaCoro}`);
  messaggioCoro = messaggioCoro + parolaCoro + " ";
}

// # Fase di output
alert(messaggioCoro);
