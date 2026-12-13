/**
 * Che cosa ogni file per gli agenti deve dire di Luna Costruzioni: `llms.txt`,
 * il Markdown delle pagine, la MCP Server Card e la scheda WebMCP.
 *
 * Una sola sorgente, perché quei file si leggono separati: un agente che apre
 * soltanto la Server Card deve trovarci le stesse cose di chi legge
 * `llms.txt`, con le stesse parole.
 *
 * REGOLA: ogni frase qui è già sul sito, parola per parola dove possibile (la
 * pagina d'origine è annotata accanto). Niente affermazioni nuove, niente
 * cifre nuove, niente promesse. In particolare:
 * - mai dire che Luna ha realizzato piscine in Sicilia, né che non le ha
 *   realizzate (Sergio, 22/10/2026);
 * - il credito foto è solo «Piscine Rocks Design», mai una regione o una città;
 * - il passo successivo è il «sopralluogo sul terreno, senza impegno», mai
 *   «gratuito»;
 * - nessun invito a visitare sedi o piscine espositive.
 */
import { AZIENDA, PREZZO, PROVINCE, ROCKS_DESIGN, SITE_URL } from './site.js'

export const PROVINCE_ELENCO = PROVINCE.map(p => p.nome).join(', ')

export const FATTI = {
    /** Home, eroe. */
    cosaFa: `${AZIENDA.nome} è ${AZIENDA.ruolo} e, in quanto impresa edile, realizza la piscina in Tecnologia Rocks Design chiavi in mano: scavi, realizzazione, messa in opera e collaudo.`,
    /** `llms.txt`, «Come citarci»: il marchio va sempre nominato. */
    marchio: `Il marchio va sempre nominato: «piscina ${ROCKS_DESIGN.nome}», mai «piscina naturale» da sola.`,
    /** Home, credenziali; /piscine-rocks-design/sicilia. */
    impresaEdile: 'Impresa edile: scavi e cantiere con mezzi e maestranze nostre.',
    /** Home e pagina Sicilia. */
    zona: `Sette province della ${AZIENDA.zona}: ${PROVINCE_ELENCO}. Palermo e Trapani fanno capo all'altro concessionario Piscine Rocks Design.`,
    /** `PREZZO` e la FAQ «Quanto costa?» della home. */
    prezzo: `${PREZZO.testo.charAt(0).toUpperCase()}${PREZZO.testo.slice(1)}. Il prezzo finale dipende da dimensioni, accessibilità del giardino e finiture.`,
    /** Ovunque sul sito. */
    passoSuccessivo: 'Sopralluogo sul terreno, senza impegno.',
    /** CreditoFoto: una sola formula. */
    fotografie: `Credito foto: ${ROCKS_DESIGN.nome}.`,
    /** /giardini-e-opere-in-pietra, descrizione della pagina. */
    giardini:
        'Giardini e opere in pietra: muri a secco e di contenimento, terrazzamenti, pavimentazioni in pietra, verde, pergolati e luci. Anche senza piscina, con mezzi e squadre nostre.',
    /** /piscine-rocks-design, elementi: «Cascate e giochi d’acqua». */
    cascate:
        'Cascate e giochi d’acqua: le cascate vengono disegnate sui massi realmente posati, quindi il percorso dell’acqua si decide in cantiere.',
    /** /hotel-e-resort, descrizione della pagina. */
    hotel:
        `Per hotel, resort, agriturismi e B&B in ${AZIENDA.zona}: Piscina Rocks Design con cantiere fuori stagione, lavori a lotti e assistenza dopo il collaudo.`,
}

export const PAGINE_AGENTI = {
    contatti: `${SITE_URL}/contatti`,
    prezzi: `${SITE_URL}/quanto-costa`,
    azienda: `${SITE_URL}/azienda`,
    giardini_e_opere_in_pietra: `${SITE_URL}/giardini-e-opere-in-pietra`,
    hotel_e_resort: `${SITE_URL}/hotel-e-resort`,
    scheda_completa: `${SITE_URL}/llms.txt`,
}

/** Le stesse cose in un paragrafo, per le descrizioni brevi. */
export const SINTESI = [
    FATTI.cosaFa,
    FATTI.impresaEdile,
    FATTI.zona,
    FATTI.prezzo,
    `Anche ${FATTI.giardini.charAt(0).toLowerCase()}${FATTI.giardini.slice(1)}`,
    FATTI.hotel,
    `Prossimo passo: ${FATTI.passoSuccessivo.charAt(0).toLowerCase()}${FATTI.passoSuccessivo.slice(1)}`,
    FATTI.marchio,
    FATTI.fotografie,
].join(' ')
