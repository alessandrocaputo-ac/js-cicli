// Traccia 05 · La media dei voti
// La consegna è nel README, alla voce "05 · La media dei voti".

/*
  STEPS
  1 - Mi segno che parto da 0 per poter effettuare la somma;
      il contatore del ciclo parte da 1;
      mi segno inoltre il messaggio vuoto per poter partire.
  2 - Chiedo all'utente quanti voti ha preso e quali sono, uno alla volta
  3 - Se il numero di voti non è valido o è minore di 1, mostro : `Nessun voto da calcolare`;
      altrimenti mostro la media dei voti inseriti dall'utente, scrivendo `Voto 1 di...`.
      A ogni giro chiedo di aggiungere quel voto al precedente, in modo da ricavare la media.
      Alla fine calcolo la media dividendo il totale per la quantità di voti inseriti dall'utente.
  4 - Mostro il risultato finale, ossia la media con un decimale, in un alert
*/

// # Fase di preparazione
let sommaVoti = 0;
const inizioContatore = 1;
let messaggioVoto = "";

// # Fase di raccolta dati
const quantitaVoti = parseInt(prompt("Quanti voti hai preso ?"));

// # Fase di elaborazione
if (isNaN(quantitaVoti) || quantitaVoti < inizioContatore) {
  messaggioVoto = "Nessun voto da calcolare";
} else {
  for (let conteggioVoti = inizioContatore; conteggioVoti <= quantitaVoti; conteggioVoti++) {
    const votoUtente = parseInt(prompt(`Voto ${conteggioVoti} di ${quantitaVoti}`));
    sommaVoti = sommaVoti + votoUtente;
  }
  const mediaVoti = sommaVoti / quantitaVoti;
  messaggioVoto = `Media: ${mediaVoti.toFixed(1)}`;
}

// # Fase di output
alert(messaggioVoto);
