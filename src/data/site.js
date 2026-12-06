/**
 * Dati aziendali e costanti di sito.
 * Unica fonte di verità per NAP (Name, Address, Phone), rotte e SEO locale.
 */

/**
 * Anno di compilazione, iniettato da Vite (`define`). Fuori dal bundle — cioè
 * negli script di build che importano questo file direttamente da Node — la
 * costante non esiste, quindi si ripiega sull'anno corrente.
 */
const ANNO_DI_COMPILAZIONE =
    typeof __ANNO_COMPILAZIONE__ !== 'undefined' ? __ANNO_COMPILAZIONE__ : new Date().getFullYear()

/** Dominio definitivo, quello a cui il sito punterà a regime. */
export const DOMINIO_DEFINITIVO = 'https://www.lunacostruzioni.it'

/**
 * Indirizzo pubblico del sito: alimenta canonical, Open Graph e sitemap.
 * Si imposta con VITE_SITE_URL, così l'anteprima su hosting temporaneo
 * dichiara il proprio indirizzo invece di uno che non risponde ancora.
 */
const indirizzoDaAmbiente =
    (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_SITE_URL) ||
    (typeof process !== 'undefined' && process.env && process.env.VITE_SITE_URL) ||
    ''

/**
 * Un indirizzo è accettabile solo se è un URL http(s) pulito.
 *
 * Non è una precauzione teorica: nel pannello dell'hosting `VITE_SITE_URL` è
 * finita a contenere l'intera riga di istruzioni, separatore compreso —
 * «https://…hostingersite.com · VITE_BASE = /». La build non se n'è accorta,
 * perché la stringa *contiene* un URL plausibile, e ha pubblicato quella roba
 * come canonical di ogni pagina e come `<loc>` di tutte le 25 voci della
 * sitemap.
 *
 * Qui si rifiuta tutto ciò che non è esattamente un indirizzo: spazi ovunque,
 * query, frammento, protocollo diverso da http(s). Un valore rifiutato non
 * viene «corretto» né usato a metà — si ignora, e il sito ricade in anteprima,
 * che è l'errore reversibile.
 */
function indirizzoValido(grezzo) {
    const v = String(grezzo ?? '').trim()
    if (!v || /\s/.test(v)) return ''
    let u
    try {
        u = new URL(v)
    } catch {
        return ''
    }
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return ''
    if (u.search || u.hash) return ''
    // Un host senza punto non è un dominio pubblico (vale anche per «localhost»,
    // che non ha senso come indirizzo canonico di un sito pubblicato).
    if (!u.hostname.includes('.')) return ''
    // Si tiene solo schema + host + eventuale sottocartella, senza barra finale.
    return `${u.origin}${u.pathname}`.replace(/\/+$/, '')
}

/**
 * L'indirizzo *dichiarato*, distinto da quello di ripiego. La differenza non è
 * cosmetica: è ciò che permette di distinguere «non è stato configurato» da
 * «è stato configurato con il dominio definitivo».
 */
export const INDIRIZZO_DICHIARATO = indirizzoValido(indirizzoDaAmbiente)

export const SITE_URL = INDIRIZZO_DICHIARATO || DOMINIO_DEFINITIVO

/**
 * Finché il sito vive su un indirizzo provvisorio è un'anteprima: va tenuto
 * fuori dai motori di ricerca, altrimenti l'indirizzo temporaneo finisce
 * indicizzato e poi compete con il dominio vero.
 *
 * ATTENZIONE AL VERSO. Il sito è considerato di produzione **solo** se
 * VITE_SITE_URL è stata dichiarata e vale esattamente il dominio definitivo.
 * Se la variabile manca, si assume l'anteprima.
 *
 * Prima era il contrario, e il difetto si è visto in produzione: Hostinger
 * compila il progetto da sé, senza quella variabile, e il sito ripiegava sul
 * dominio definitivo — quindi si dichiarava sito vero, usciva senza `noindex`
 * e metteva come canonical un dominio che non rispondeva ancora.
 *
 * Una configurazione mancante non può significare «sono il sito di produzione».
 * Nel dubbio, il sito sta fuori dai motori di ricerca: è l'errore reversibile.
 */
export const ANTEPRIMA = INDIRIZZO_DICHIARATO !== DOMINIO_DEFINITIVO

/**
 * Dati societari come risultano dalla visura camerale (CCIAA Caltanissetta,
 * documento T 449148583).
 *
 * ATTENZIONE ALLA DATA: la visura è stata estratta il 14/09/2021. Tutto ciò
 * che segue è autorevole a quella data, ma capitale sociale, sede e oggetto
 * sociale possono essere cambiati da allora. Prima di usarli per la verifica
 * aziendale su Google Ads o su Meta serve una visura recente.
 *
 * La forma giuridica è **S.r.l.s.**, non «srl»: il sito la sbagliava ovunque.
 */
