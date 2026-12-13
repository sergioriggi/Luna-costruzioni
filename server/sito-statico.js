/**
 * Servizio del sito compilato.
 *
 * È la traduzione di `public/.htaccess`, che resta nel repository come
 * riferimento (e per un eventuale ritorno all'hosting statico): le due
 * implementazioni vanno tenute allineate.
 *
 * Differenza sostanziale rispetto ad Apache: là il sito compilato conviveva
 * nella stessa cartella del codice sorgente, e `media-sources/`, `src/` e i
 * file di configurazione erano resi irraggiungibili da una lista di percorsi
 * da ricordarsi di aggiornare. Qui si serve **solo** la cartella del sito
 * compilato: quel materiale non è protetto da una regola, è fuori dalla radice
 * servita. Sparisce l'intera classe di errore «ho aggiunto una cartella e ho
 * dimenticato di negarla».
 */
import fs from 'node:fs'
import path from 'node:path'
import express from 'express'
import compression from 'compression'
import { PROVINCE } from '../src/data/site.js'

/** Risorse per gli agenti (RFC 8288), come l'header `Link` del .htaccess. */
const LINK_AGENTI = [
    '</llms.txt>; rel=describedby',
    '</.well-known/mcp/server-card.json>; rel=service-desc',
].join(', ')

const ANNO = 31536000
const MESE = 2592000

/** Cache come nel .htaccess: per estensione, non per percorso. */
function intestazioniDiCache(res, file) {
    const estensione = path.extname(file).toLowerCase()
    if (estensione === '.html' || estensione === '.md') {
        // L'HTML va sempre riconvalidato, altrimenti gli aggiornamenti non si vedono
        res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate')
        // Stesso indirizzo, HTML o Markdown secondo `Accept`.
        res.append('Vary', 'Accept')
        if (estensione === '.html') res.setHeader('Link', LINK_AGENTI)
    } else if (['.js', '.mjs', '.css', '.woff2'].includes(estensione)) {
        // Gli asset compilati portano l'hash nel nome: non cambiano mai
        res.setHeader('Cache-Control', `public, max-age=${ANNO}, immutable`)
    } else if (['.webp', '.jpg', '.jpeg', '.png', '.svg', '.avif'].includes(estensione)) {
        res.setHeader('Cache-Control', `public, max-age=${MESE}`)
    } else {
        res.setHeader('Cache-Control', `public, max-age=${MESE}`)
    }
}

/**
 * Elenco delle rotte pre-renderizzate, calcolato una volta all'avvio.
 *
 * Si preferisce alla verifica su disco a ogni richiesta per due motivi: evita
 * un accesso al filesystem per ogni navigazione, e rende impossibile servire
 * un `index.html` che la build non ha prodotto. Conseguenza da conoscere: dopo
 * una ricompilazione il processo va riavviato (l'hosting lo fa da sé a fine
 * deploy; in locale no).
 */
function rotteConIndice(radice) {
    const trovate = new Set()
    const scandisci = (cartella, prefisso) => {
        for (const voce of fs.readdirSync(cartella, { withFileTypes: true })) {
            if (!voce.isDirectory() || voce.name.startsWith('.')) continue
            const completa = path.join(cartella, voce.name)
            const rotta = `${prefisso}/${voce.name}`
            if (fs.existsSync(path.join(completa, 'index.html'))) trovate.add(rotta)
            scandisci(completa, rotta)
        }
    }
    scandisci(radice, '')
    return trovate
}

