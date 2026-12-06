/** Genera dist/sitemap.xml e dist/robots.txt dalle rotte pubbliche. */
import fs from 'fs/promises'
import path from 'path'
import { datePagine } from './date-pagine.mjs'
import { ROTTE } from './rotte.mjs'
import { SITE_URL, ANTEPRIMA } from '../src/data/site.js'

const DIST = path.resolve('./dist')

/**
 * `lastmod`: la data dell'ultimo commit che ha toccato i file della rotta, da
 * git o dalla sua copia in `scripts/date-pagine.json` quando Hostinger compila
 * senza storia. Mai la data della compilazione. Vedi scripts/date-pagine.mjs.
 */
const voci = ROTTE.filter(r => !r.esclusaDaSitemap)
const { date, origine } = datePagine(voci)
const senzaData = voci.filter(r => !date.get(r.percorso)).map(r => r.percorso)
if (senzaData.length) {
    console.warn(`— sitemap: ${senzaData.length} URL senza lastmod (date da ${origine}): ${senzaData.join(', ')}`)
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${voci
    .map(
        r => `  <url>
    <loc>${SITE_URL}${r.percorso === '/' ? '/' : r.percorso}</loc>
${date.get(r.percorso) ? `    <lastmod>${date.get(r.percorso)}</lastmod>\n` : ''}    <changefreq>${r.frequenza}</changefreq>
    <priority>${r.priorita.toFixed(1)}</priority>
  </url>`,
    )
    .join('\n')}
</urlset>
`

/**
 * Gli assistenti conversazionali, dichiarati per nome.
 *
 * Il gruppo `User-agent: *` qui sopra già li ammetterebbe tutti: nominarli
 * serve a rendere la scelta esplicita e a non subirla per distrazione il
 * giorno in cui qualcuno stringesse la regola generale. Il sito vuole essere
 * *citato* nelle risposte, non solo indicizzato, e finora non lo diceva.
 *
 * Due avvertenze, perché il file non prometta più di quello che fa:
 *
 * - `Google-Extended` e `Applebot-Extended` NON sono crawler. Sono token di
 *   rinuncia all'addestramento: ammetterli non cambia di una virgola la
 *   scansione, dichiara soltanto che non ci opponiamo all'uso dei contenuti.
 *   Innocuo e coerente con il resto, ma non è ciò che porta citazioni.
 * - `LLM-Content:` NON è una direttiva standard di robots.txt: non la legge
 *   nessun crawler. Per un periodo è stata emessa come riga vera, nella
 *   speranza che lo diventasse; dal 1° ottobre 2026 sta in un commento, così
 *   l'indirizzo di `llms.txt` resta scritto nel file senza spacciarsi per una
 *   direttiva. Il file si fa trovare perché è linkato e perché sta
 *   all'indirizzo convenzionale, non per quella riga.
 *
 * Nessun `Disallow` per /privacy e /cookie-policy, né qui né sotto: c'erano
 * fino al 1° ottobre 2026, e impedivano proprio ciò che volevano ottenere.
 * Una pagina bloccata da robots.txt non viene letta, quindi il suo
 * `noindex` resta invisibile e l'indirizzo può comparire nei risultati lo
 * stesso, scoperto dai link del piè di pagina. Ora i motori le leggono e
 * trovano `noindex, follow`: escono dall'indice e i link si seguono.
 */
const ASSISTENTI = [
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Claude-User',
    'Claude-SearchBot',
    'PerplexityBot',
    'Perplexity-User',
    'Google-Extended',
    'Applebot-Extended',
    'Bingbot',
    'CCBot',
    'Amazonbot',
    'meta-externalagent',
    'Bytespider',
]

/**
 * Content Signals (contentsignals.org): come si possono usare i contenuti una
 * volta letti. `search` = indicizzare e mostrare nei risultati; `ai-input` =
 * usarli per rispondere in tempo reale (citazioni, riassunti); `ai-train` =
 * addestrare modelli. Tutti `yes`, coerente con il resto del file: il sito
 * vuole essere citato, e ammette già CCBot, `Google-Extended` e
 * `Applebot-Extended`, cioè non si oppone all'addestramento. Se un giorno la
 * scelta cambia, va cambiata insieme a quei tre: un `ai-train=no` qui con
 * `Google-Extended` ammesso sotto sarebbe una dichiarazione contraddittoria.
 */
const SEGNALI = 'Content-Signal: search=yes, ai-input=yes, ai-train=yes'

const GRUPPO_ASSISTENTI = `# Assistenti conversazionali: ammessi di proposito.
${ASSISTENTI.map(a => `User-agent: ${a}`).join('\n')}
${SEGNALI}
Allow: /
Disallow: /download/
`

// /download/ contiene il PDF della lista del lead magnet: si scarica solo
// dopo aver lasciato i dati nel modulo di /guida/lista-sopralluogo, e da solo
// in Google sarebbe un risultato che salta il modulo. Vale anche per il gruppo
// degli assistenti, che non eredita le regole di `*`.
//
// Su indirizzo provvisorio il sito resta fuori dai motori di ricerca
const robots = ANTEPRIMA
    ? `# Anteprima su indirizzo provvisorio: non indicizzare.
User-agent: *
Disallow: /
`
    : `# Content-Signal: search, ai-input e ai-train tutti «yes», di proposito.
# Vogliamo che gli assistenti imparino il marchio Piscine Rocks Design e chi lo
# realizza in Sicilia, e che ci mandino richieste di sopralluogo.
User-agent: *
${SEGNALI}
Allow: /
Disallow: /download/

${GRUPPO_ASSISTENTI}
Sitemap: ${SITE_URL}/sitemap.xml
# La scheda per gli assistenti conversazionali sta in ${SITE_URL}/llms.txt
# («LLM-Content» non è una direttiva standard, quindi resta un commento).
`

await fs.mkdir(DIST, { recursive: true })
await fs.writeFile(path.join(DIST, 'sitemap.xml'), sitemap)
await fs.writeFile(path.join(DIST, 'robots.txt'), robots)
console.log(`✓ sitemap.xml (${voci.length} URL, ${voci.length - senzaData.length} con lastmod da ${origine}) e robots.txt${ANTEPRIMA ? ' — anteprima: robots chiude tutto' : ''}`)
