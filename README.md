# Seminari del Dipartimento di Informatica
Per aggiungere un nuovo seminario creare una cartella in `src/content` copiando `2023-06-30-Test-Entry`, e modificare i metadati presenti nella parte iniziale di `index.svx`, e inserire i file `pdf` da allegare nella cartella.
Per non aggiungere subito il contenuto si può dichiarare `draft: true` nel frontespizio.

## Modifiche al Sito
Per modificare il sito serve prima installare i pacchetti: `npm install` (solo la prima volta).
Per vedere il sito mentre lo si modifica: `npm run dev -- --open`.
Al push su GitLab il sito verrà automaticamente ricompilato e messo online.
