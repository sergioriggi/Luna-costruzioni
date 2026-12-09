/** Elenco delle rotte pubbliche: alimenta prerender, sitemap e controlli. */
import { MODELLI } from '../src/data/content.js'
import { GUIDA, PERCORSO_GUIDA, percorsoArticolo } from '../src/data/guida/index.js'

/**
 * La guida esiste solo se ha almeno un articolo: un indice vuoto sarebbe una
 * pagina sottile nella sitemap, e un collegamento verso il nulla.
 */
const ROTTE_GUIDA = GUIDA.length
    ? [
          // L'indice cambia a ogni articolo nuovo: prende la data dell'ultimo
          // pubblicato, senza dover aggiornare scripts/date-pagine.json.
          {
              percorso: PERCORSO_GUIDA,
              priorita: 0.7,
              frequenza: 'weekly',
              sorgenti: ['src/pages/Guida.jsx'],
              pubblicato: GUIDA[0].pubblicato,
          },
          // Il lead magnet: la lista in PDF in cambio di nome, e-mail e comune.
          { percorso: `${PERCORSO_GUIDA}/lista-sopralluogo`, priorita: 0.6, frequenza: 'monthly', sorgenti: ['src/pages/ListaSopralluogo.jsx', 'src/components/ModuloListaSopralluogo.jsx'] },
          ...GUIDA.map(a => ({
              percorso: percorsoArticolo(a),
              priorita: 0.7,
              frequenza: 'monthly',
              sorgenti: [`src/data/guida/${a.slug}.js`],
              pubblicato: a.pubblicato,
          })),
      ]
    : []

/**
 * `sorgenti`: i file che fanno il *contenuto* di una rotta — la pagina e i
 * dati che solo lei (o poche sorelle) usa. Servono a `genera-sitemap.mjs` per
 * datare `<lastmod>` con l'ultimo commit che li ha toccati. Restano fuori di
 * proposito i file condivisi da tutto il sito (`site.js`, testata, piè di
 * pagina, CSS): un ritocco al menù non è «la pagina è cambiata».
 */
export const ROTTE = [
    // `fotoApertura`: la foto dell'eroe, che prerender.mjs precarica nel <head>.
    { percorso: '/', priorita: 1.0, frequenza: 'monthly', fotoApertura: 'spiaggia-di-sabbia-privata', sorgenti: ['src/pages/Home.jsx', 'src/data/modelli.js'] },
    { percorso: '/piscine-rocks-design', priorita: 0.9, frequenza: 'monthly', sorgenti: ['src/pages/Tecnologia.jsx', 'src/data/content.js'] },
    { percorso: '/azienda', priorita: 0.7, frequenza: 'yearly', sorgenti: ['src/pages/Azienda.jsx'] },
    { percorso: '/modelli', priorita: 0.9, frequenza: 'monthly', sorgenti: ['src/pages/Modelli.jsx', 'src/data/content.js'] },
    ...MODELLI.map(m => ({
        percorso: `/modelli/${m.slug}`,
        priorita: 0.9,
        frequenza: 'monthly',
        sorgenti: ['src/pages/Modello.jsx', 'src/data/content.js'],
    })),
    { percorso: '/sabbie', priorita: 0.8, frequenza: 'monthly', sorgenti: ['src/pages/Sabbie.jsx', 'src/data/content.js'] },
    { percorso: '/giardini-e-opere-in-pietra', priorita: 0.8, frequenza: 'monthly', sorgenti: ['src/pages/Giardini.jsx'] },
    { percorso: '/hotel-e-resort', priorita: 0.9, frequenza: 'monthly', sorgenti: ['src/pages/HotelResort.jsx'] },
    { percorso: '/quanto-costa', priorita: 0.9, frequenza: 'monthly', sorgenti: ['src/pages/QuantoCosta.jsx', 'src/data/content.js'] },
    { percorso: '/piscina-in-cemento-o-rocks-design', priorita: 0.9, frequenza: 'monthly', sorgenti: ['src/pages/ConfrontoCemento.jsx', 'src/data/content.js'] },
    { percorso: '/galleria', priorita: 0.8, frequenza: 'monthly', sorgenti: ['src/pages/GalleriaPagina.jsx', 'src/data/media.json'] },
    { percorso: '/come-lavoriamo', priorita: 0.7, frequenza: 'yearly', sorgenti: ['src/pages/ComeLavoriamo.jsx', 'src/data/content.js'] },
    { percorso: '/domande-frequenti', priorita: 0.7, frequenza: 'monthly', sorgenti: ['src/pages/Faq.jsx', 'src/data/content.js'] },
    { percorso: '/contatti', priorita: 0.9, frequenza: 'yearly', sorgenti: ['src/pages/Contatti.jsx', 'src/components/ModuloContatto.jsx'] },
    // Una pagina per tutta l'isola, con una sezione per provincia. Le nove
    // pagine provinciali di prima rispondono 301 verso la loro ancora.
    { percorso: '/piscine-rocks-design/sicilia', priorita: 0.8, frequenza: 'monthly', sorgenti: ['src/pages/Sicilia.jsx'] },
    ...ROTTE_GUIDA,
    // Conferma dopo l'invio del modulo: fuori dalla sitemap e noindex, non è
    // una pagina da far trovare su Google. Serve come indirizzo di conversione.
    { percorso: '/grazie', priorita: 0.0, frequenza: 'yearly', esclusaDaSitemap: true },
    // Le note legali restano fuori dalla sitemap DI PROPOSITO (decisione del
    // 1° ottobre 2026). Le pagine escono `noindex`, e robots.txt le lascia
    // leggere perché quel `noindex` si veda. Una sitemap che le elencasse
    // direbbe ai motori «indicizzate questa» e la pagina stessa «no» — Search
    // Console lo segnala come errore. La regola è
    // una sola: una rotta sta nella sitemap se e solo se è indicizzabile, e
    // `npm run verifica` la controlla in entrambi i versi.
    { percorso: '/privacy', priorita: 0.1, frequenza: 'yearly', esclusaDaSitemap: true },
    { percorso: '/cookie-policy', priorita: 0.1, frequenza: 'yearly', esclusaDaSitemap: true },
    { percorso: '/404', priorita: 0.0, frequenza: 'yearly', esclusaDaSitemap: true },
]
