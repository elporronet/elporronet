/* =========================================================================
   EL PORRONET · CONFIGURACIÓ GENERAL DE LA WEB
   -------------------------------------------------------------------------
   Aquí es defineixen els TEXTOS, les DADES DE CONTACTE, les XARXES SOCIALS,
   el CARNAVAL EN CURS i el COMPORTAMENT de la línia cronològica.
   - Els colors, tipografies i mides són a  css/variables.css
   - Les dades de cada any de carnaval són a  data/carnavals.js
   Per deixar un camp buit, feu servir "" (cometes buides).
   ========================================================================= */

window.PORRONET_CONFIG = {

  /* ---------- Idiomes ---------- */
  idiomes: {
    defecte: "ca",          // carrega sempre per defecte en català (CAT)
    persistir: false        // true = recorda l'idioma triat entre visites
  },

  /* ---------- Identitat ---------- */
  entitat: {
    nom: "El Porronet",
    nomComplet: "Entitat Cultural El Porronet de Terrassa",
    lema: "Gresca, sàtira i bon rotllo al Carnestoltes de Terrassa des del 1995",
    ciutat: "Terrassa",
    anyFundacio: 1995,
    logo: "assets/img/elporronetlogo.PNG"
  },

  /* ---------- Menú de navegació (ordre i textos) ---------- */
  menu: [
    { id: "carnaval", text: "Carnaval 2027" },
    { id: "qui-som", text: "Qui som" },
    { id: "historia", text: "La nostra història" },
    { id: "trivia", text: "Trivial" },
    { id: "xarxes", text: "Xarxes" },
    { id: "contacte", text: "Contacte" }
  ],

  /* ---------- Portada (hero) ---------- */
  hero: {
    titol: "El Porronet",
    subtitol: "Comparsa del Carnestoltes de Terrassa",
    text: "Més de trenta anys omplint els carrers de color, disfresses, carrosses i molta gresca. Som una entitat sense ànim de lucre feta per amigues, amics i famílies que ho donen tot cada febrer.",
    botoPrincipal: { text: "Què preparem per al 2027?", enllac: "#carnaval" },
    botoSecundari: { text: "Descobreix la nostra història", enllac: "#historia" },
    videoFons: {
      mp4: "assets/video/hero.mp4?v=2",
      webm: "assets/video/hero.webm?v=2",
      poster: "assets/img/hero-poster.png"
    },
    imatgeFons: ""          // alternativa estàtica si es deixa videoFons buit
  },

  /* ---------- Carnaval en curs (secció principal) ---------- */
  carnavalActual: {
    any: 2027,
    edicio: "L",            // 50a edició del Carnestoltes de Terrassa
    titolSeccio: "Carnestoltes de Terrassa 2027",
    subtitol: "50a edició · el Carnestoltes fa mig segle i nosaltres hi tornem a ser!",
    // Data i hora (hora local) de la rua adulta, per al compte enrere
    dataRua: "2027-02-06T18:00:00+01:00",
    estatProposta: "secret",     // "secret" | "revelada"
    proposta: {
      titol: "Top secret!",
      descripcio: "La nova comparsa ja s'està coent al local: disfresses, carrossa i coreografia. El tema el revelarem molt aviat… Estigues atent a les nostres xarxes!",
      imatge: ""
    },
    destacats: [
      { icona: "🎭", titol: "Comparsa oficial 2027", text: "Carnivals, guanyadors del Carnestoltes 2026 amb «La última cornada… y no de placer»." },
      { icona: "🔥", titol: "D'on venim", text: "El 2026 vam sortir amb «Cremats», una crítica a la mala gestió dels incendis, i vam quedar en 4a posició." },
      { icona: "🙋", titol: "Vols sortir amb nosaltres?", text: "Les inscripcions per a la comparsa s'obren unes setmanes abans de la rua. Escriu-nos i t'avisem!" }
    ],
    agenda: [
      { data: "Dijous 4 de febrer", titol: "Dijous Gras", text: "Comença la setmana de Carnestoltes." },
      { data: "Dissabte 6 de febrer", titol: "Rua adulta", text: "La gran desfilada de comparses pel centre de Terrassa. Ens hi veiem!" },
      { data: "Dissabte 6 de febrer (nit)", titol: "Ball de Màscares", text: "Revetlla al Recinte Firal i lliurament de premis." },
      { data: "Diumenge 7 de febrer", titol: "Rua infantil", text: "La rua de les escoles i les famílies." },
      { data: "Dimecres 10 de febrer", titol: "Dimecres de Cendra", text: "Enterrament del Carnestoltes i sardinada." }
    ],
    avisAgenda: "Dates orientatives segons el calendari del Carnaval 2027. Consulteu el programa oficial quan es publiqui."
  },

  /* ---------- Qui som (origen i formació) ---------- */
  quiSom: {
    titol: "Qui som",
    paragrafs: [
      "L'Entitat Cultural El Porronet va néixer l'any 1995 a Terrassa, quan un grup de joves de La Llanterna —una altra comparsa històrica de la ciutat— va decidir fer camí propi. Aquella escissió de gent jove amb ganes de festa és l'origen d'una de les colles més emblemàtiques del Carnestoltes terrassenc.",
      "Des d'aleshores no hem faltat gairebé mai a la rua adulta. Hem crescut fins a ser una de les comparses més nombroses —el 2014 vam desfilar unes 150 persones— i hem fet de la sàtira, la transgressió, l'humor i la crítica social la nostra marca de la casa.",
      "Al nostre local, unes setmanes abans de cada rua, cosim disfresses, construïm la carrossa, assagem la coreografia i ens maquillem tots plegats. Som una entitat sense ànim de lucre i el que ens mou és passar-ho bé i que tothom ho passi bé."
    ],
    imatge: "",                   // opcional: "assets/img/qui-som.jpg"
    xifres: [
      { valor: "1995", text: "any de naixement" },
      { valor: "30+", text: "anys de Carnestoltes" },
      { valor: "4", text: "primers premis" },
      { valor: "3", text: "cops comparsa oficial" }
    ],
    fites: [
      { any: "1995", text: "Naixement de l'entitat a partir d'un grup de joves de La Llanterna." },
      { any: "2002", text: "Primer premi de comparses amb «Foc al cos»." },
      { any: "2010", text: "Primer premi de comparses amb «Chupame les Super Bols»." },
      { any: "2011", text: "Comparsa oficial: proclamem la República del Carnestoltes amb el President Repubis Anus." },
      { any: "2016", text: "Primer premi amb «Mira't el cul, cipot», a ritme dels Village People." },
      { any: "2017", text: "Comparsa oficial amb la «Xuxamblea Copular»." },
      { any: "2022", text: "Primer premi en el Carnestoltes d'estiu amb «Ganes de carn, ganes de peix»." },
      { any: "2023", text: "Comparsa oficial amb les «Ereccions Municipals» i l'Analdessa Susi Pote." },
      { any: "2025", text: "Celebrem el 30è aniversari amb «El Music-Anal»." }
    ]
  },

  /* ---------- Història (línia cronològica) ---------- */
  historia: {
    titol: "La nostra història",
    intro: "Fes lliscar la línia del temps, tria un any i descobreix quina disfressa i quina carrossa vam portar. Fes clic a qualsevol targeta per veure'n els detalls i la galeria.",
    // Comportament de la línia cronològica
    autoDesplacament: true,          // animació de moviment lateral automàtic
    velocitatAuto: 0.45,             // píxels per fotograma (aprox. 27 px/s)
    pausaDespresInteraccio: 6000,    // ms d'espera abans de reprendre l'auto-desplaçament
    ordre: "ascendent",              // "ascendent" (antic → nou) o "descendent"
    iniciarAlFinal: false,           // true = la línia comença mostrant l'any més recent
    imatgesProvisionals: true,       // genera il·lustracions provisionals si un any no té fotos
    mostrarFonts: true               // mostra les fonts d'informació a cada diàleg
  },

  /* ---------- Trivial del Carnestoltes i El Porronet ---------- */
  trivia: {
    titol: "Trivial porroner i del Carnestoltes",
    intro: "Creus que coneixes bé El Porronet i el Carnestoltes de Terrassa? Posa't a prova amb 20 preguntes tretes de la nostra història i dels mitjans locals!"
  },

  /* ---------- Xarxes socials ---------- */
  // Deixeu "url" buida per mostrar la xarxa com a "Properament".
  xarxes: {
    titol: "Segueix-nos",
    intro: "Fotos, vídeos, assajos i tota la prèvia de la rua. Uneix-te a la família porronera!",
    llista: [
      { nom: "Instagram", icona: "instagram", url: "", usuari: "" },
      { nom: "Facebook", icona: "facebook", url: "", usuari: "" },
      { nom: "TikTok", icona: "tiktok", url: "", usuari: "" },
      { nom: "YouTube", icona: "youtube", url: "", usuari: "" },
      { nom: "WhatsApp", icona: "whatsapp", url: "", usuari: "Canal de difusió" }
    ],
    enllacosInteres: [
      { nom: "Carnestoltes de Terrassa (Ajuntament)", url: "https://www.terrassa.cat/carnestoltes-historia" },
      { nom: "Carnestoltes Terrassa a X (@CarnestoltesTRS)", url: "https://x.com/CarnestoltesTRS" },
      { nom: "Galeries d'El Porronet · Jaume Olivet", url: "https://jaumeolivet.cat/pagines/carnestoltes/comparsa_adulta.html#porronet" }
    ]
  },

  /* ---------- Contacte ---------- */
  contacte: {
    titol: "Contacte",
    intro: "Vols sortir a la comparsa, col·laborar amb nosaltres o proposar-nos alguna activitat? Escriu-nos!",
    correu: "entitatculturalelporronet@gmail.com",
    telefon: "",
    adreca: "Carrer de Castellsapera, 80, LO-3",
    codiPostal: "08227",
    poblacio: "Terrassa",
    mapaEnllac: "https://www.openstreetmap.org/search?query=Carrer%20de%20Castellsapera%2080%2C%2008227%20Terrassa",
    assumpteCorreu: "Contacte des de la web d'El Porronet"
  },

  /* ---------- Peu de pàgina ---------- */
  peu: {
    text: "Entitat Cultural El Porronet de Terrassa · Entitat sense ànim de lucre",
    avisImatges: "Les il·lustracions marcades com a provisionals se substituiran per fotografies de l'entitat."
  }
};