export function montaSito(app, { cartellaSito, politicaContenuti }) {
    const radice = path.resolve(cartellaSito)

    // Un'app che risponde solo 404 sembra un dominio rotto: meglio non partire
    // affatto, così la causa finisce nel log del pannello.
    if (!fs.existsSync(path.join(radice, 'index.html'))) {
        throw new Error(
            `Sito compilato assente in ${radice}. Eseguire \`npm run build\` prima di avviare il server.`,
        )
    }

    const rotte = rotteConIndice(radice)
    const conMarkdown = new Set(
        ['/', ...rotte].filter(r => fs.existsSync(path.join(radice, r === '/' ? '' : r, 'index.md'))),
    )
    const paginaNonTrovata = fs.existsSync(path.join(radice, '404.html'))
        ? fs.readFileSync(path.join(radice, '404.html'))
        : Buffer.from('<!doctype html><title>Pagina non trovata</title><h1>Pagina non trovata</h1>')

    app.disable('x-powered-by')

    // Intestazioni di sicurezza su ogni risposta: statica, API e 404.
    app.use((_req, res, avanti) => {
        res.setHeader('X-Content-Type-Options', 'nosniff')
        res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
        res.setHeader('Content-Security-Policy', politicaContenuti)
        res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains')
        avanti()
    })

    app.use(compression({ threshold: 1024 }))

    /**
     * Un solo host, come la prima regola del .htaccess.
     *
     * Questo file è la traduzione riga per riga di `public/.htaccess` per
     * quando il sito gira come applicazione Node: se una regola sta solo in
     * uno dei due, le due modalità di hosting si comportano diversamente e il
     * difetto si scopre cambiando modalità, cioè nel momento peggiore.
     *
     * Dietro un proxy l'host vero sta in `x-forwarded-host`, non in `host`.
     * Il protocollo non si tocca, per la stessa ragione scritta nel .htaccess:
     * il ciclo è impossibile perché la condizione cade appena l'host è quello
     * giusto.
     */
    const HOST_CANONICO = 'www.lunacostruzioni.it'
    app.use((req, res, avanti) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') return avanti()
        const host = (req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim().toLowerCase()
        // Senza intestazione host non si inventa una destinazione.
        if (!host || host === HOST_CANONICO) return avanti()
        // In locale (localhost, 127.0.0.1, porte di sviluppo) non si reindirizza.
        if (/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host)) return avanti()
        res.setHeader('Cache-Control', 'public, max-age=86400')
        return res.redirect(301, `https://${HOST_CANONICO}${req.originalUrl}`)
    })

    /**
     * Le pagine provinciali di prima: 301 verso la loro sezione della
     * pagina Sicilia. Palermo e Trapani non sono più servite (26/10/2026):
     * i loro vecchi indirizzi vanno alla pagina Sicilia senza ancora. Stessa regola del `RewriteRule … [R=301,NE]` nel
     * .htaccess; qui l'elenco viene da `PROVINCE`, quindi non può divergere.
     */
    const vecchieProvince = new Set(PROVINCE.map(p => p.slug))
    app.use((req, res, avanti) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') return avanti()
        // La pagina della piscina espositiva non c'è più: stessa regola del .htaccess.
        if (/^\/showroom(?:\/|\/index\.html)?$/.test(req.path)) {
            res.setHeader('Cache-Control', 'public, max-age=86400')
            return res.redirect(301, '/galleria')
        }
        const m = /^\/piscine-rocks-design\/([a-z]+)(?:\/|\/index\.html)?$/.exec(req.path)
        if (!m) return avanti()
        if (m[1] === 'palermo' || m[1] === 'trapani') {
            res.setHeader('Cache-Control', 'public, max-age=86400')
            return res.redirect(301, '/piscine-rocks-design/sicilia')
        }
        if (!vecchieProvince.has(m[1])) return avanti()
        res.setHeader('Cache-Control', 'public, max-age=86400')
        return res.redirect(301, `/piscine-rocks-design/sicilia#${m[1]}`)
    })

    /**
     * URL puliti: `/galleria` serve `dist/galleria/index.html` **senza
     * redirect**, come faceva `DirectorySlash Off` più la RewriteRule.
     * L'indirizzo deve restare quello dichiarato nel canonical della pagina.
     *
     * Si riscrive soltanto `req.url`: la risoluzione su disco resta a
     * `express.static`, che rifiuta già i `..`. Non si costruisce mai un
     * percorso a mano.
     */
    app.use((req, _res, avanti) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') return avanti()
        let percorso
        try {
            percorso = decodeURIComponent(req.path)
        } catch {
            return avanti() // percorso malformato: lo gestisce il 404 finale
        }
        if (path.extname(percorso)) return avanti()
        const senzaBarra = percorso.endsWith('/') ? percorso.slice(0, -1) : percorso
        // Markdown per gli agenti: come la regola su `Accept` del .htaccess.
        if (/text\/markdown/i.test(req.headers.accept || '') && conMarkdown.has(senzaBarra || '/')) {
            req.url = `${senzaBarra}/index.md${req.url.slice(req.path.length)}`
            return avanti()
        }
        if (percorso === '/') return avanti()
        if (rotte.has(senzaBarra)) {
            req.url = `${senzaBarra}/index.html${req.url.slice(req.path.length)}`
        }
        return avanti()
    })

    // `.well-known/` (MCP Server Card): montata a parte perché lo statico
    // principale ignora le cartelle che cominciano con il punto.
    app.use(
        '/.well-known',
        express.static(path.join(radice, '.well-known'), {
            dotfiles: 'ignore',
            index: false,
            redirect: false,
            setHeaders: intestazioniDiCache,
        }),
    )

    app.use(
        express.static(radice, {
            // Senza questo, `dist/.htaccess` sarebbe scaricabile come /.htaccess
            dotfiles: 'ignore',
            index: 'index.html',
            etag: true,
            lastModified: true,
            redirect: false,
            setHeaders: intestazioniDiCache,
        }),
    )

    return { rotte, paginaNonTrovata }
}

/** Catch-all finale: equivalente di `ErrorDocument 404 /404.html`. */
export function montaNonTrovata(app, paginaNonTrovata) {
    app.use((req, res) => {
        if (req.path.startsWith('/api/')) {
            return res.status(404).json({ ok: false, motivo: 'endpoint-inesistente' })
        }
        res.status(404)
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate')
        res.send(paginaNonTrovata)
    })
}
