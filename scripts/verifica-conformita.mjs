/**
 * Verifica di conformità alle direttive del dipartimento marketing
 * Piscine Rocks Design. Va eseguita sul sito compilato:
 *
 *   npm run build && npm run verifica
 *
 * Controlla che:
 *  1. il logo «Concessionario Autorizzato Piscine Rocks Design» sia presente
 *     nella fascia superiore di ogni pagina e linki al sito ufficiale;
 *  2. la dicitura «piscina naturale» non compaia mai da sola (la direttiva
 *     chiede di puntare esclusivamente sul nome «Piscine Rocks Design»);
 *  3. il sito non serva i file sorgente non filigranati né il catalogo,
 *     che contiene immagini delle fasi di costruzione;
 *  4. ogni fotografia pubblicata provenga dalla whitelist e porti la
 *     filigrana «Piscine Rocks Design»;
 *  5. ogni pagina indicizzabile dichiari la zona di riferimento (SEO locale);
 *  6. non compaiano frasi riprese alla lettera dal catalogo o dal sito della
 *     casa madre. Oltre alla questione dei diritti, testi identici a quelli
 *     di piscinerocksdesign.com o di un altro concessionario si penalizzano
 *     a vicenda nei motori di ricerca: il testo va scritto, non copiato.
 */
import fs from 'fs/promises'
import path from 'path'
import { PHOTOS } from './media.config.mjs'
import { ROCKS_DESIGN, AZIENDA, ANTEPRIMA, INDIRIZZO_DICHIARATO, PROVINCE, PREZZO } from '../src/data/site.js'
import { ROTTE } from './rotte.mjs'
import { FRASI_DELLA_CASA_MADRE } from './frasi-casa-madre.mjs'
import { verificaGuida } from './verifica-guida.mjs'

/** Nomi di file ammessi in `/media/` (senza larghezza ed estensione). */
const NOMI_AMMESSI = new Set(PHOTOS.flatMap(p => (p.verticale ? [p.slug, `${p.slug}-verticale`] : [p.slug])))

const DIST = path.resolve('./dist')

const errori = []
const avvisi = []

/*
 * 0. Gli articoli della guida, controllati sui loro dati prima che sul
 * compilato: le regole che qui sotto non si possono vedere — il testo
 * inglese, che non è nell'HTML statico, le affermazioni false, le cifre senza
 * fonte — stanno in scripts/verifica-guida.mjs.
 */
{
    const guida = await verificaGuida()
    errori.push(...guida.errori)
    avvisi.push(...guida.avvisi)
}

/** Pagine legali e 404: fuori dai controlli SEO, non sono contenuto. */
const paginaDiServizio = rel => /^(privacy|cookie-policy|404)[/.]/.test(rel)

async function paginePubblicate(dir = DIST, trovate = []) {
    for (const voce of await fs.readdir(dir, { withFileTypes: true })) {
        const completo = path.join(dir, voce.name)
        if (voce.isDirectory()) await paginePubblicate(completo, trovate)
        else if (voce.name.endsWith('.html')) trovate.push(completo)
    }
    return trovate
}

const pagine = await paginePubblicate()
if (pagine.length === 0) errori.push('Nessuna pagina in dist/: eseguire prima `npm run build`.')

