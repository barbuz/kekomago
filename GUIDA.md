# Guida per modificare il sito

Ciao! Il sito è statico e si modifica tramite **OpenHands**: scrivi in chat quello che vuoi cambiare e l’agente prepara la modifica. Non serve programmare.

## 1. Come accedere

1. Apri OpenHands dal link che ti è stato inviato.
2. Accedi con il tuo account GitHub.
3. Scegli il repository **`barbuz/kekomago`**.
4. Avvia una nuova conversazione.

## 2. Come chiedere una modifica

Scrivi in italiano, in modo semplice. Puoi incollare il testo attuale e quello nuovo, oppure allegare una foto direttamente nella chat.

Esempi:

- “Cambia il numero di telefono nel footer in 06 1234 5678.”
- “Sostituisci la foto della sezione Photos con questa: [allega immagine].”
- “Aggiungi questo video YouTube: [link].”
- “Cambia il testo della sezione À propos in: …”
- “Correggi il refuso nella parola …”
- “Aggiorna l’email nel footer in …”

Per le foto: trascinale nella chat. Per i video: incolla il link di YouTube.

## 3. Pubblicare le modifiche

### Modifiche piccole

Testi, numero di telefono, email, una foto, un video.

La cosa più semplice è chiedere sempre prima un’anteprima:

> “Modifica … e mostrami come apparirà.”

Se va bene, chiedi:

> “Pubblica direttamente su `main`.”

`main` è la versione pubblicata del sito. OpenHands salva la modifica e la mette online. GitHub Pages impiega circa 1–2 minuti ad aggiornare il sito.

### Modifiche più grandi

Nuove sezioni, molte foto, cambi di layout: è meglio controllare prima.

Scrivi:

> “Preparami una proposta di modifica (PR) e mostrami l’anteprima.”

Controlla l’anteprima. Se va bene, chiedi “Pubblica”, oppure clicca **Merge** su GitHub.

## 4. Cose da non fare

- Non cancellare il repository, il branch `main` o le cartelle `images/` e `fonts/`.
- Non cambiare il dominio o il DNS: sono gestiti da barbuz.
- Non incollare password, token o chiavi API in chat.
- Non modificare a mano `style.css` o `main.js` se non sai cosa stai facendo: chiedi a OpenHands.

## 5. Come controllare il sito

- Sito pubblico: **https://kekomago.com/**
- Dopo una modifica, ricarica la pagina con **Ctrl+Shift+R** (su Mac: **Cmd+Shift+R**) per evitare la cache.
- Se non vedi la modifica, aspetta 1–2 minuti e ricarica.

## 6. Se qualcosa non funziona

Scrivi a barbuz oppure apri una chat con OpenHands e descrivi il problema:

- “Il sito mostra una pagina bianca.”
- “La foto non si vede.”
- “Il modulo di contatto non invia.”
- “Ho fatto una modifica e il sito è peggiorato: ripristina la versione precedente.”

OpenHands può controllare, correggere e, se serve, tornare a un commit precedente.

## 7. Parole utili

- **`main`**: la versione principale e pubblicata del sito.
- **Commit**: un salvataggio delle modifiche.
- **PR (Pull Request)**: una proposta di modifica da controllare prima di pubblicarla.
- **GitHub Pages**: il servizio che pubblica il sito.
