// Traccia 03 · Il listino dei biglietti
// La consegna è nel README, alla voce "03 · Il listino dei biglietti".

/*
  STEPS
  1 - Mi segno che la quantità minima dei biglietti è 1 e quella massima è 10
  2 - Chiedo all'utente quanto costa un biglietto (in euro, senza centesimi)
  3 - Il conteggio parte da un biglietto e termina alla quantità massima 10;
      a ogni giro il conteggio aumenta di un biglietto;
      a ogni giro calcolo la quantità moltiplicata per il prezzo inserito dall'utente. 
  4 - A ogni giro stampo in console una riga per ogni quantità
*/

// # Fase di preparazione
const quantitaMinima = 1;
const quantitaMassima = 10;

// # Fase di raccolta dati
const prezzoBiglietto = parseInt(prompt("Quanto costa il biglietto ?"));

// # Fase di elaborazione
for (let conteggioBiglietti = quantitaMinima; conteggioBiglietti <= quantitaMassima; conteggioBiglietti++) {
  const importoBiglietto = prezzoBiglietto * conteggioBiglietti;
  console.log(`Quantità ${conteggioBiglietti}: ${importoBiglietto} €`);
}

// # Fase di output