for (const file of pagine) {
    const rel = path.relative(DIST, file)
    const html = await fs.readFile(file, 'utf8')
    const testa = html.slice(0, html.indexOf('</header>') + 9)

    // 1. logo concessionario nella fascia superiore, con link ufficiale
    if (!testa.includes('/brand/rocks-design-logo.png')) {
        errori.push(`${rel}: manca il logo Piscine Rocks Design nella fascia superiore.`)
    }
    if (!testa.includes(ROCKS_DESIGN.sito)) {
        errori.push(`${rel}: il logo concessionario non linka a ${ROCKS_DESIGN.sito}.`)
    }
    if (!html.includes('Concessionario') && !html.includes('concessionario')) {
        errori.push(`${rel}: non è dichiarato il ruolo di concessionario autorizzato.`)
    }

    // 2. «piscina naturale» mai da sola
    const testoVisibile = html.replace(/<[^>]+>/g, ' ')
    for (const trovato of testoVisibile.matchAll(/piscin[ae]\s+natural[ei]/gi)) {
        const seguito = testoVisibile.slice(trovato.index, trovato.index + 120)
        if (!/Rocks\s+Design/i.test(seguito)) {
            errori.push(`${rel}: «${trovato[0]}» non è seguito da «Piscine Rocks Design».`)
        } else {
            avvisi.push(`${rel}: presente «${trovato[0]}»; la direttiva suggerisce di usare solo «Piscine Rocks Design».`)
        }
    }

    // 3. nessun riferimento ai sorgenti non filigranati o al catalogo
    for (const vietato of ['media-sources', '/foto/', '/catalogo/', '/optimized/']) {
        if (html.includes(vietato)) {
            errori.push(`${rel}: riferimento a materiale non pubblicabile (${vietato}).`)
        }
    }

    // 4. immagini solo dalla whitelist: lo slug di ogni foto, più
    //    «<slug>-verticale» per chi ha dichiarato il ritaglio verticale
    for (const trovato of html.matchAll(/\/media\/([a-z0-9-]+)-\d+\.(webp|jpg)/g)) {
        if (!NOMI_AMMESSI.has(trovato[1])) {
            errori.push(`${rel}: immagine fuori whitelist (${trovato[1]}).`)
        }
    }

    // 6. nessuna frase ripresa dai materiali della casa madre
    const minuscolo = testoVisibile.toLowerCase()
    for (const frase of FRASI_DELLA_CASA_MADRE) {
        if (minuscolo.includes(frase.toLowerCase())) {
            errori.push(`${rel}: frase ripresa dai materiali della casa madre («${frase}»): riscriverla.`)
        }
    }

    // 6b. il credito foto/video dice solo «Piscine Rocks Design»: mai una
    //     regione o una città (Sergio, 22/10/2026).
    const regione = testoVisibile.match(/\blombard(?:ia|y)\b|\bvarese\b|\bnelle\s+marche\b/i)
    if (regione) {
        errori.push(`${rel}: «${regione[0]}» nel testo: il credito foto è solo «Piscine Rocks Design», senza regione né città.`)
    }

    // 6c. il sopralluogo si scrive solo «sopralluogo sul terreno, senza
    //     impegno»: mai «gratuito», «gratis», «a nostre spese» o «free»
    //     (Sergio, 5 e 9 nov 2026).
    const gratis = testoVisibile.match(/\bgratuit[oaie]\b|\bgratis\b|a nostre spese|non costa nulla|free of charge|\bfor free\b|\bis free\b|costs you nothing/i)
    if (gratis) {
        errori.push(`${rel}: «${gratis[0]}» nel testo: il sopralluogo si scrive solo «sopralluogo sul terreno, senza impegno».`)
    }

    // 7. Un'anteprima non deve mai uscire indicizzabile.
    // Il difetto si è già verificato: l'hosting compila il progetto da sé,
    // senza VITE_SITE_URL, e il sito si dichiarava di produzione. Da qui in
    // poi una build del genere non passa la verifica, quindi non va online.
    if (ANTEPRIMA && !paginaDiServizio(rel) && !/name="robots"[^>]*noindex/i.test(html)) {
        const causa = INDIRIZZO_DICHIARATO
            ? `il sito dichiara di essere servito da ${INDIRIZZO_DICHIARATO}, che non è il dominio definitivo`
            : 'VITE_SITE_URL non è impostata, quindi questa build non è di produzione'
        errori.push(`${rel}: ${causa}, ma la pagina non dichiara noindex.`)
    }

    // 5. SEO locale: la zona va citata in ogni pagina di contenuto.
    // Si escludono per percorso le pagine legali e il 404: l'anteprima è
    // interamente noindex, quindi il meta tag non è più un criterio utile.
    if (!paginaDiServizio(rel) && !new RegExp(AZIENDA.zona, 'i').test(html)) {
        errori.push(`${rel}: la zona di riferimento (${AZIENDA.zona}) non è citata.`)
    }

    // 8. <title> e description dentro i limiti che Google mostra per intero:
    // 60 e 150 caratteri. Oltre, il risultato esce troncato con i puntini e
    // la parte che restava fuori — spesso il nome dell'impresa — non si legge.
    // Si misura con `.length`, come fa il browser.
    const titolo = (html.match(/<title>([^<]*)<\/title>/i) ?? [])[1] ?? ''
    const descrizione = (html.match(/<meta\s+name="description"\s+content="([^"]*)"/i) ?? [])[1] ?? ''
    if (!titolo) errori.push(`${rel}: manca il <title>.`)
    else if (titolo.length > 60) errori.push(`${rel}: <title> di ${titolo.length} caratteri, il massimo è 60.`)
    if (!descrizione) errori.push(`${rel}: manca la meta description.`)
    else if (descrizione.length > 150) errori.push(`${rel}: description di ${descrizione.length} caratteri, il massimo è 150.`)

    // 9. Gli indirizzi dichiarati devono essere URL, non testo.
    // Una VITE_SITE_URL corrotta è arrivata in produzione senza far rumore:
    // conteneva l'intera riga di istruzioni, e siccome *conteneva* un URL
    // plausibile la build è passata. Ogni canonical e ogni og:url portavano
    // quella stringa. Ora un valore del genere fa fallire la verifica.
    for (const attributo of ['canonical', 'og:url', 'og:image', 'twitter:image']) {
        const espressione =
            attributo === 'canonical'
                ? /<link[^>]+rel="canonical"[^>]+href="([^"]*)"/gi
                : new RegExp(`<meta[^>]+(?:property|name)="${attributo}"[^>]+content="([^"]*)"`, 'gi')
        for (const trovato of html.matchAll(espressione)) {
            const valore = trovato[1]
            if (!/^https?:\/\/[^\s"'<>]+$/.test(valore)) {
                errori.push(`${rel}: ${attributo} non è un URL assoluto ben formato («${valore}»).`)
            }
        }
    }
}