export const AZIENDA = {
    nome: 'Luna Costruzioni S.r.l.s.',
    /** Ragione sociale per esteso, per le note legali. */
    ragioneSociale: 'LUNA COSTRUZIONI SOCIETÀ A RESPONSABILITÀ LIMITATA SEMPLIFICATA',
    nomeBreve: 'Luna Costruzioni',
    /** Che cosa fa l'azienda: viene prima del marchio del prodotto. */
    attivita: 'Piscine e opere in pietra in Sicilia',
    /*
     * Il ruolo comprende già la regione, ed è la formula di PR #26: mai
     * «Concessionario Autorizzato … per la Sicilia», che suona come esclusiva.
     * Chi lo usa NON aggiunge «per la ${zona}» dopo.
     */
    ruolo: 'uno dei due concessionari autorizzati Piscine Rocks Design in Sicilia',
    ruoloEn: 'one of the two authorised Piscine Rocks Design dealers in Sicily',
    zona: 'Sicilia',
    referente: 'Luciano Naro',
    telefono: '+39 340 490 0710',
    telefonoRaw: '+393404900710',
    whatsapp: '393404900710',
    email: 'info@lunacostruzioni.it',

    /** Partita IVA, codice fiscale e numero di iscrizione coincidono. */
    piva: '02078730856',
    rea: 'CL-118312',
    pec: 'lunacostruzioni.srls@pec.it',
    capitaleSociale: '2.000,00 €',
    capitaleVersato: true,

    /**
     * Sede legale. La pubblicazione è un obbligo di legge (art. 2250 c.c.),
     * non una scelta di marketing: una società deve indicare sul proprio sito
     * sede, ufficio del registro, numero REA e capitale sociale.
     *
     * CHIARITO: Via Speranza 42 è l'abitazione di Luciano. L'indirizzo resta
     * quindi dove la legge lo vuole — le note legali in fondo alla pagina —
     * e sparisce da tutto il resto: non compare come `streetAddress` nello
     * schema LocalBusiness (vedi il commento in `src/components/Seo.jsx`) e
     * nessuna pagina invita più a passare «in sede». Né il sito propone visite
     * altrove: dal 30/09/2026 non si invita più a vedere piscine della casa
     * madre.
     */
    sede: {
        via: 'Via Speranza 42',
        cap: '93017',
        comune: 'San Cataldo',
        siglaProvincia: 'CL',
    },

    /** Data dell'atto costitutivo; l'attività è iniziata il 10/02/2021. */
    fondazione: '2021-02-02',
    annoFondazione: 2021,

    provinciaSede: 'Caltanissetta',
    /** La regione resta separata: `zona` alimenta il controllo di SEO locale. */
    regione: 'Sicilia',
    /**
     * Anno del copyright.
     *
     * Non si usa `new Date()` a runtime: il markup pre-renderizzato e quello
     * idratato devono coincidere, e a cavallo di capodanno differirebbero.
     * Prima era una costante scritta a mano, che andava ricordata ogni anno;
     * ora la inietta Vite in fase di compilazione (`define` in vite.config.js),
     * quindi è l'anno della pubblicazione ed è identica ovunque.
     */
    annoRiferimento: ANNO_DI_COMPILAZIONE,
}

/** Sito ufficiale della casa madre: il logo concessionario deve linkare qui. */
export const ROCKS_DESIGN = {
    nome: 'Piscine Rocks Design',
    sito: 'https://www.piscinerocksdesign.com',
    instagram: 'https://www.instagram.com/piscinerocksdesign',
    tag: '@piscinerocksdesign',
    email: 'info@rocksgardens.it',
}

/**
 * Profili social **di Luna Costruzioni**.
 *
 * Fino all'11 settembre 2026 questa costante elencava Facebook e Instagram
 * della casa madre. Non l'aveva ancora cablata nessun componente, quindi il
 * danno non si vedeva, ma era la stessa falsità d'identità tolta da `sameAs`:
 * i profili del produttore presentati come i nostri.
 *
 * Qui vanno solo profili che appartengono a Luna. Quelli di Piscine Rocks
 * Design stanno in `ROCKS_DESIGN`, dove il ruolo è dichiarato per quello che è.
 */
