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

Testi, numero di telefono, email, una foto, un video: puoi chiedere di pubblicare subito.

Scrivi:

> “Modifica e pubblica direttamente su `main`.”

`main` è la versione pubblicata del sito. OpenHands salva la modifica e la mette online. GitHub Pages impiega circa 1–2 minuti ad aggiornare il sito.

### Modifiche più grandi

Nuove sezioni, molte foto, cambi di layout: è meglio controllare prima.

Scrivi:

> “Preparami una proposta di modifica (PR) e mostrami l’anteprima.”

Controlla l’anteprima. Se va bene, chiedi “Pubblica”, oppure clicca **Merge** su GitHub.

### Se non sei sicuro

Chiedi sempre:

> “Mostrami come apparirà prima di pubblicare.”

## 4. Cose da non fare

- **Non fare force-push.** Serve a sovrascrivere la cronologia. Se qualcosa va storto, chiedi: “Ripristina l’ultima versione funzionante” e OpenHands torna indietro. La cronologia resta, quindi non si perde nulla.
- Non cancellare il repository, il branch `main` o le cartelle `images/` e `fonts/`.
- Non cambiare il dominio o il DNS: occupatene tu con [nome del referente].
- Non incollare password, token o chiavi API in chat.
- Non modificare a mano `style.css` o `main.js` se non sai cosa stai facendo: chiedi a OpenHands.

## 5. Come controllare il sito

- Sito pubblico: **https://barbuz.github.io/kekomago/** (quando GitHub Pages è attivo).
- Dopo una modifica, ricarica la pagina con **Ctrl+Shift+R** (su Mac: **Cmd+Shift+R**) per evitare la cache.
- Se non vedi la modifica, aspetta 1–2 minuti e ricarica.

## 6. Se qualcosa non funziona

Scrivi a [nome del referente] oppure apri una chat con OpenHands e descrivi il problema:

- “Il sito mostra una pagina bianca.”
- “La foto non si vede.”
- “Il modulo di contatto non invia.”
- “Ho fatto una modifica e il sito è peggiorato: ripristina la versione precedente.”

OpenHands può controllare, correggere e, se serve, tornare a un commit precedente.

## 7. Parole utili

- **`main`**: la versione principale e pubblicata del sito.
- **Commit**: un salvataggio delle modifiche.
- **PR (Pull Request)**: una proposta di modifica da controllare prima di pubblicarla.
- **Force-push**: sovrascrive la cronologia. Non usarlo.
- **GitHub Pages**: il servizio che pubblica il sito.

## 8. Contatti del sito

- Email: `kekomago@protonmail.com`
- Instagram: `https://www.instagram.com/kekomago/`
- Telefono: `07 44 44 02 46`

Queste informazioni sono nel footer. Se cambiano, chiedi di aggiornarle.