// 9-bis. Stesso controllo sulla sitemap: è il file che i motori leggono per
// primo, e un <loc> malformato invalida l'intera voce.
//
// 9-ter. Sitemap e `noindex` devono dire la stessa cosa. Una pagina che si
// dichiara `noindex, follow` (le note legali, /grazie, il 404) non deve stare
// nella sitemap, e ogni pagina indicizzabile deve starci: è la regola con cui
// privacy e cookie policy sono tenute fuori di proposito (vedi rotte.mjs).
// In anteprima tutto esce `noindex, nofollow`: quel caso non conta.
try {
    const sitemap = await fs.readFile(path.join(DIST, 'sitemap.xml'), 'utf8')
    const inSitemap = new Set()
    for (const trovato of sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)) {
        if (!/^https?:\/\/[^\s]+$/.test(trovato[1])) {
            errori.push(`sitemap.xml: <loc> malformato («${trovato[1]}»).`)
            continue
        }
        const percorso = new URL(trovato[1]).pathname.replace(/\/$/, '') || '/'
        inSitemap.add(percorso)
    }
    for (const file of pagine) {
        const rel = path.relative(DIST, file)
        if (rel === '404.html') continue // copia di 404/index.html per Apache
        const percorso = '/' + rel.replace(/\/?index\.html$/, '')
        const html = await fs.readFile(file, 'utf8')
        const esclusaDiProposito = /name="robots"[^>]*content="noindex, follow"/i.test(html)
        if (esclusaDiProposito && inSitemap.has(percorso)) {
            errori.push(`sitemap.xml elenca ${percorso}, che si dichiara noindex: una delle due va cambiata.`)
        }
        if (!esclusaDiProposito && !ANTEPRIMA && !inSitemap.has(percorso)) {
            errori.push(`${percorso} è indicizzabile ma manca dalla sitemap.`)
        }
    }
} catch {
    errori.push('sitemap.xml assente in dist/.')
}