/**
 * Prezzo di partenza, confermato per iscritto da Luciano Naro e approvato da
 * Sergio il 5 ottobre 2026.
 *
 * PERCHÉ STA QUI E NON NELLE PAGINE. La cifra serve su /quanto-costa, nella FAQ
 * globale, sulla pagina Sicilia e in `llms.txt`: quattro posti. Scritta a mano
 * quattro volte, al primo aggiornamento tre restano indietro — e un prezzo
 * sbagliato su una pagina è peggio di nessun prezzo. Da qui si cambia una volta.
 * `scripts/verifica-conformita.mjs` controlla che nel compilato non compaia una
 * cifra diversa da questa, cioè che nessuno l'abbia ricopiata a mano.
 *
 * `+ IVA` fa parte della stringa e non si separa: la direttiva è che
 * l'esclusione stia ACCANTO alla cifra, non in un asterisco in fondo.
 *
 * Il prezzo al metro quadro SCENDE al crescere della vasca, quindi è un minimo,
 * non una tariffa. Chi scrive testi nuovi usi sempre «a partire da».
 */
const DA_MQ = 1250
/** «1.250 €»: il punto delle migliaia scritto a mano, senza dipendere dall'ICU di Node. */
const CIFRA = `${String(DA_MQ).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} €`

export const PREZZO = {
    daMq: DA_MQ,
    /** Per i titoli e i riquadri: breve, con il simbolo. */
    testo: `a partire da ${CIFRA} al m² + IVA`,
    /** Per la prosa e per i testi letti da una macchina. */
    testoLungo: `a partire da ${CIFRA} al metro quadrato + IVA`,
    /**
     * Solo la cifra con l'unità, per le frasi che la introducono a modo loro
     * («si parte da …»). Esiste perché prima la stessa cifra era riscritta a
     * mano in cinque punti: un ritocco al prezzo ne avrebbe dimenticato qualcuno.
     */
    cifraLunga: `${CIFRA} al metro quadrato + IVA`,
    cifraBreve: `${CIFRA} al m² + IVA`,
}

export const SOCIAL = [
    { nome: 'Instagram', url: 'https://www.instagram.com/lunacostruzioni/' },
]

/**
 * Province servite: alimentano la pagina /piscine-rocks-design/sicilia (una
 * sezione per provincia, con ancora `#slug`), il menù del modulo, lo schema
 * areaServed, WhatsApp e llms.txt.
 *
 * `intro` è l'unico testo davvero locale: deve dire una cosa che vale per
 * quella provincia e non per le altre. Mai frasi che facciano pensare a
 * piscine già costruite lì (e nemmeno frasi che dicano che non ce ne sono).
 */
