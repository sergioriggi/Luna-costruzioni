/**
 * Genera dist/<rotta>/index.md: la stessa pagina in Markdown, per chi la legge
 * con una macchina.
 *
 * A che serve. Un assistente che chiede la pagina con `Accept: text/markdown`
 * riceve questo file al posto dell'HTML (le regole stanno in `public/.htaccess`
 * e in `server/sito-statico.js`); chi legge l'HTML lo trova dichiarato con
 * `<link rel="alternate" type="text/markdown">`. Stesso testo, una frazione
 * dei token: niente classi, niente SVG, niente JavaScript.
 *
 * REGOLA DEL FILE: il Markdown si ricava dall'HTML già pre-renderizzato, non
 * si scrive a parte. Così non può dire niente che la pagina non dica — è la
 * stessa regola di `llms.txt` — e una correzione al testo arriva in entrambi
 * senza che nessuno se ne ricordi.
 *
 * Si converte soltanto il `<main>`: testata, piè di pagina e barre d'azione
 * sono uguali su ogni pagina e sono già in `llms.txt`. I moduli diventano un
 * rimando: un assistente non compila un modulo leggendone il Markdown.
 *
 * Nessuna dipendenza: l'HTML è il nostro, prodotto da React in build, e il
 * sottoinsieme di tag da tradurre è piccolo e noto.
 *
 * In ANTEPRIMA non si emette nulla, come per `llms.txt`.
 */
import fs from 'fs/promises'
import path from 'path'
import { ROTTE } from './rotte.mjs'
import { AZIENDA, ANTEPRIMA, SITE_URL } from '../src/data/site.js'
import { SINTESI } from '../src/data/agenti.js'

const DIST = path.resolve('./dist')

if (ANTEPRIMA) {
    console.log('— Markdown non generato: indirizzo di anteprima.')
    process.exit(0)
}

const ENTITA = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'" }
const decodifica = testo =>
    testo.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+\d*);/gi, (intero, nome) => {
        if (nome[0] === '#') {
            const codice = nome[1].toLowerCase() === 'x' ? parseInt(nome.slice(2), 16) : Number(nome.slice(1))
            return Number.isFinite(codice) ? String.fromCodePoint(codice) : intero
        }
        return ENTITA[nome.toLowerCase()] ?? intero
    })

const assoluto = (href, pagina) => {
    if (/^(https?:|mailto:|tel:)/i.test(href)) return href
    // Un'ancora interna («#contatti») diventa un collegamento vero alla
    // sezione della pagina: fuori dal browser `#contatti` da solo non porta
    // da nessuna parte.
    if (href.startsWith('#')) return `${pagina}${href}`
    if (href.startsWith('/')) return `${SITE_URL}${href}`
    return href
}

const attributo = (tag, nome) => {
    const m = new RegExp(`\\s${nome}="([^"]*)"`, 'i').exec(tag)
    return m ? decodifica(m[1]) : null
}

/** Toglie interi sottoalberi: contenuto che in Markdown sarebbe solo rumore. */
function sfoltisci(html) {
    let out = html
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/<(script|style|svg|noscript|template|picture|button)\b[\s\S]*?<\/\1>/gi, '')
        .replace(/<form\b[\s\S]*?<\/form>/gi, `\n\n> Modulo di contatto: ${SITE_URL}/contatti — oppure telefono e WhatsApp ${AZIENDA.telefono}.\n\n`)
    // Elementi nascosti agli umani (esche anti-spam, decorazioni): fuori anche qui.
    // Si toglie il più interno per primo, ripetendo finché ce n'è.
    const nascosto = /<(div|span|p|ul|figure)\b[^>]*aria-hidden="true"[^>]*>(?:(?!<\1\b)[\s\S])*?<\/\1>/i
    while (nascosto.test(out)) out = out.replace(nascosto, '')
    return out
}