/*
 * 9. In produzione il modulo deve poter consegnare.
 *
 * Il guasto contro cui esiste questo controllo è silenzioso, ed è il peggiore
 * di tutti: se la chiave del servizio manca, il compilatore elimina il ramo e
 * il modulo torna ad aprire il programma di posta del visitatore. Nessun
 * errore, nessuna pagina rotta — solo richieste che smettono di arrivare,
 * senza che nessuno se ne accorga per settimane.
 *
 * Basta poco per provocarlo: una `VITE_WEB3FORMS_KEY` **vuota** fra le
 * variabili del pannello vince sul file versionato, ed è un errore che si fa
 * incollando una riga di troppo. Verificato.
 *
 * Non si cerca la chiave — cambierebbe a ogni rotazione — ma l'indirizzo del
 * servizio: se il ramo è stato eliminato, dal bundle sparisce anche quello.
 * Solo in produzione: in anteprima e in locale il ripiego è legittimo.
 */
if (!ANTEPRIMA) {
    const assets = path.join(DIST, 'assets')
    let consegna = false
    try {
        for (const file of await fs.readdir(assets)) {
            if (!file.endsWith('.js')) continue
            if ((await fs.readFile(path.join(assets, file), 'utf8')).includes('api.web3forms.com')) {
                consegna = true
                break
            }
        }
    } catch {
        errori.push('Cartella dist/assets assente: build incompleta.')
    }
    if (!consegna) {
        errori.push(
            'Il modulo non consegna: nel bundle non c\'è il servizio di invio. ' +
                'Manca VITE_WEB3FORMS_KEY, oppure è stata impostata vuota nel pannello ' +
                '(una variabile vuota vince sul file .env.production).',
        )
    }

    /*
     * 9-bis. Il Consent Mode deve essere nel bundle.
     *
     * Stessa famiglia di guasto del controllo qui sopra, e stessa invisibilità.
     * Se qualcuno riordina `caricaTag()` o rimuove il consenso predefinito, il
     * tag continua a funzionare: nessuna pagina si rompe, nessun errore in
     * console. Cambia solo che Google smette di ricevere i segnali anonimi di
     * chi rifiuta — cioè circa due visite su tre — e l'offerta automatica torna
     * al buio. Nessuno se ne accorgerebbe per settimane.
     *
     * Si cercano due stringhe che esistono solo se il consenso predefinito è
     * stato dichiarato: `ad_storage` e `wait_for_update`. Non gli ID, che
     * cambiano, e non l'ordine delle righe, che da qui non si vede: per
     * l'ordine serve un browser, e lo prova il collaudo con Chromium.
     */
    let consenso = false
    try {
        for (const file of await fs.readdir(assets)) {
            if (!file.endsWith('.js')) continue
            const codice = await fs.readFile(path.join(assets, file), 'utf8')
            if (codice.includes('ad_storage') && codice.includes('wait_for_update')) {
                consenso = true
                break
            }
        }
    } catch {
        /* l'assenza di dist/assets è già segnalata qui sopra */
    }
    if (!consenso) {
        errori.push(
            'Consent Mode assente dal bundle: mancano «ad_storage» e/o «wait_for_update». ' +
                'Senza il consenso predefinito Google non riceve i segnali anonimi di chi ' +
                'rifiuta, e l\'offerta automatica di Ads resta senza dati. ' +
                'Vedi src/components/BannerCookie.jsx.',
        )
    }
}

