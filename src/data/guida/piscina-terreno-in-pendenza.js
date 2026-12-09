/**
 * Scelto dai dati: «piscina su terreno in pendenza» 110 ricerche/mese e
 * «piscina terreno in pendenza» 50 (Keyword Planner, Italia, dicembre 2026).
 * Search Console sui 90 giorni non porta query su questo tema: il sito ha
 * ancora poche impressioni fuori dall'articolo sulle distanze. Sul sito c'era
 * solo una risposta breve nelle FAQ; l'articolo spiega che cosa verificare e
 * porta alla lista del lead magnet (scheda: terreno in piano / in pendenza /
 * con muri di contenimento; domande sullo smaltimento della terra).
 * Norme aperte su Normattiva; PAI sulla pagina dell'Autorità di bacino del
 * distretto idrografico della Sicilia (regione.sicilia.it).
 * Il prezzo non è scritto: PREZZO in site.js produce «+ IVA».
 */

const DLGS_152_ART_185 =
    'https://www.normattiva.it/atto/caricaDettaglioAtto?atto.dataPubblicazioneGazzetta=2006-04-14&atto.codiceRedazionale=006G0171&atto.articolo.numero=185&atto.articolo.sottoArticolo=1&atto.articolo.tipoArticolo=0'
const DPR_120_ART_24 =
    'https://www.normattiva.it/atto/caricaDettaglioAtto?atto.dataPubblicazioneGazzetta=2017-08-07&atto.codiceRedazionale=17G00135&atto.articolo.numero=24&atto.articolo.sottoArticolo=1&atto.articolo.tipoArticolo=0'
const RD_3267_ART_1 =
    'https://www.normattiva.it/atto/caricaDettaglioAtto?atto.dataPubblicazioneGazzetta=1924-05-17&atto.codiceRedazionale=023U3267&atto.articolo.numero=1&atto.articolo.sottoArticolo=1&atto.articolo.tipoArticolo=0'
const PAI_SICILIA =
    'https://www.regione.sicilia.it/istituzioni/regione/strutture-regionali/presidenza-regione/autorita-bacino-distretto-idrografico-sicilia/siti-tematici/pianificazione/stralcio'

