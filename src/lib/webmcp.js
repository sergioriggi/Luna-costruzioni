/**
 * WebMCP: gli strumenti che il sito offre agli assistenti che girano nel
 * browser del visitatore (https://webmachinelearning.github.io/webmcp/).
 *
 * Due strade, entrambe del draft:
 *
 * - **imperativa**: `registerTool()` al caricamento, qui sotto. Un solo
 *   strumento, in sola lettura: la scheda dell'azienda. Non invia niente, non
 *   scrive niente, non chiama il server.
 * - **dichiarativa**: i due moduli di contatto portano `toolname` e
 *   `tooldescription` (vedi `ModuloPagina.jsx` e `ModuloContatto.jsx`).
 *   L'assistente può *compilarli*; l'invio resta alla persona, che deve anche
 *   spuntare il consenso privacy. Niente `toolautosubmit`, di proposito.
 *
 * Le definizioni stanno qui e non nel componente perché le legge anche
 * `scripts/genera-well-known.mjs`, che le pubblica nella MCP Server Card: la
 * scheda e la pagina non possono descrivere strumenti diversi.
 *
 * REGOLA: la scheda restituita dice solo ciò che il sito dice già (stessa
 * regola di `llms.txt`). Nessuna affermazione nuova nasce qui.
 */
import { AZIENDA, PREZZO, PROVINCE, ROCKS_DESIGN, SITE_URL } from '../data/site.js'

export const STRUMENTO_SCHEDA = {
    name: 'informazioni_luna_costruzioni',
    description:
        `Scheda di ${AZIENDA.nome}, ${AZIENDA.ruolo.toLowerCase()} per la ${AZIENDA.zona}: ` +
        'che cosa costruisce, dove opera, prezzo di partenza e come chiedere un sopralluogo. Sola lettura.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
}

/** Il modulo di contatto, dichiarato con gli attributi WebMCP. */
export const STRUMENTO_SOPRALLUOGO = {
    name: 'richiedi_sopralluogo',
    description:
        `Compila la richiesta di sopralluogo sul terreno, senza impegno, a ${AZIENDA.nomeBreve} (${AZIENDA.zona}). ` +
        'L’invio e il consenso al trattamento dei dati restano alla persona.',
}

export function schedaAzienda() {
    return {
        nome: AZIENDA.nome,
        ruolo: `${AZIENDA.ruolo} per la ${AZIENDA.zona}`,
        prodotto: `Piscine in Tecnologia Rocks Design®, tecnologia di ${ROCKS_DESIGN.nome} (${ROCKS_DESIGN.sito})`,
        zona: AZIENDA.zona,
        province: PROVINCE.map(p => p.nome),
        prezzo: PREZZO.testoLungo,
        preventivo: 'Dopo un sopralluogo sul terreno, senza impegno.',
        telefono: AZIENDA.telefono,
        whatsapp: `https://wa.me/${AZIENDA.whatsapp}`,
        email: AZIENDA.email,
        pagine: {
            contatti: `${SITE_URL}/contatti`,
            prezzi: `${SITE_URL}/quanto-costa`,
            azienda: `${SITE_URL}/azienda`,
            scheda_completa: `${SITE_URL}/llms.txt`,
        },
    }
}

/**
 * Registra gli strumenti, se il browser li sa ricevere. Il draft ha spostato
 * l'oggetto da `navigator.modelContext` a `document.modelContext`: si prova
 * prima il nuovo. Senza supporto non succede nulla, e un errore del browser
 * non deve mai rompere la pagina.
 */
export function registraStrumenti() {
    if (typeof window === 'undefined') return
    const contesto = document.modelContext ?? navigator.modelContext
    if (!contesto?.registerTool) return
    try {
        contesto.registerTool({
            ...STRUMENTO_SCHEDA,
            execute: async () => ({
                content: [{ type: 'text', text: JSON.stringify(schedaAzienda(), null, 2) }],
            }),
        })
    } catch {
        // Già registrato (ricarica a caldo) o API cambiata: la pagina va avanti.
    }
}
