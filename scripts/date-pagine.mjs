/**
 * Le date di `<lastmod>` della sitemap, e la loro copia di riserva.
 *
 * La data di una rotta è quella dell'ultimo commit che ha toccato i suoi file
 * (`sorgenti` in scripts/rotte.mjs). Mai la data della compilazione.
 *
 * Il problema è Hostinger: compila da sé, e non sappiamo con quanta storia
 * git — un clone di un solo commit, o un archivio senza `.git`, darebbe a
 * tutte le pagine la data dell'ultimo commit, o nessuna data. Per questo le
 * date sono anche scritte in `scripts/date-pagine.json`, nel repository:
 *
 *   - con la storia completa (CI, sviluppo) vale git;
 *   - senza, vale la copia, ma solo per le rotte i cui file sono ancora
 *     identici a quando la data è stata scritta (lo dice l'impronta);
 *   - se i file sono cambiati e la copia non è stata aggiornata, la rotta
 *     esce senza `lastmod`, invece che con una data inventata.
 *
 * La CI («Lint, build e conformità») esegue `--controlla` e diventa rossa se
 * una pagina è cambiata senza aggiornare la copia. Si aggiorna con:
 *
 *   npm run date:pagine
 *
 * e si committa `scripts/date-pagine.json` insieme alla modifica.
 *
 * Due eccezioni, per non bloccare la routine della guida:
 *   - un articolo nuovo non ancora nella copia passa: ha `pubblicato`, che è
 *     una data vera, e la usa finché la copia non lo include;
 *   - l'indice della guida prende la data più recente fra la sua e quella
 *     dell'ultimo articolo pubblicato.
 */
import fs from 'fs'
import path from 'path'
import crypto from 'crypto'
import { execFileSync } from 'child_process'
import { fileURLToPath } from 'url'
import { ROTTE } from './rotte.mjs'

const RADICE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const COPIA = path.join(RADICE, 'scripts', 'date-pagine.json')

function git(argomenti) {
    try {
        return execFileSync('git', argomenti, { cwd: RADICE, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
    } catch {
        return ''
    }
}

/** Storia completa: c'è `.git`, non è un clone parziale, e ha più di un commit. */
export function storiaCompleta() {
    return git(['rev-parse', '--is-shallow-repository']) === 'false' && Number(git(['rev-list', '--count', 'HEAD'])) > 1
}

/** I file di una rotta, con le cartelle espanse, in ordine stabile. */
function file(sorgenti) {
    const elenco = []
    const visita = relativo => {
        const assoluto = path.join(RADICE, relativo)
        if (!fs.existsSync(assoluto)) throw new Error(`sorgente inesistente: ${relativo}`)
        if (fs.statSync(assoluto).isDirectory()) {
            for (const voce of fs.readdirSync(assoluto).sort()) visita(path.posix.join(relativo, voce))
        } else elenco.push(relativo)
    }
    for (const s of sorgenti) visita(s)
    return elenco
}

/** Impronta del contenuto dei file: cambia se e solo se cambia un file. */
export function impronta(sorgenti) {
    const hash = crypto.createHash('sha256')
    for (const f of file(sorgenti)) {
        hash.update(f)
        hash.update('\0')
        hash.update(fs.readFileSync(path.join(RADICE, f)))
        hash.update('\0')
    }
    return hash.digest('hex').slice(0, 16)
}

const leggiCopia = () => (fs.existsSync(COPIA) ? JSON.parse(fs.readFileSync(COPIA, 'utf8')) : {})

const piuRecente = (...date) => date.filter(Boolean).sort().at(-1) ?? null

/** Data da git; con modifiche non ancora committate, la data di oggi (è quella del commit che le porterà). */
function dataDaGit(sorgenti, { conModifiche }) {
    if (conModifiche && git(['status', '--porcelain', '--', ...sorgenti])) {
        return new Date().toISOString().slice(0, 10)
    }
    const data = git(['log', '-1', '--format=%cs', '--', ...sorgenti])
    return /^\d{4}-\d{2}-\d{2}$/.test(data) ? data : null
}

/**
 * Data per ogni rotta. `conModifiche` vale solo per `--scrivi`: in build i
 * file non committati non ci sono (Hostinger compila un commit), e in locale
 * non si vuole che una prova sposti le date.
 */
export function datePagine(rotte = ROTTE, { conModifiche = false } = {}) {
    const completa = storiaCompleta()
    const copia = leggiCopia()
    const date = new Map()
    for (const r of rotte) {
        let data = null
        if (r.sorgenti?.length) {
            if (completa) data = dataDaGit(r.sorgenti, { conModifiche })
            else if (copia[r.percorso]?.impronta === impronta(r.sorgenti)) data = copia[r.percorso].data
        }
        date.set(r.percorso, piuRecente(data, r.pubblicato))
    }
    return { date, origine: completa ? 'git' : 'copia in scripts/date-pagine.json' }
}

const daSitemap = () => ROTTE.filter(r => !r.esclusaDaSitemap)

// ── uso da riga di comando ──────────────────────────────────────────────────
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const modo = process.argv[2]
    if (modo === '--scrivi') {
        if (!storiaCompleta()) {
            console.error('✗ Serve la storia git completa (git fetch --unshallow): senza, le date sarebbero sbagliate.')
            process.exit(1)
        }
        const { date } = datePagine(daSitemap(), { conModifiche: true })
        const copia = {}
        for (const r of daSitemap()) {
            if (!r.sorgenti?.length) continue
            copia[r.percorso] = { data: date.get(r.percorso), impronta: impronta(r.sorgenti) }
        }
        fs.writeFileSync(COPIA, `${JSON.stringify(copia, null, 2)}\n`)
        console.log(`✓ scripts/date-pagine.json (${Object.keys(copia).length} rotte)`)
    } else if (modo === '--controlla') {
        const copia = leggiCopia()
        const vecchie = daSitemap().filter(r => {
            if (!r.sorgenti?.length) return false
            const voce = copia[r.percorso]
            if (!voce) return !r.pubblicato
            return voce.impronta !== impronta(r.sorgenti)
        })
        if (vecchie.length) {
            console.error('✗ Le date della sitemap non sono aggiornate per:')
            for (const r of vecchie) console.error(`  • ${r.percorso}`)
            console.error('  Eseguire `npm run date:pagine` e committare scripts/date-pagine.json:')
            console.error('  senza, sul sito pubblicato queste pagine uscirebbero senza <lastmod>.')
            process.exit(1)
        }
        console.log('✓ Date della sitemap aggiornate.')
    } else {
        console.error('Uso: node scripts/date-pagine.mjs --scrivi | --controlla')
        process.exit(1)
    }
}
