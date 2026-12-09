// Traccia 07 · La cassa del supermercato
// La consegna è nel README, alla voce "07 · La cassa del supermercato".

/*
  STEPS
  1 - Mi segno che il prezzo totale e i prodotti partono da 0.
      E che quando il cassiere termina il conteggio batterà 0.
  2 - Chiedo all'utente il primo prezzo
  3 - Finché il prezzo non è 0 continuo.
      Se il prezzo inserito non è un numero, oppure è un numero negativo scrivo `Prezzo non valido`;
      altrimenti aggiugno il prezzo al totale e conto un prodotto in più.
      Poi chiedo il prezzo successivo
  4 - Quando aggiungo 0, mostro in un alert quanti prodotti sono stati inseriti e il totale in euro, senza centesimi
*/

// # Fase di preparazione
let prezzoTotale = 0;
let numeroProdotti = 0;
const numeroChiusura = 0;

// # Fase di raccolta dati
let prezzoComunicato = parseInt(prompt("Qual è il prezzo del prodotto ?"));

// # Fase di elaborazione
while (prezzoComunicato !== numeroChiusura) {
  if (isNaN(prezzoComunicato) || prezzoComunicato < 0) {
    console.log("Prezzo non valido");
  } else {
    prezzoTotale = prezzoTotale + prezzoComunicato;
    numeroProdotti = numeroProdotti + 1;
  }
  prezzoComunicato = parseInt(prompt("Qual è il prezzo del prodotto ?"));
}

// # Fase di output
alert(`Prodotti: ${numeroProdotti} · Totale: ${prezzoTotale} €`);
