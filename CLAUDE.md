# Luna Costruzioni — istruzioni permanenti

## Automazioni: controlla prima di costruire

Prima di creare un publisher, un connettore, una edge function, un token o
una routine, leggi il registro `docs/automazioni.md` nel repo
`sergioriggi/sussex-project` e chiama `list_triggers`. Se qualcosa fa già
quel lavoro, usalo o modificalo: non costruire doppioni.

La pubblicazione su Facebook e Instagram esiste già: routine «Luna
Costruzioni — post Facebook del mese» (il 27, un post ogni 2 giorni alle
19:00) e «Luna Costruzioni — copia su Instagram» (ogni sera), via Graph API
con l'app Meta «Luna social app» e il token nel Progetto Claude «Luna
costruzioni» (`claude/credenziali-api.md`). Prima di programmare post nuovi
leggi la coda (`/177378079005986/scheduled_posts`) e
`claude/social-calendario.md`, e usa solo date libere; rileggi la coda
subito prima di ogni programmazione. Quei due documenti stanno nel Progetto
Claude, non in questo repo: se non li puoi leggere, non programmare nulla.

`main` pubblica da solo su Hostinger: niente push diretti su main. Si arriva
su main solo unendo una PR con la CI «Lint, build e conformità» verde.

Gli articoli della guida (rami `guida/<slug>`) li unisce la routine stessa
«Luna Costruzioni — articolo della guida» (decisione di Sergio, 11 ottobre
2026): tre controlli automatici, CI verde e un controllore indipendente
(sub-agente che apre da solo ogni fonte) prima del merge; subito dopo il post
Google Business. Sergio legge la notifica e, se serve, fa togliere l'articolo
con una PR di revert. Tutto il resto (CI, dipendenze, design, pagine del sito)
resta una PR che unisce Sergio.

## Regole di testo

Mai scrivere che Luna ha realizzato piscine in Sicilia, e mai scrivere che non le ha realizzate (Sergio, 22/10/2026). Il credito foto/video è solo "Piscine Rocks Design": mai una regione o una città (niente Lombardia, Marche, Varese) (Sergio, 22/10/2026).

## Province servite

Luna lavora in sette province: Agrigento, Caltanissetta, Catania, Enna,
Messina, Ragusa, Siracusa. Palermo e Trapani non sono servite (Sergio,
ribadito il 9/12/2026): non devono comparire in nessuna pagina, articolo,
post, annuncio o scheda Google, nemmeno come esempio, località o fonte.
Mai «tutta la Sicilia», «tutta l'isola» o «nove province». L'elenco sta
solo in `PROVINCE` di `src/data/site.js`; `npm run verifica` blocca la CI
se «Palermo» o «Trapani» compaiono nel sito compilato.
