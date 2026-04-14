User Management Dashboard
Descrizione
Questo progetto è una web application per la gestione e visualizzazione di utenti e contenuti,  progettata per simulare una dashboard di PostPickr.
L’applicazione elabora dati provenienti da API, li integra lato client e li trasforma in informazioni strutturate e interattive.
L’obiettivo principale è fornire una dashboard interattiva che permetta di:
·	visualizzare e analizzare dati utente
·	aggregare informazioni provenienti da diverse fonti
·	offrire insight immediati attraverso una UI chiara e reattiva
L’applicazione è interamente client-side e utilizza API pubbliche per simulare un contesto reale.

Stack Tecnologico
·	Framework: Angular
·	HTTP Client: HttpClient (Angular)
·	Styling: CSS custom + media queries (responsive)
·	Dati: JSONPlaceholder (REST API)

Sorgente Dati
·	GET /users → https://jsonplaceholder.typicode.com/users
·	GET /posts → https://jsonplaceholder.typicode.com/posts
Queste API simulano un backend reale e permettono di lavorare su:
·	relazioni tra entità
·	aggregazioni
·	logiche di business lato client

Funzionalità Principali
·	Visualizzazione lista utenti completa
·	Associazione utenti-post
·	Calcolo post per utente
·	Dashboard con statistiche aggregate
·	Ricerca multi-campo in tempo reale
·	Eliminazione utenti lato client

Logica Applicativa
L’applicazione è organizzata in componenti modulari:
·	Header → gestione ricerca e tema
·	Sidebar → navigazione UI
·	Projects → logica principale e rendering utenti
·	Messages → sezione informativa UI
·	Footer → informazioni generali
La logica principale di gestione dati è centralizzata nel componente Projects
Questa scelta consente:
·	maggiore controllo sul flusso dati
·	separazione tra logica e presentazione
·	facilità di estensione futura

Caricamento dati
Il caricamento avviene tramite due chiamate HTTP sequenziali:
this.http.get<UserApi[]>(usersUrl)
Questa chiamata restituisce un elenco di utenti contenente:
o	identificativo (id)
o	nome (name)
o	email (email)
o	città (address.city)
o	azienda (company.name)

this.http.get<PostApi[]>(postsUrl)
Ogni post contiene:
o	identificativo (id)
o	riferimento all’utente (userId)
o	titolo (title)
o	contenuto (body)

Integrazione utenti-post
I dati vengono elaborati lato client tramite una logica di mapping:
·	Associazione tra utenti e post: user.id === post.userId
Per ogni utente viene calcolato:
·	numero totale di post associati tramite
const userPosts = allPosts.filter(post => post.userId === user.id);

Costruzione modello UI
I dati grezzi vengono trasformati in un modello utilizzabile dalla UI:
·	postsCount
·	progress
·	progressColor
·	backgroundColor
Vengono calcolati diversi indicatori:
·	Numero totale utenti visibili
·	Numero totale post
·	Distribuzione email:
·	utenti con .net
·	utenti con .com
·	Insight principale:
·	individuazione del post con titolo più lungo
·	identificazione dell’utente autore
·	calcolo lunghezza titolo

Gestione ricerca e filtri
L’utente può filtrare dinamicamente i dati tramite una barra di ricerca.
Il filtro viene applicato su:
·	nome
·	email
·	città
·	azienda
Ogni interazione:
·	aggiorna immediatamente la lista utenti
·	ricalcola automaticamente tutte le metriche

Gestione eliminazione utente
Ogni utente può essere rimosso dalla visualizzazione tramite un’azione UI.
Caratteristiche:
·	eliminazione solo lato client
·	nessuna persistenza su API
·	aggiornamento immediato della UI
·	ricalcolo automatico delle statistiche

 UI & Responsive
I dati elaborati vengono visualizzati tramite una dashboard (modello di base da Codepen) con le seguenti caratteristiche:
·	aggiornamento dinamico in tempo reale
·	struttura a card per ogni utente
·	visualizzazione metriche aggregate
·	Layout gestito tramite Flexbox
·	Responsive tramite media queries (max-width: 980px, 880px, 520px)
·	Variabili CSS (:root, html.dark) per gestione tema

 Flusso Completo
·	Fetch utenti (GET /users)
·	Fetch post (GET /posts)
·	Integrazione dati (join logico)
·	Costruzione modello UI
·	Applicazione filtri (search + delete)
·	Calcolo metriche
·	Rendering dinamico

Setup
Installazione dipendenze e avvio applicazione:
npm install
ng serve

Autore
Giovanni de Giambattista
https://giodegiamba.it
