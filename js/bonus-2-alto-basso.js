// Bonus 2 · Troppo alto, troppo basso
// La consegna è nel README, alla voce "Bonus 2 · Troppo alto, troppo basso".

/*
  STEPS
  1 - Mi segno il numero segreto che non cambierà mai durante il gioco e un contatore dei tentativi che parte da 0 e sale di 1 ad ogni tentativo
  2 - Chiedo all'utente il primo numero e faccio partire il contatore
  3 - Finché il numero detto dall'utente non corrisponde a quello scelto il ciclo continua;
      se l'utente scrive qualcosa che non è un numero riporto `Scrivi un numero da 1 a 100`;
      altrimenti se il numero scelto dall'utente è più grande rispetto a quello segreto riporto in console `Troppo alto`;
      altrimenti riporto in console `Troppo basso`;
      Per far riprovare all'utente chiedo di nuovo di inserire il numero e faccio salire di 1 il contatore
  4 - Quando il numero è corretto mostro un alert con scritto `Indovinato in ... tentativi`, riportando il numero di tentativi effettuati dall'utente per indovinare
*/

// # Fase di preparazione
const numeroSegreto = Math.floor(Math.random() * 100) + 1;
let numeroTentativi = 0;

// # Fase di raccolta dati
let numeroUtente = parseInt(prompt("Scrivi un numero da 1 a 100"));
numeroTentativi = numeroTentativi + 1;

// # Fase di elaborazione
while (numeroUtente !== numeroSegreto) {
  if (isNaN(numeroUtente)) {
    console.log("Scrivi un numero da 1 a 100");
  } else if (numeroUtente > numeroSegreto) {
    console.log("Troppo alto");
  } else {
    console.log("Troppo basso");
  }
  numeroUtente = parseInt(prompt("Scrivi un numero da 1 a 100"));
  numeroTentativi = numeroTentativi + 1;
}

// # Fase di output
alert(`Indovinato in ${numeroTentativi} tentativi!`);