function converti(html, pagina) {
    const pezzi = sfoltisci(html).split(/(<[^>]+>)/)
    let md = ''
    const liste = [] // pila: 'ul' | 'ol' con contatore
    const collegamenti = [] // pila di { href, inizio }
    let riga = null // tabella: celle della riga corrente
    let righeTabella = 0
    let cella = null
    // Vero subito dopo un collegamento, finché non arriva altro testo: due
    // collegamenti di fila («Chiedi un preventivo», «Guarda le piscine») vanno
    // su righe separate invece di fondersi in una.
    let dopoCollegamento = false
    let titoloInVoce = false

    const scrivi = testo => {
        if (cella !== null) cella += testo
        else md += testo
    }
    const acapo = (n = 2) => {
        // Dentro una cella o un collegamento il Markdown non va a capo:
        // titolo e sottotitolo di una scheda cliccabile restano su una riga.
        if (cella !== null) return void (cella += ' ')
        if (collegamenti.length) return void (md += ' ')
        // Appena scritto il segno di una voce d'elenco: il testo resta lì.
        if (/(^|\n)\s*(?:-|\d+\.) $/.test(md)) return
        md = md.replace(/[ \t]+$/, '')
        const finali = /\n*$/.exec(md)[0].length
        if (md && finali < n) md += '\n'.repeat(n - finali)
    }

    for (const pezzo of pezzi) {
        if (!pezzo) continue
        if (pezzo[0] !== '<') {
            const testo = decodifica(pezzo).replace(/\s+/g, ' ')
            if (/\S/.test(testo)) dopoCollegamento = false
            if (/\S/.test(testo) || !/\s$/.test(cella ?? md)) scrivi(testo)
            continue
        }
        const m = /^<(\/?)([a-z0-9]+)/i.exec(pezzo)
        if (!m) continue
        const chiude = m[1] === '/'
        const tag = m[2].toLowerCase()

        if (/^h[1-6]$/.test(tag)) {
            // Un titolo dentro una voce d'elenco (le schede) resta in grassetto
            // sulla riga della voce: «- ## Titolo» non è Markdown leggibile.
            if (!chiude && /(^|\n)\s*(?:-|\d+\.) $/.test(md)) {
                titoloInVoce = true
                scrivi('**')
            } else if (chiude && titoloInVoce) {
                titoloInVoce = false
                md = md.replace(/\s+$/, '')
                scrivi('**')
                acapo()
            } else {
                acapo()
                if (!chiude) scrivi(`${'#'.repeat(Number(tag[1]))} `)
                else acapo()
            }
        } else if (['p', 'section', 'article', 'header', 'aside', 'figure', 'figcaption', 'blockquote', 'dl', 'details', 'summary', 'caption', 'table'].includes(tag)) {
            acapo()
        } else if (tag === 'div' || tag === 'dt' || tag === 'dd') {
            acapo(1)
        } else if (tag === 'br') {
            acapo(1)
        } else if (tag === 'ul' || tag === 'ol') {
            if (chiude) liste.pop()
            else liste.push({ tipo: tag, n: 0 })
            acapo(liste.length && !chiude ? 1 : 2)
        } else if (tag === 'li' && !chiude) {
            acapo(1)
            const lista = liste.at(-1)
            const rientro = '  '.repeat(Math.max(0, liste.length - 1))
            scrivi(lista?.tipo === 'ol' ? `${rientro}${++lista.n}. ` : `${rientro}- `)
        } else if (tag === 'span' && chiude) {
            // Due etichette affiancate («Chiedi un preventivo», «Guarda le
            // piscine») non devono fondersi in una parola sola.
            scrivi(' ')
        } else if (tag === 'strong' || tag === 'b') {
            scrivi('**')
        } else if (tag === 'em' || tag === 'i') {
            scrivi('*')
        } else if (tag === 'a') {
            if (!chiude) {
                if (dopoCollegamento && cella === null && !collegamenti.length) acapo(1)
                collegamenti.push({ href: attributo(pezzo, 'href'), inizio: (cella ?? md).length })
            } else {
                const link = collegamenti.pop()
                if (!link?.href || link.href === '#') {
                    scrivi(' ')
                    continue
                }
                const sorgente = cella ?? md
                const testo = sorgente.slice(link.inizio).replace(/\s+/g, ' ').trim()
                if (!testo) continue
                const sostituto = `${sorgente.slice(0, link.inizio)}[${testo}](${assoluto(link.href, pagina)}) `
                if (cella !== null) cella = sostituto
                else md = sostituto
                dopoCollegamento = true
            }
        } else if (tag === 'table') {
            acapo()
            righeTabella = 0
        } else if (tag === 'tr') {
            if (!chiude) riga = []
            else if (riga) {
                md += `| ${riga.join(' | ')} |\n`
                if (++righeTabella === 1) md += `|${riga.map(() => ' --- ').join('|')}|\n`
                riga = null
            }
        } else if (tag === 'td' || tag === 'th') {
            if (!chiude) cella = ''
            else if (riga && cella !== null) {
                riga.push(cella.replace(/\s+/g, ' ').replace(/\|/g, '\\|').trim())
                cella = null
            }
        } else if (tag === 'img' && !chiude) {
            // Le fotografie non si portano: in Markdown sarebbero solo indirizzi.
        }
    }

    return md
        .split('\n')
        .map(r =>
            r
                .replace(/(\S) {2,}/g, '$1 ')
                .replace(/ +([.,;:!?)])/g, '$1')
                .replace(/\*\* +\*\*/g, ' ')
                .replace(/[ \t]+$/, '')
                .replace(/^ (?=\S)/, ''),
        )
        .join('\n')
        .replace(/\*\*\s*\*\*/g, '')
        .replace(/\n{3,}/g, '\n\n')
        .trim()
}

const daConvertire = ROTTE.filter(r => !r.esclusaDaSitemap)
for (const rotta of daConvertire) {
    const cartella = rotta.percorso === '/' ? DIST : path.join(DIST, rotta.percorso.replace(/^\//, ''))
    const html = await fs.readFile(path.join(cartella, 'index.html'), 'utf8')
    const main = /<main\b[^>]*>([\s\S]*)<\/main>/i.exec(html)
    if (!main) throw new Error(`Nessun <main> in ${rotta.percorso}: il Markdown non avrebbe contenuto.`)
    const titolo = decodifica(/<title>([\s\S]*?)<\/title>/i.exec(html)?.[1] ?? AZIENDA.nome).trim()
    const indirizzo = `${SITE_URL}${rotta.percorso === '/' ? '/' : rotta.percorso}`
    const corpo = converti(main[1], indirizzo)
    const testo = `---
title: ${JSON.stringify(titolo)}
url: ${indirizzo}
---

${corpo}

---
${SINTESI}

Telefono e WhatsApp ${AZIENDA.telefono}, ${AZIENDA.email}. Scheda completa: ${SITE_URL}/llms.txt
`
    await fs.writeFile(path.join(cartella, 'index.md'), testo)
}
console.log(`✓ Markdown (${daConvertire.length} pagine)`)
