/*
 * Configurazione della pagina donazioni di FINIS.
 * Per aggiornare link, IBAN e intestatari basta modificare questo file.
 * Finché un campo è vuoto, il relativo metodo compare come "Disponibile a breve".
 */
window.FINIS = {
  // Indirizzo pubblico della pagina.
  baseUrl: "https://frenelstudio.github.io/finis/",

  // Link alla campagna su Produzioni dal Basso.
  produzioniDalBasso: "",

  satispay: {
    link: "",          // link Satispay (quello che apre l'app)
    intestatario: "",  // chi riceve il pagamento, es. "OFM Company"
    qr: "",            // percorso del QR Satispay per chi è al computer, es. "assets/qr-satispay.svg"
  },

  bonifico: {
    intestatario: "",  // intestatario esatto del conto di OFM Company
    iban: "",          // es. "IT00 X000 0000 0000 0000 0000 000"
    causale: "Donazione per il cortometraggio FINIS",
  },

  social: {
    frenel: "https://www.instagram.com/frenelstudio/",
    ofm: "https://www.instagram.com/ofmcompany/",
  },
};