// 10. Le vecchie pagine provinciali devono rispondere 301, non 404.
// L'hosting statico legge solo il .htaccess, dove l'elenco è scritto a mano:
// una provincia aggiunta a PROVINCE e dimenticata lì perderebbe il redirect.
try {
    const htaccess = await fs.readFile(path.join(DIST, '.htaccess'), 'utf8')
    const regola = htaccess.match(/RewriteRule \^piscine-rocks-design\/\(([a-z|]+)\)/)
    const elencate = new Set(regola ? regola[1].split('|') : [])
    const mancanti = PROVINCE.filter(p => !elencate.has(p.slug)).map(p => p.slug)
    if (!regola) errori.push('.htaccess: manca il redirect 301 delle vecchie pagine provinciali.')
    else if (mancanti.length) errori.push(`.htaccess: province senza redirect 301: ${mancanti.join(', ')}.`)
    // /showroom non esiste più: 301 verso /galleria, e nessuna pagina rimasta.
    if (!/RewriteRule \^showroom\S* \/galleria \[R=301/.test(htaccess)) {
        errori.push('.htaccess: manca il redirect 301 da /showroom a /galleria.')
    }
    try {
        await fs.access(path.join(DIST, 'showroom', 'index.html'))
        errori.push('dist/showroom/ esiste ancora: la pagina è stata tolta e va solo ridiretta.')
    } catch { /* assente, come deve */ }
    for (const p of PROVINCE) {
        try {
            await fs.access(path.join(DIST, 'piscine-rocks-design', p.slug, 'index.html'))
            errori.push(`dist/piscine-rocks-design/${p.slug}/ esiste ancora: la pagina vecchia oscurerebbe il redirect.`)
        } catch { /* assente, come deve */ }
    }
} catch {
    errori.push('.htaccess assente in dist/.')
}

// 10-bis. Palermo e Trapani non sono province servite (decisione di Sergio,
// ribadita il 9 dicembre 2026): non devono comparire in nessun file
// pubblicato — pagine, JS, llms.txt, Markdown, sitemap. Erano rimaste per
// mesi dopo la decisione; questo controllo impedisce che tornino.
{
    const escluse = /palermo|trapani/i
    // Stessa regola in CLAUDE.md: mai «tutta la Sicilia», «tutta l'isola»,
    // «nove province» (Luna non copre tutta l'isola).
    const frasi = /tutta (?:la )?sicilia|tutta l['’]isola|nove province|nine provinces/i
    async function cammina(dir) {
        for (const voce of await fs.readdir(dir, { withFileTypes: true })) {
            const pieno = path.join(dir, voce.name)
            if (voce.isDirectory()) await cammina(pieno)
            // .htaccess resta fuori: contiene di proposito i 301 dai vecchi
            // indirizzi /piscine-rocks-design/palermo e /trapani alla pagina
            // Sicilia, che non sono testo per chi visita il sito.
            else if (/\.(html|js|txt|md|xml|json|webmanifest)$/.test(voce.name)) {
                const testo = await fs.readFile(pieno, 'utf8')
                const m = testo.match(escluse)
                if (m) errori.push(`${path.relative(DIST, pieno)}: compare «${m[0]}», provincia non servita.`)
                const f = testo.match(frasi)
                if (f) errori.push(`${path.relative(DIST, pieno)}: compare «${f[0]}», ma Luna lavora in sette province, non in tutta l'isola.`)
            }
        }
    }
    await cammina(DIST)
}

// 11. Le precariche della foto d'apertura devono combaciare con la foto.
// Se un domani cambia lo srcset in Foto.jsx e non in prerender.mjs, il
// browser scaricherebbe la precarica E poi l'immagine vera: il doppio dei
// byte proprio sull'LCP. Si controlla che ogni srcset precaricato compaia
// identico nel <body>, e che non ci siano due precariche senza media
// complementari.
for (const rotta of ROTTE.filter(r => r.fotoApertura)) {
    const file = rotta.percorso === '/' ? 'index.html' : path.join(rotta.percorso.slice(1), 'index.html')
    let html = ''
    try {
        html = await fs.readFile(path.join(DIST, file), 'utf8')
    } catch {
        errori.push(`${file}: pagina assente, non si possono controllare le precariche.`)
        continue
    }
    const testa = html.slice(0, html.indexOf('</head>'))
    const corpo = html.slice(html.indexOf('</head>'))
    const precariche = [...testa.matchAll(/<link rel="preload" as="image"[^>]*>/g)].map(([tag]) => [
        tag,
        (tag.match(/ media="([^"]*)"/) ?? [])[1],
        (tag.match(/ imagesrcset="([^"]*)"/) ?? [])[1] ?? '',
    ])
    if (precariche.length === 0) errori.push(`${file}: manca la precarica della foto d'apertura (${rotta.fotoApertura}).`)
    for (const [, , srcset] of precariche) {
        if (!corpo.includes(`srcSet="${srcset}"`)) {
            errori.push(`${file}: la precarica «${srcset.slice(0, 60)}…» non corrisponde a nessuna immagine della pagina.`)
        }
    }
    if (precariche.length > 1 && precariche.some(([, media]) => !media)) {
        errori.push(`${file}: più precariche della stessa foto senza media: il telefono le scaricherebbe tutte.`)
    }
}

// 4-bis. la filigrana è impressa da prepare-media.mjs su ogni foto di piscina
const senzaFiligrana = PHOTOS.filter(p => p.noWatermark && !p.tags.includes('materiali'))
if (senzaFiligrana.length > 0) {
    errori.push(`Foto di piscina senza filigrana nella whitelist: ${senzaFiligrana.map(p => p.slug).join(', ')}.`)
}

/*
 * 10. Il prezzo pubblicato è UNO.
 *
 * `PREZZO` in src/data/site.js è la fonte unica, ma la cifra compare in frasi
 * scritte a mano su quattro pagine e in `llms.txt`: la prossima persona che
 * aggiunge un testo la ricopierà, e il giorno che il prezzo cambia una pagina
 * resterà indietro. Un prezzo sbagliato su una pagina è peggio di nessun
 * prezzo, e non si vede: la pagina funziona, è solo falsa.
 *
 * Si cercano nel testo visibile tutte le cifre in euro al metro quadro e si
 * pretende che siano quella dichiarata. Non si controlla che il prezzo ci sia
 * — su /privacy non deve esserci — ma che non ce ne sia uno diverso.
 */
{
    /*
     * Si confrontano NUMERI, non stringhe formattate. `Intl.NumberFormat` qui
     * non è affidabile: su un Node con dati ICU ridotti `format(1250)` per
     * it-IT restituisce «1250» invece di «1.250», e la guardia segnalerebbe
     * come difforme la cifra giusta — provato. Togliendo i separatori il
     * confronto non dipende più dalla localizzazione del runtime.
     */
    const soloCifre = t => Number(String(t).replace(/[^\d]/g, ''))
    for (const file of pagine) {
        const rel = path.relative(DIST, file)
        const testo = (await fs.readFile(file, 'utf8')).replace(/<[^>]+>/g, ' ')
        for (const t of testo.matchAll(/([\d.,]{3,9})\s*€\s*(?:al|\/)\s*m(?:etro)?\s*(?:quadrat[oi])?\s*²?/gi)) {
            if (soloCifre(t[1]) === PREZZO.daMq) continue
            errori.push(
                `${rel}: prezzo al metro quadro difforme — «${t[0].trim()}» invece di ${PREZZO.daMq} €. ` +
                    'La cifra si cambia in src/data/site.js (PREZZO), non nelle pagine.',
            )
        }
    }
}

for (const a of avvisi) console.log('⚠︎ ', a)
if (errori.length > 0) {
    console.error(`\n✗ ${errori.length} problemi di conformità:\n`)
    for (const e of errori) console.error('  •', e)
    process.exit(1)
}
console.log(`\n✓ ${pagine.length} pagine conformi alle direttive Piscine Rocks Design.`)
