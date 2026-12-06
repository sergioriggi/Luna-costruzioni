/**
 * Genera dist/.well-known/mcp/server-card.json: la MCP Server Card (SEP-1649,
 * ancora in bozza) che dice a un agente quali strumenti offre il sito.
 *
 * Il sito non ha un server MCP remoto: è statico, e non ne serve uno. Gli
 * strumenti esistono nel browser, via WebMCP (`src/lib/webmcp.js`), e la
 * scheda dichiara proprio quello — trasporto `webmcp`, punto d'ingresso la
 * home. Pubblicare un endpoint `/mcp` che non risponde sarebbe una scheda
 * falsa: peggio che nessuna scheda.
 *
 * Gli strumenti si leggono dalle stesse definizioni che la pagina registra,
 * quindi scheda e pagina non possono divergere.
 *
 * In ANTEPRIMA non si emette nulla, come per `llms.txt`.
 */
import fs from 'fs/promises'
import path from 'path'
import { AZIENDA, ANTEPRIMA, SITE_URL } from '../src/data/site.js'
import { STRUMENTO_SCHEDA, STRUMENTO_SOPRALLUOGO } from '../src/lib/webmcp.js'
import { SINTESI } from '../src/data/agenti.js'

const DIST = path.resolve('./dist')

if (ANTEPRIMA) {
    console.log('— MCP Server Card non generata: indirizzo di anteprima.')
    process.exit(0)
}

const pacchetto = JSON.parse(await fs.readFile(path.resolve('package.json'), 'utf8'))

const scheda = {
    $schema: 'https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json',
    version: '1.0',
    protocolVersion: '2025-06-18',
    serverInfo: {
        name: 'it.lunacostruzioni/sito',
        title: `${AZIENDA.nomeBreve} — ${AZIENDA.ruolo}`,
        version: pacchetto.version === '0.0.0' ? '1.0.0' : pacchetto.version,
    },
    description:
        `${SINTESI} ` +
        'Strumenti WebMCP del sito: la scheda dell’azienda (sola lettura) e il modulo per chiedere un sopralluogo, ' +
        'che l’assistente può compilare e la persona invia. Nessun server MCP remoto.',
    websiteUrl: `${SITE_URL}/`,
    documentationUrl: `${SITE_URL}/llms.txt`,
    transport: { type: 'webmcp', endpoint: `${SITE_URL}/` },
    authentication: { required: false },
    capabilities: { tools: { listChanged: false } },
    tools: [
        STRUMENTO_SCHEDA,
        {
            name: STRUMENTO_SOPRALLUOGO.name,
            description: STRUMENTO_SOPRALLUOGO.description,
            // Modulo dichiarativo: i parametri sono i campi del modulo della home.
            inputSchema: {
                type: 'object',
                properties: {
                    nome: { type: 'string', description: 'Nome e cognome' },
                    tel: { type: 'string', description: 'Telefono' },
                    email: { type: 'string', format: 'email', description: 'E-mail' },
                    comune: { type: 'string', description: 'Comune in Sicilia dove si trova il giardino' },
                    tipo: { type: 'string', enum: ['Casa privata', 'Struttura ricettiva'], description: 'Tipo di progetto' },
                    messaggio: { type: 'string', description: 'Spazio disponibile, idee, tempi' },
                },
                required: ['nome', 'tel', 'email', 'comune'],
            },
            annotations: { readOnlyHint: false, openWorldHint: false },
        },
    ],
}

const cartella = path.join(DIST, '.well-known', 'mcp')
await fs.mkdir(cartella, { recursive: true })
await fs.writeFile(path.join(cartella, 'server-card.json'), `${JSON.stringify(scheda, null, 2)}\n`)
console.log(`✓ .well-known/mcp/server-card.json (${scheda.tools.length} strumenti WebMCP)`)
