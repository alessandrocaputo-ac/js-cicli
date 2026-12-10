// Traccia 08 · La password in 3 tentativi
// La consegna è nel README, alla voce "08 · La password in 3 tentativi".

/*
  STEPS
  1 - Mi segno che la password corretta è `segreta26`.
      Che i tentativi possibili sono 3. E che il contatore dei tentativi parte da 0, aumentando di 1.
  2 - Chiedo all'utente di inserire per la prima volta la password, facendo partire così il contatore.
  3 - Finché la password è sbagliata e i tentativi effettuati sono meno di 3, mostro `Password errata. Tentativi rimasti...`. Calcolando ogni volta un tentativo in più nel contatore.      
      Chiedo la nuova password finché l'utente non inserisce la password corretta, entro i 3 tentativi massimi.
  4 - Se la password è corretta, mostro in un alert `Benvenuto`;
      altrimenti se ha finito i tentativi senza inserire la password corretta mostro in un alert `Bloccato`, mostrando i tentativi rimasti in console, compreso Tentativi rimasti: 0.
      
*/

// # Fase di preparazione
const passwordCorretta = "segreta26";
const tentativiMassimi = 3;
let tentativiFatti = 0;

// # Fase di raccolta dati
let passwordUtente = prompt("Inserisci password");
tentativiFatti = tentativiFatti + 1;

// # Fase di elaborazione
while (passwordUtente !== passwordCorretta && tentativiFatti < tentativiMassimi) {
  const tentativiRimasti = tentativiMassimi - tentativiFatti;
  console.log(`Password errata. Tentativi rimasti: ${tentativiRimasti}`);
  passwordUtente = prompt("Inserisci password");
  tentativiFatti = tentativiFatti + 1;
}

// # Fase di output
if (passwordUtente === passwordCorretta) {
  alert("Benvenuto");
} else {
  console.log("Password errata. Tentativi rimasti: 0");
  alert("Bloccato");
}
