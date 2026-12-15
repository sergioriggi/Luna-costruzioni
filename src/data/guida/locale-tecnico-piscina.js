/**
 * Scelto dai dati: «locale tecnico piscina» 480 ricerche/mese in Italia
 * (Keyword Planner, dicembre 2026), la variante con più volume fra le venti
 * provate. In Search Console (90 giorni) il sito compare già per «locale
 * tecnico piscina prefabbricato» (posizione 2) con l'articolo sulle distanze,
 * che lo nomina solo di passaggio. Porta alla lista del lead magnet, che nella
 * parte 3 chiede dove potrebbe stare il locale tecnico.
 * Fonti aperte: Intesa del 20/10/2016 sul regolamento edilizio tipo (GU),
 * pagina del MIT sulle 42 definizioni uniformi, testo della definizione 31
 * «Volume tecnico» nel regolamento tipo recepito dalla Regione Piemonte
 * (l'Allegato A del MIT è una scansione senza testo), notizia della Regione
 * Siciliana sul regolamento edilizio unico, codice civile art. 873.
 * Il prezzo non è scritto: PREZZO in site.js produce «+ IVA».
 * Nessuna foto del repository mostra un locale tecnico: l'articolo ha solo
 * l'apertura, una vista dall'alto della vasca nel giardino.
 */

const INTESA_RET = 'https://www.gazzettaufficiale.it/eli/id/2016/11/16/16A08003/sg'
const MIT_RET = 'https://mit.gov.it/index.php/comunicazione/news/ladozione-del-regolamento-edilizio-tipo-ret'
const PIEMONTE_RET = 'https://www.regione.piemonte.it/web/media/40521/download'
const SICILIA_REU =
    'https://www.regione.sicilia.it/la-regione-informa/edilizia-ok-al-regolamento-unico-cordaro-uniformare-procedure-territorio'
const CC_873 =
    'https://www.normattiva.it/atto/caricaDettaglioAtto?atto.dataPubblicazioneGazzetta=1942-04-04&atto.codiceRedazionale=042U0262&atto.articolo.numero=873&atto.articolo.sottoArticolo=1&atto.articolo.tipoArticolo=0'

