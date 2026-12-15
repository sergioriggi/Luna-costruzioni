/**
 * La guida: articoli che rispondono alle domande vere di chi cerca una piscina
 * in Sicilia, scelti dai dati di Search Console e non a calendario.
 *
 * ── COME SI AGGIUNGE UN ARTICOLO ─────────────────────────────────────────
 * 1. Un file `src/data/guida/<slug>.js` che esporta per default un oggetto
 *    con la forma descritta in `scripts/verifica-guida.mjs` (il nome del file
 *    È lo slug, e la verifica lo controlla).
 * 2. Una riga di import qui sotto e il nome in `ARTICOLI`.
 * 3. `npm run verifica:guida`, poi la build completa e `npm run verifica`.
 *
 * Tutto il resto segue da solo: rotta, pre-rendering, sitemap, llms.txt,
 * indice della guida e collegamento nel piè di pagina. Finché `ARTICOLI` è
 * vuoto la sezione non esiste da nessuna parte: niente pagina indice vuota,
 * niente voce di menù che porta al nulla.
 *
 * ── CHE COSA UN ARTICOLO NON PUÒ DIRE ────────────────────────────────────
 * Le stesse regole del resto del sito, controllate dalla verifica:
 * mai dire che Luna ha realizzato piscine, né che non le ha realizzate; le foto
 * sono di Piscine Rocks Design, senza regione né città; nessun invito a visitare sedi o
 * piscine; il prezzo è solo `PREZZO` da `src/data/site.js`; ogni altra cifra
 * in euro va dichiarata con la sua fonte.
 */

import piscinaPermessi from './piscina-interrata-permessi-sicilia.js'
import manutenzionePiscina from './manutenzione-piscina-sicilia.js'
import distanzaConfine from './distanza-piscina-dal-confine.js'
import terrenoInPendenza from './piscina-terreno-in-pendenza.js'
import localeTecnico from './locale-tecnico-piscina.js'

const ARTICOLI = [piscinaPermessi, manutenzionePiscina, distanzaConfine, terrenoInPendenza, localeTecnico]

/** Dal più recente. A parità di data, l'ordine di `ARTICOLI`. */
export const GUIDA = ARTICOLI.map((a, i) => [a, i])
    .sort(([a, i], [b, j]) => b.pubblicato.localeCompare(a.pubblicato) || i - j)
    .map(([a]) => a)

export const PERCORSO_GUIDA = '/guida'

export const percorsoArticolo = articolo => `${PERCORSO_GUIDA}/${articolo.slug}`