export default {
    slug: 'piscina-terreno-in-pendenza',
    pubblicato: '2026-12-01',

    titolo: 'Il giardino è in pendenza: si può fare la piscina?',
    titoloEn: 'Your garden slopes: can you still have a pool?',
    sintesi:
        'Come misurare il dislivello, che cosa guardare nei muri che reggono il terreno, le carte del PAI e del vincolo idrogeologico, dove va la terra dello scavo e da dove passano i mezzi.',
    sintesiEn:
        'How to measure the drop, what to look for in the walls holding the ground up, the PAI maps and the hydrogeological constraint, where the excavated soil goes and how the machines get in.',

    seo: {
        titolo: 'Piscina su terreno in pendenza: cosa verificare prima',
        descrizione:
            'Piscina su un terreno in pendenza in Sicilia: misurare il dislivello, muri di contenimento, PAI, terra di scavo e accesso dei mezzi.',
    },

    foto: 'area-benessere-vista-alto',

    corpo: [
        {
            tipo: 'p',
            it: 'Nelle colline siciliane il giardino piatto è quasi un’eccezione. Una casa di campagna nell’entroterra di Caltanissetta o sopra Castellammare del Golfo ha spesso il terreno che scende verso valle, a volte a terrazze tenute da muri a secco. La piscina si può fare anche lì. Prima però conviene capire quanto scende il terreno, che cosa lo tiene su e da dove passeranno i mezzi.',
            en: 'In the Sicilian hills a flat garden is almost the exception. A country house inland from Caltanissetta or above Castellammare del Golfo often has ground that falls away down the valley, sometimes in terraces held up by dry-stone walls. A pool can go there too. First, though, it pays to work out how far the ground drops, what is holding it up and how the machines will get in.',
        },
        {
            tipo: 'p',
            it: 'La vasca Piscine Rocks Design ha la forma che decidiamo insieme sul tuo lotto, e quel disegno arriva dopo il sopralluogo. Le misure e le carte di cui parla questo articolo le puoi preparare già adesso.',
            en: 'A Piscine Rocks Design pool takes the shape we decide on together for your plot, and that design comes after the site visit. The measurements and maps this article talks about are things you can get ready now.',
        },
        { tipo: 'h2', it: 'Quanto scende il terreno', en: 'How far the ground drops' },
        {
            tipo: 'p',
            it: 'Il primo dato che serve è il dislivello: quanti centimetri perde il terreno dal punto più alto al punto più basso dell’area dove immagini la vasca. Per una prima stima ti servono due paletti, una cordicella e una livella da muratore.',
            en: 'The first figure you need is the drop: how many centimetres the ground loses between the highest and the lowest point of the area where you picture the pool. For a first estimate you need two stakes, a length of string and a builder’s spirit level.',
        },
        {
            tipo: 'elenco',
            it: [
                'pianta un paletto nel punto più alto dell’area e uno nel punto più basso;',
                'lega la cordicella al paletto alto, rasoterra, tendila fino all’altro e mettila in bolla con la livella;',
                'misura quanto c’è fra la cordicella e il terreno al paletto basso: quello è il dislivello;',
                'annota la distanza fra i due paletti, e ripeti la misura di traverso se il terreno scende anche di lato.',
            ],
            en: [
                'drive one stake in at the highest point of the area and one at the lowest;',
                'tie the string to the upper stake at ground level, pull it across to the other one and level it with the spirit level;',
                'measure the gap between the string and the ground at the lower stake: that is the drop;',
                'write down the distance between the two stakes, and repeat the measurement crosswise if the ground also falls away to the side.',
            ],
        },
        {
            tipo: 'p',
            it: 'Sono numeri da quaderno, il rilievo vero lo fa il tecnico. Servono a capire subito se si parla di una leggera pendenza o di un versante. Se fra una terrazza e l’altra c’è un salto di un metro e mezzo, cambia il modo di disegnare tutto il giardino.',
            en: 'These are notebook figures; the proper survey is done by a surveyor or engineer. What they tell you straight away is whether you are dealing with a gentle slope or a hillside. If there is a step of a metre and a half between one terrace and the next, the way the whole garden is drawn changes.',
        },
        { tipo: 'h2', it: 'Muri a secco e muri di contenimento', en: 'Dry-stone walls and retaining walls' },
        {
            tipo: 'p',
            it: 'In tanti terreni siciliani le terrazze sono tenute da muri a secco tirati su a mano decenni fa. Prima di pensare a dove scavare va guardato come stanno: se pendono, se hanno perso pietre, se dopo le piogge di febbraio dalle fessure esce acqua o fango. Lo stesso vale per i muri in cemento che già reggono il giardino o la strada.',
            en: 'On many Sicilian plots the terraces are held up by dry-stone walls built by hand decades ago. Before thinking about where to dig, look at the state they are in: whether they lean, whether they have lost stones, whether water or mud seeps out of the cracks after the February rains. The same goes for any concrete walls already holding up the garden or the drive.',
        },
        {
            tipo: 'p',
            it: `Se per fare spazio alla vasca bisogna tagliare il pendio, di solito servono muri di contenimento nuovi o rifatti. Sono opere strutturali: le progetta un tecnico abilitato, che le considera insieme alla vasca quando prepara la pratica. Per il titolo edilizio, e per le regole vicino alla costa, c’è l’articolo sui [permessi per la piscina in Sicilia](/guida/piscina-interrata-permessi-sicilia). Nel preventivo i muri di contenimento stanno fra le opere di contorno, che a volte pesano quanto la vasca: meglio deciderli insieme fin dall’inizio.`,
            en: `If the slope has to be cut back to make room for the pool, new or rebuilt retaining walls are usually needed. They are structural works: a qualified engineer or surveyor designs them and considers them together with the pool when preparing the planning application. For planning consent, and for the rules near the coast, there is the article on [pool permits in Sicily](/guida/piscina-interrata-permessi-sicilia). In the quote, retaining walls come under the surrounding works, which sometimes cost as much as the pool itself: it is best to decide on them together from the start.`,
        },
        { tipo: 'h2', it: 'Le carte da guardare prima dello scavo', en: 'The maps to check before digging' },
        {
            tipo: 'p',
            it: `Un versante può muoversi, e su questo la Regione ha già fatto una parte del lavoro. Il [Piano per l’assetto idrogeologico della Regione Siciliana](${PAI_SICILIA}), il PAI, ha mappe di pericolosità e di rischio idrogeologico consultabili sul portale cartografico regionale, e contiene anche norme d’uso del territorio. Se il tuo terreno cade in un’area segnata, il tecnico legge quelle norme prima di disegnare qualsiasi cosa.`,
            en: `A hillside can move, and the Region has already done part of the work on this. The [Sicilian Region’s hydrogeological plan](${PAI_SICILIA}), known as the PAI, has hydrogeological hazard and risk maps that can be viewed on the regional mapping portal, and it also contains rules on land use. If your plot falls in a marked area, the surveyor or engineer reads those rules before drawing anything.`,
        },
        {
            tipo: 'p',
            it: `Il vincolo idrogeologico è un’altra cosa. Il [regio decreto-legge 3267 del 1923](${RD_3267_ART_1}) lo mette sui terreni che, usati in modo sbagliato, possono perdere stabilità o turbare il regime delle acque. Se il tuo terreno è vincolato te lo dice il tecnico che segue la pratica: per una casa di campagna nell’ennese è una delle prime domande da fargli, prima ancora di muovere un metro cubo di terra.`,
            en: `The hydrogeological constraint is a separate matter. [Royal Decree-Law 3267 of 1923](${RD_3267_ART_1}) applies it to land that, if used the wrong way, can lose its stability or disturb the flow of water. Whether your plot is under this constraint is something the surveyor or engineer handling your application will tell you: for a country house in the province of Enna it is one of the first questions to ask them, before a single cubic metre of soil is moved.`,
        },
        { tipo: 'h2', it: 'Dove va la terra che esce dallo scavo', en: 'Where the excavated soil goes' },
        {
            tipo: 'p',
            it: `In pendenza lo scavo tira fuori terra e spesso roccia, e bisogna decidere che cosa farne. L’[articolo 185 del Testo unico ambientale](${DLGS_152_ART_185}) esclude dalla disciplina dei rifiuti il suolo non contaminato scavato durante i lavori, quando è certo che verrà riutilizzato per costruire, allo stato naturale, nello stesso sito da cui è stato tolto. Il [regolamento sulle terre e rocce da scavo](${DPR_120_ART_24}) (DPR 120/2017, articolo 24) aggiunge che la non contaminazione va verificata come prevede il suo allegato 4.`,
            en: `On a slope the dig brings up soil and often rock, and you have to decide what to do with it. [Article 185 of the Environmental Code](${DLGS_152_ART_185}) excludes from the waste rules uncontaminated soil excavated during building work, where it is certain that it will be reused for building, in its natural state, on the same site it was dug from. The [regulation on excavated soil and rock](${DPR_120_ART_24}) (Presidential Decree 120/2017, Article 24) adds that the absence of contamination must be checked as set out in its Annex 4.`,
        },
        {
            tipo: 'p',
            it: 'Detto in breve: la terra tolta dalla parte alta può servire a riempire o modellare la parte bassa dello stesso giardino, se il progetto lo prevede e le verifiche lo permettono. Quella che avanza va portata via con i camion, e trasporto e smaltimento diventano voci del preventivo. Scavo e movimento terra Luna Costruzioni li esegue con mezzi e maestranze dell’impresa.',
            en: 'Put simply: soil taken from the upper part can be used to fill or shape the lower part of the same garden, if the design allows for it and the checks permit it. What is left over has to be taken away by lorry, and transport and disposal become items in the quote. Luna Costruzioni carries out excavation and earthworks with the firm’s own machines and workforce.',
        },
        {
            tipo: 'p',
            it: 'Per questo, a chiunque ti faccia un preventivo, chiedi che cosa è incluso oltre alla vasca, scavo e smaltimento della terra compresi. La domanda è nella [lista da compilare prima del sopralluogo](/guida/lista-sopralluogo), insieme alle altre; nella scheda finale c’è anche la casella per segnare se il terreno è in piano, in pendenza o con muri di contenimento.',
            en: 'That is why you should ask anyone who gives you a quote what is included besides the pool, including excavation and soil disposal. The question is in the [checklist to fill in before the site visit](/guida/lista-sopralluogo), along with the others; the form at the end also has a box to tick if your ground is flat, sloping or held by retaining walls.',
        },
        { tipo: 'h2', it: 'Da dove arriva l’escavatore', en: 'How the excavator gets in' },
        {
            tipo: 'p',
            it: 'Per lo scavo servono un escavatore e un camion. In collina il problema spesso è la strada prima ancora del giardino: una stradella di campagna stretta, una curva secca, un cancello in fondo a una discesa, il fango dopo una settimana di pioggia. Il percorso dei mezzi lo guardiamo al sopralluogo, ma qualche misura presa prima aiuta:',
            en: 'The dig needs an excavator and a lorry. In the hills the problem is often the road before the garden: a narrow country lane, a sharp bend, a gate at the bottom of a slope, mud after a week of rain. We look at the route for the machines at the site visit, but a few measurements taken beforehand help:',
        },
        {
            tipo: 'elenco',
            it: [
                'la larghezza del passaggio più stretto fra la strada e il punto della vasca;',
                'quanto è ripida la strada d’accesso, e se è sterrata;',
                'alberi, cavi aerei o impianti sopra il percorso dei mezzi.',
            ],
            en: [
                'the width of the narrowest point between the road and where the pool will go;',
                'how steep the access road is, and whether it is unsurfaced;',
                'trees, overhead cables or other services above the route the machines will take.',
            ],
        },
        {
            tipo: 'p',
            it: 'Con il dislivello, lo stato dei muri e la strada scritti su un foglio, il sopralluogo sul terreno, senza impegno, parte dalle domande giuste. Su un lotto in pendenza è lì che si vede dove può stare la vasca e quanta terra va mossa. Per la piscina, Luna Costruzioni lavora come uno dei due concessionari autorizzati Piscine Rocks Design in Sicilia.',
            en: 'With the drop, the state of the walls and the access road written down on a sheet of paper, the site survey on your land, with no obligation, starts from the right questions. On a sloping plot, that is where you see where the pool can sit and how much soil has to be moved. For the pool, Luna Costruzioni works as one of the two authorised Piscine Rocks Design dealers in Sicily.',
        },
    ],

    domande: [
        {
            domanda: 'Su un terreno in pendenza la piscina costa di più?',
            domandaEn: 'Does a pool cost more on sloping ground?',
            risposta:
                'Di solito sì: lavorare in pendenza allunga i tempi dello scavo, e spesso servono muri di contenimento, che nel preventivo sono un’opera di contorno a parte. Quanto pesino si capisce solo dopo aver visto il terreno. Le altre voci che fanno il prezzo sono in [Quanto costa](/quanto-costa).',
            rispostaEn:
                'Usually, yes: working on a slope makes the dig take longer, and retaining walls are often needed, which appear in the quote as a separate surrounding work. How much they add only becomes clear once the land has been seen. The other items that make up the price are in [Costs](/quanto-costa).',
        },
        {
            domanda: 'La terra dello scavo si può lasciare in giardino?',
            domandaEn: 'Can the excavated soil stay in the garden?',
            risposta:
                'Sì, se non è contaminata e viene riutilizzata per costruire, allo stato naturale, nello stesso sito da cui è stata scavata: in quel caso l’articolo 185 del Testo unico ambientale la esclude dalla disciplina dei rifiuti, e la non contaminazione si verifica come prevede il DPR 120/2017. Quella che il progetto non riusa va portata via.',
            rispostaEn:
                'Yes, if it is uncontaminated and is reused for building, in its natural state, on the same site it was dug from: in that case Article 185 of the Environmental Code excludes it from the waste rules, and the absence of contamination is checked as Presidential Decree 120/2017 sets out. Whatever the design does not reuse has to be taken away.',
        },
        {
            domanda: 'Come so se il mio terreno è in un’area a rischio frana?',
            domandaEn: 'How do I know if my land is in a landslide risk area?',
            risposta:
                'Le mappe di pericolosità e di rischio idrogeologico del PAI della Regione Siciliana si consultano sul portale cartografico regionale. Leggerle e applicarle al tuo lotto è compito del tecnico che segue la pratica.',
            rispostaEn:
                'The hydrogeological hazard and risk maps of the Sicilian Region’s PAI can be viewed on the regional mapping portal. Reading them and applying them to your plot is the job of the surveyor or engineer handling your application.',
        },
    ],

    correlati: [
        { to: '/quanto-costa', label: 'Quanto costa una Piscina Rocks Design', labelEn: 'What a Piscine Rocks Design pool costs' },
        { to: '/come-lavoriamo', label: 'Come lavoriamo, dal sopralluogo alla consegna', labelEn: 'How we work, from site visit to handover' },
        { to: '/guida/distanza-piscina-dal-confine', label: 'Quanta distanza lasciare dal vicino', labelEn: 'How much space to leave your neighbour' },
    ],

    fonti: [
        { titolo: 'D.Lgs. 152/2006, art. 185 – Esclusioni dall’ambito di applicazione (Normattiva)', url: DLGS_152_ART_185 },
        { titolo: 'DPR 120/2017, art. 24 – Utilizzo nel sito di produzione delle terre e rocce escluse dalla disciplina rifiuti (Normattiva)', url: DPR_120_ART_24 },
        { titolo: 'R.D.L. 3267/1923, art. 1 – Vincolo per scopi idrogeologici (Normattiva)', url: RD_3267_ART_1 },
        { titolo: 'Regione Siciliana, Autorità di bacino – PAI, Piano stralcio di bacino per l’Assetto Idrogeologico', url: PAI_SICILIA },
    ],
}