export const PROVINCE = [
    {
        slug: 'palermo',
        nome: 'Palermo',
        sigla: 'PA',
        intro:
            'Tra Mondello, Cefalù e le ville di Monreale e Bagheria i giardini sono spesso piccoli e chiusi da muri. Qui conta prima di tutto come entrano i mezzi: un cancello stretto sposta tempi e costi più della dimensione della vasca.',
        introEn:
            "Between Mondello, Cefalù and the villas of Monreale and Bagheria, gardens are often small and walled. What matters first is how the machines get in: a narrow gate changes time and cost more than the size of the pool.",
        localita: ['Mondello', 'Bagheria', 'Cefalù', 'Carini', 'Monreale', 'Termini Imerese'],
    },
    {
        slug: 'catania',
        nome: 'Catania',
        sigla: 'CT',
        intro:
            'Sulle pendici dell’Etna sotto il terreno si trova spesso roccia lavica, e lo scavo va valutato prima del disegno. In compenso la pietra scura del posto sta bene accanto ai massi della piscina.',
        introEn:
            "On the slopes of Etna there is often lava rock under the soil, so the dig has to be assessed before the design. On the other hand, the local dark stone sits well beside the pool's boulders.",
        localita: ['Aci Castello', 'Acireale', 'Mascalucia', 'Giarre', 'Caltagirone', 'Bronte'],
    },
    {
        slug: 'messina',
        nome: 'Messina',
        sigla: 'ME',
        intro:
            'Tra i Nebrodi, Taormina e le colline sullo Stretto quasi ogni lotto è in pendenza. Una vasca in massi segue il terreno invece di chiedere muri di contenimento alti: è il caso in cui questa tecnologia rende di più.',
        introEn:
            "Between the Nebrodi, Taormina and the hills above the Strait, almost every plot slopes. A boulder pool follows the ground instead of needing tall retaining walls: this is where the technology pays off most.",
        localita: ['Taormina', 'Milazzo', 'Barcellona Pozzo di Gotto', 'Sant’Agata di Militello', 'Capo d’Orlando'],
    },
    {
        slug: 'siracusa',
        nome: 'Siracusa',
        sigla: 'SR',
        intro:
            'Nel Val di Noto il calcare chiaro è nei muri, nelle case e nelle strade. Una sabbia calda come la Malta si accorda con calcare e tufo, e lascia alla piscina i colori che il posto ha già.',
        introEn:
            "In the Val di Noto pale limestone is in the walls, the houses and the streets. A warm sand such as Malta goes with limestone and tufa, and leaves the pool in the colours the place already has.",
        localita: ['Noto', 'Avola', 'Augusta', 'Floridia', 'Marzamemi'],
    },
    {
        slug: 'ragusa',
        nome: 'Ragusa',
        sigla: 'RG',
        intro:
            'Nel ragusano i terreni sono divisi da muri a secco e le case di campagna sono spesso masserie, tra carrubi e ulivi. È il contesto per cui è pensato il modello Mediterranea: pietra calda e piante che crescono già da sole.',
        introEn:
            "Around Ragusa the land is divided by dry-stone walls and country houses are often masserie among carob and olive trees. It is the setting the Mediterranea model is designed for: warm stone and plants that already grow on their own.",
        localita: ['Modica', 'Scicli', 'Marina di Ragusa', 'Vittoria', 'Comiso'],
    },
    {
        slug: 'trapani',
        nome: 'Trapani',
        sigla: 'TP',
        intro:
            'Da Marsala a Castellammare del Golfo vento e salsedine arrivano fino ai giardini. Massi, sabbia e ghiaia reggono il sale senza problemi; la scelta delicata è quella delle piante intorno alla vasca.',
        introEn:
            "From Marsala to Castellammare del Golfo, wind and salt spray reach right into the gardens. Boulders, sand and gravel cope with salt without trouble; the delicate choice is the planting around the pool.",
        localita: ['Marsala', 'Erice', 'Mazara del Vallo', 'Alcamo', 'Castellammare del Golfo'],
    },
    {
        slug: 'agrigento',
        nome: 'Agrigento',
        sigla: 'AG',
        intro:
            'Nell’agrigentino il riferimento per il colore è la marna bianca della Scala dei Turchi, a Realmonte. La sabbia Caraibi, bianco perla, è quella che le si avvicina di più, con un’avvertenza: al sole pieno riflette molto, e sulla spiaggia servono zone d’ombra.',
        introEn:
            "Around Agrigento the colour reference is the white marl of the Scala dei Turchi, at Realmonte. Caraibi sand, pearl white, is the closest to it, with one caveat: in full sun it reflects a lot, and the beach needs shaded areas.",
        localita: ['Sciacca', 'Licata', 'Favara', 'Realmonte', 'Menfi'],
    },
    {
        slug: 'caltanissetta',
        nome: 'Caltanissetta',
        sigla: 'CL',
        intro:
            'È la provincia in cui l’impresa è nata e lavora dal 2021. Nell’entroterra nisseno l’estate è lunga e calda: una piscina qui si usa da aprile a ottobre, e l’ombra conta quanto l’acqua.',
        introEn:
            "This is the province where the company started and has worked since 2021. Inland, summers are long and hot: a pool here is used from April to October, and shade matters as much as water.",
        localita: ['Gela', 'Niscemi', 'San Cataldo', 'Mazzarino'],
    },
    {
        slug: 'enna',
        nome: 'Enna',
        sigla: 'EN',
        intro:
            'È la provincia più alta dell’isola: in collina l’inverno è freddo e la stagione dei bagni è più corta che sulla costa. Per questo la vasca va messa dove il sole arriva presto e resta a lungo.',
        introEn:
            "It is the island's highest province: in the hills winter is cold and the swimming season is shorter than on the coast. So the pool should go where the sun arrives early and stays late.",
        localita: ['Piazza Armerina', 'Nicosia', 'Leonforte', 'Aidone'],
    },
]

/**
 * Navigazione principale, come nel blueprint approvato.
 * `labelEn` alimenta il cambio di lingua.
 */
export const NAV = [
    { to: '/piscine-rocks-design', label: 'Piscine', labelEn: 'Pools' },
    { to: '/come-lavoriamo', label: 'Chiavi in mano', labelEn: 'Turnkey' },
    { to: '/galleria', label: 'Le piscine', labelEn: 'The pools' },
    { to: '/hotel-e-resort', label: 'Hotel e resort', labelEn: 'Hotels' },
    { to: '/domande-frequenti', label: 'FAQ', labelEn: 'FAQ' },
    { to: '/azienda', label: 'Sicilia', labelEn: 'Sicily' },
    { to: '/contatti', label: 'Contatti', labelEn: 'Contact' },
]

/** Voci secondarie, presenti nel piè di pagina. */
export const NAV_SECONDARIA = [
    { to: '/modelli', label: 'I modelli', labelEn: 'Models' },
    { to: '/sabbie', label: 'Le sabbie', labelEn: 'Sands' },
    { to: '/giardini-e-opere-in-pietra', label: 'Giardini e opere in pietra', labelEn: 'Gardens and stonework' },
    { to: '/quanto-costa', label: 'Quanto costa', labelEn: 'Costs' },
    { to: '/piscina-in-cemento-o-rocks-design', label: 'Cemento o Rocks Design', labelEn: 'Concrete or Rocks Design' },
]