export default {
    slug: 'locale-tecnico-piscina',
    pubblicato: '2026-12-15',

    titolo: 'Il locale tecnico della piscina: dove metterlo e che cosa chiedere al tecnico',
    titoloEn: 'The pool plant room: where to put it and what to ask your surveyor',
    sintesi:
        'Dove sistemarlo in giardino, interrato o fuori terra, le distanze dal vicino e quando conta come volume tecnico secondo il regolamento edilizio.',
    sintesiEn:
        'Where it goes in the garden, below or above ground, distances from the neighbours and when it counts as a technical volume under the building regulations.',

    seo: {
        titolo: 'Locale tecnico della piscina: dove metterlo e permessi',
        descrizione:
            'Locale tecnico della piscina: dove metterlo in giardino, interrato o fuori terra, distanze dal vicino e volume tecnico nel regolamento edilizio.',
    },

    foto: 'oasi-aerea-sabbia-bianca',

    corpo: [
        {
            tipo: 'p',
            it: 'Quando si disegna una piscina in giardino, gli occhi vanno tutti sulla vasca. Accanto però serve un locale tecnico, il vano dove stanno gli impianti della piscina. Anche lui ha bisogno di un posto, di un ingresso comodo e di una riga nella pratica edilizia. In un giardino di villetta a Sciacca i metri quadrati sono contati, e il locale messo nel punto sbagliato si fa notare per anni.',
            en: 'When a pool is drawn into a garden, all eyes go to the pool itself. Next to it, though, you need a plant room, the space that houses the pool’s equipment. It too needs a place, an easy way in and a line in the planning application. In the garden of a detached house in Sciacca every square metre counts, and a plant room in the wrong spot makes itself noticed for years.',
        },
        {
            tipo: 'p',
            it: 'Il contenuto del locale per una Piscina Rocks Design esce dal progetto. Questo articolo parla del contenitore: dove sta, come ci si entra e che cosa ne pensa l’ufficio tecnico del Comune.',
            en: 'What goes into the room for a Piscine Rocks Design pool comes out of the design. This article is about the room itself: where it sits, how you get in and what the municipality’s planning office makes of it.',
        },
        { tipo: 'h2', it: 'Il posto giusto in giardino', en: 'The right spot in the garden' },
        {
            tipo: 'p',
            it: 'Il locale sta a pochi metri dalla vasca; quanti esattamente lo decide il progetto. Intanto, girando per il giardino, puoi già scartare i punti che non vanno. Guarda soprattutto queste cose:',
            en: 'The room sits a few metres from the pool; exactly how many is decided by the design. Meanwhile, walking round the garden, you can already rule out the spots that will not work. These are the main things to look at:',
        },
        {
            tipo: 'elenco',
            it: [
                'da dove ci si arriva per la manutenzione, senza attraversare il prato o la zona dove si prende il sole;',
                'dove si ferma l’acqua quando piove forte: in un giardino che scende, il punto basso raccoglie i temporali d’autunno, e un locale interrato lì sotto rischia di allagarsi;',
                'quanto è lontano dalle finestre delle camere da letto, tue e del vicino, perché gli impianti accesi si sentono;',
                'da dove guardi la piscina: dalla veranda o dal soggiorno il locale non dovrebbe finire in mezzo alla vista.',
            ],
            en: [
                'how you get to it for maintenance, without crossing the lawn or the area where people sunbathe;',
                'where water collects in heavy rain: in a sloping garden the low point catches the autumn storms, and a plant room sunk there risks flooding;',
                'how far it is from the bedroom windows, yours and your neighbour’s, because running equipment can be heard;',
                'where you look at the pool from: from the veranda or the living room the room should not end up in the middle of the view.',
            ],
        },
        {
            tipo: 'p',
            it: 'Segna il punto che ti sembra migliore e fotografalo da due lati. Nella [lista da compilare prima del sopralluogo](/guida/lista-sopralluogo), fra le misure da prendere col metro, c’è proprio la riga su dove potrebbe stare il locale tecnico.',
            en: 'Mark the spot that looks best to you and photograph it from two sides. In the [checklist to fill in before the site visit](/guida/lista-sopralluogo), among the measurements to take with the tape, there is a line on exactly where the plant room might go.',
        },
        { tipo: 'h2', it: 'Sotto terra o fuori terra', en: 'Below ground or above ground' },
        {
            tipo: 'p',
            it: 'Fuori terra è una piccola costruzione in muratura o prefabbricata. Si fa prima e ci si entra da una porta, però si vede: di solito la si copre con una siepe, un rampicante o un rivestimento in pietra. Interrato sparisce dal giardino, ma è uno scavo in più, con pareti che reggono la terra, una botola o una scala per scendere e l’acqua da tenere fuori.',
            en: 'Above ground, it is a small building, in masonry or prefabricated. It is quicker to put up and you walk in through a door, but it shows: it is usually hidden behind a hedge, a climbing plant or a stone facing. Below ground it disappears from the garden, but it means extra digging, walls to hold back the soil, a hatch or stairs to get down and water to keep out.',
        },
        {
            tipo: 'p',
            it: 'Sul terreno la scelta cambia molto. Sulle pendici dell’Etna, per esempio a Mascalucia, sotto il terreno si trova spesso roccia lavica, e ogni metro cubo scavato pesa sul preventivo. In un terreno sciolto di pianura scavare costa meno, ma bisogna capire dove va l’acqua. Lo scavo e le opere murarie del locale Luna Costruzioni li esegue come impresa edile, con i propri mezzi.',
            en: 'The ground makes a big difference to the choice. On the slopes of Etna, in Mascalucia for instance, there is often lava rock under the soil, and every cubic metre dug out weighs on the quote. In loose lowland soil digging costs less, but you have to work out where the water goes. Luna Costruzioni carries out the excavation and the masonry for the room as a building contractor, with its own machines.',
        },
        { tipo: 'h2', it: 'Le distanze dal vicino', en: 'Distances from the neighbours' },
        {
            tipo: 'p',
            it: `Un locale tecnico fuori terra, in muratura e fissato al suolo, può contare come costruzione ai fini delle distanze: lo valuta il tecnico. Per le [costruzioni su fondi confinanti](${CC_873}) che non sono unite o aderenti il codice civile chiede almeno tre metri fra l’una e l’altra, e il regolamento del Comune può chiedere di più. Nei lotti stretti delle villette al mare, a Marina di Ragusa, capita che sia il locale tecnico a creare il problema prima ancora della vasca. Le regole, con le sentenze più recenti, sono nell’articolo su [quanta distanza lasciare dal vicino](/guida/distanza-piscina-dal-confine).`,
            en: `An above-ground plant room, built of masonry and fixed to the ground, may count as a structure for distance purposes: your surveyor will assess that. For [structures on neighbouring plots](${CC_873}) that are not joined or touching, the Civil Code requires at least three metres between them, and the municipality’s rules can ask for more. On the narrow plots of seaside houses, in Marina di Ragusa, it can be the plant room that causes the problem before the pool does. The rules, with the most recent court rulings, are in the article on [how much space to leave your neighbour](/guida/distanza-piscina-dal-confine).`,
        },
        { tipo: 'h2', it: 'Quando conta come volume tecnico', en: 'When it counts as a technical volume' },
        {
            tipo: 'p',
            it: `Le parole che contano qui sono quelle del regolamento edilizio. Nel 2016 Stato, Regioni e Comuni hanno firmato un’[intesa sul regolamento edilizio tipo](${INTESA_RET}), con un elenco di [42 definizioni uniformi](${MIT_RET}) per tutta Italia. Una di queste è il volume tecnico: i vani e gli spazi strettamente necessari a contenere le apparecchiature degli impianti tecnici al servizio dell’edificio e a consentirne l’accesso. Se il locale della tua piscina rientra in questa definizione lo valuta il tecnico, con il regolamento del tuo Comune. La formula si legge per esteso, per esempio, all’articolo 31 del [regolamento tipo recepito dalla Regione Piemonte](${PIEMONTE_RET}).`,
            en: `The words that matter here are those of the building regulations. In 2016 the State, the Regions and the municipalities signed an [agreement on a standard building code](${INTESA_RET}), with a list of [42 standard definitions](${MIT_RET}) for the whole of Italy. One of them is the technical volume: rooms and spaces strictly necessary to house the equipment of technical installations serving the building and to give access to it. Whether your pool’s plant room falls under this definition is for your surveyor to assess, against your municipality’s code. The full wording can be read, for example, in Article 31 of the [standard code adopted by the Piedmont Region](${PIEMONTE_RET}).`,
        },
        {
            tipo: 'p',
            it: `In Sicilia la Giunta regionale ha approvato nel 2022 il [regolamento edilizio unico](${SICILIA_REU}), e ai Comuni la Regione ha lasciato 120 giorni dalla pubblicazione nella Gazzetta ufficiale regionale per aggiungere regole legate al loro territorio. Per questo la risposta finale sta nel regolamento del tuo Comune: a Piazza Armerina può essere diversa da quella del paese accanto.`,
            en: `In Sicily the regional government approved a [single building code](${SICILIA_REU}) in 2022, and the Region gave municipalities 120 days from its publication in the regional official gazette to add rules tied to their own area. That is why the final answer lies in your own municipality’s code: in Piazza Armerina it may differ from the next town along.`,
        },
        {
            tipo: 'p',
            it: 'La parola da tenere a mente è «strettamente». Un locale grande quanto una stanza, che fa anche da ripostiglio per gli attrezzi o da spogliatoio, rischia di non essere più letto come volume tecnico. Allora il tecnico lo deve valutare in un altro modo, e le carte cambiano.',
            en: 'The word to keep in mind is “strictly”. A room the size of an ordinary room, which also doubles as a tool shed or a changing room, may no longer be read as a technical volume. The surveyor then has to assess it differently, and the paperwork changes.',
        },
        {
            tipo: 'nota',
            it: 'Da chiedere al tecnico: se il locale entra nello stesso titolo edilizio della piscina, se il tuo Comune lo considera volume tecnico con le misure che hai in mente, e quale distanza chiede il regolamento comunale dal confine e dalle case vicine. Per il titolo della piscina c’è l’articolo sui [permessi in Sicilia](/guida/piscina-interrata-permessi-sicilia).',
            en: 'To ask your surveyor or engineer: whether the room goes into the same planning consent as the pool, whether your municipality treats it as a technical volume at the size you have in mind, and what distance the local code requires from the boundary and from neighbouring houses. For the consent for the pool itself, see the article on [permits in Sicily](/guida/piscina-interrata-permessi-sicilia).',
        },
        {
            tipo: 'p',
            it: 'Il punto che hai segnato portalo al sopralluogo sul terreno, senza impegno. Luna Costruzioni, uno dei due concessionari autorizzati Piscine Rocks Design in Sicilia, guarda lì se il locale ci sta e da dove passa lo scavo.',
            en: 'Bring the spot you marked to the site visit on your land, with no obligation. Luna Costruzioni, one of the two authorised Piscine Rocks Design dealers in Sicily, checks there whether the room fits and where the dig goes.',
        },
    ],

    domande: [
        {
            domanda: 'Quanto deve essere grande il locale tecnico?',
            domandaEn: 'How big does the plant room need to be?',
            risposta:
                'Quanto basta per contenere gli impianti della piscina e lavorarci intorno: le misure vengono dal progetto. Più grande del necessario, rischia di non essere più considerato volume tecnico dal regolamento edilizio.',
            rispostaEn:
                'Big enough to house the pool equipment and work around it: the measurements come from the design. If it is larger than necessary, the building code may no longer treat it as a technical volume.',
        },
        {
            domanda: 'Posso usare un ripostiglio o un magazzino che ho già?',
            domandaEn: 'Can I use a shed or storeroom I already have?',
            risposta:
                'A volte sì, se è abbastanza vicino alla vasca e c’è lo spazio: si guarda al sopralluogo. Se cambia l’uso del vano, chiedi al tecnico se serve una pratica anche per quello.',
            rispostaEn:
                'Sometimes, yes, if it is close enough to the pool and there is room: that gets checked at the site visit. If the use of the room changes, ask your surveyor whether that needs an application too.',
        },
        {
            domanda: 'Il locale tecnico interrato conta per le distanze dal vicino?',
            domandaEn: 'Does a below-ground plant room count for distances from the neighbours?',
            risposta:
                'Per il codice civile la regola dei tre metri riguarda le costruzioni; come si applica a un locale interrato o solo in parte interrato lo valuta il tecnico, insieme alle distanze che chiede il regolamento del tuo Comune.',
            rispostaEn:
                'Under the Civil Code the three-metre rule concerns structures; how it applies to a room that is fully or partly below ground is for your surveyor to assess, together with the distances your municipality’s code requires.',
        },
    ],

    correlati: [
        { to: '/guida/distanza-piscina-dal-confine', label: 'Quanta distanza lasciare dal vicino', labelEn: 'How much space to leave your neighbour' },
        { to: '/guida/piscina-interrata-permessi-sicilia', label: 'Piscina interrata in Sicilia: quali permessi servono', labelEn: 'In-ground pools in Sicily: which permits you need' },
        { to: '/come-lavoriamo', label: 'Come lavoriamo, dal sopralluogo alla consegna', labelEn: 'How we work, from site visit to handover' },
    ],

    fonti: [
        { titolo: 'Intesa del 20 ottobre 2016 sul regolamento edilizio tipo, GU Serie generale n. 268 del 16 novembre 2016', url: INTESA_RET },
        { titolo: 'Ministero delle infrastrutture e dei trasporti – L’adozione del Regolamento Edilizio Tipo (RET) e le 42 definizioni uniformi', url: MIT_RET },
        { titolo: 'Regione Piemonte – regolamento edilizio tipo regionale, art. 31 «Volume tecnico» (definizione uniforme dell’Intesa 2016)', url: PIEMONTE_RET },
        { titolo: 'Regione Siciliana – Edilizia, ok al regolamento unico (21 aprile 2022)', url: SICILIA_REU },
        { titolo: 'Codice civile, art. 873 – Distanze nelle costruzioni (Normattiva)', url: CC_873 },
    ],
}
