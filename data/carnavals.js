/* =========================================================================
   EL PORRONET · DADES DELS CARNAVALS
   -------------------------------------------------------------------------
   Cada element de la llista és un any a la línia cronològica.
   Camps disponibles:
     any          (número)  Any del Carnestoltes                 · obligatori
     titol        (text)    Nom/lema de la comparsa              · obligatori
     tipus        (text)    "rua" | "fundacio" | "sense-rua" | "pendent"
     data         (text)    Data de la rua (opcional)
     disfressa    (text)    Descripció de la disfressa
     carrossa     (text)    Descripció de la carrossa
     resum        (text)    Text breu per a la targeta
     descripcio   (text)    Text llarg per al diàleg emergent
     resultat     (text)    Premi o classificació (p. ex. "1r premi")
     distincions  (llista)  Etiquetes: "premi" | "oficial" | "aniversari" | "classificada"
     icona        (text)    Emoji que representa el tema
     galeria      (llista)  [{ src, alt, credit }]  Fotos reals de l'any
     galeriaExterna (url)   Enllaç a una galeria externa
     verificat    (bool)    false = dada pendent de confirmar per l'entitat
     fonts        (llista)  [{ nom, url }]  D'on s'ha tret la informació
   Per afegir fotos: deseu-les a  assets/img/carnavals/<any>/  i afegiu-les
   a "galeria", p. ex.: { src: "assets/img/carnavals/2022/01.jpg", alt: "..." }
   ========================================================================= */

(function () {
  var OLIVET = "https://jaumeolivet.cat/";
  var FONT_OLIVET_INDEX = { nom: "Jaume Olivet · Galeries de comparses adultes", url: OLIVET + "pagines/carnestoltes/comparsa_adulta.html#porronet" };
  var FONT_OLIVET_PARTICIPACIONS = { nom: "Jaume Olivet · Les meves participacions al Carnestoltes", url: OLIVET + "pagines/pagina_carnestoltes.html" };

  window.PORRONET_CARNAVALS = [
    {
      any: 1995,
      tipus: "fundacio",
      titol: "Neix El Porronet",
      icona: "🍷",
      resum: "Un grup de joves de La Llanterna decideix fer camí propi.",
      descripcio: "L'Entitat Cultural El Porronet neix com una escissió de joves membres de La Llanterna, una de les comparses històriques del Carnestoltes de Terrassa. Aquell grup d'amics posa la primera pedra d'una colla que, tres dècades després, continua sortint a la rua any rere any.",
      disfressa: "",
      carrossa: "",
      distincions: [],
      verificat: true,
      fonts: [
        { nom: "Diari de Terrassa (24/02/2017) · «La Llanterna irá delante de la comparsa oficial»", url: "https://www.diarideterrassa.com/terrassa/2017/02/24/llanterna-ira-delante-comparsa-oficial/" }
      ]
    },
    {
      any: 2002,
      titol: "Foc al cos",
      icona: "🔥",
      resum: "Primer premi del concurs de comparses.",
      descripcio: "Una comparsa ben calenta que va convèncer el jurat i ens va donar el primer gran premi de la nostra història.",
      disfressa: "Pendent de documentar.",
      carrossa: "Pendent de documentar.",
      resultat: "1r premi",
      distincions: ["premi"],
      verificat: false,
      fonts: [
        { nom: "Jaume Olivet · Llistat de guanyadors del Carnestoltes de Terrassa", url: OLIVET + "pagines/pagina_carnestoltes.html" }
      ]
    },
    {
      any: 2006,
      titol: "Homes bala",
      icona: "🎪",
      resum: "Homes bala disposats a sortir disparats cap a la festa.",
      descripcio: "Comparsa inspirada en els homes bala del circ.",
      disfressa: "Homes bala de circ.",
      carrossa: "Pendent de documentar.",
      distincions: [],
      verificat: true,
      fonts: [FONT_OLIVET_PARTICIPACIONS]
    },
    {
      any: 2007,
      titol: "Mad Max",
      icona: "🏍️",
      resum: "Un futur postapocalíptic a ritme de Carnestoltes.",
      descripcio: "Comparsa inspirada en l'univers postapocalíptic de Mad Max.",
      disfressa: "Supervivents postapocalíptics a l'estil Mad Max.",
      carrossa: "Pendent de documentar.",
      distincions: [],
      verificat: true,
      fonts: [FONT_OLIVET_PARTICIPACIONS]
    },
    {
      any: 2008,
      titol: "Hiedra",
      icona: "🌿",
      edicio: "XXXI",
      resum: "L'Edifici Gutenberg envaït per l'heura en un futur llunyà.",
      descripcio: "La carrossa imaginava com seria, en un futur llunyà, l'Edifici Gutenberg de Terrassa completament envaït per l'heura.",
      disfressa: "Heura i vegetació enfiladissa.",
      carrossa: "L'Edifici Gutenberg de Terrassa cobert d'heura.",
      distincions: [],
      verificat: true,
      fonts: [
        FONT_OLIVET_PARTICIPACIONS,
        { nom: "Jaume Olivet · Ruta «El somni d'un friki» (Edifici Gutenberg)", url: OLIVET + "pagines_2017/ruta/ruta_20171202_40.html" }
      ]
    },
    {
      any: 2009,
      titol: "Insectos",
      icona: "🐞",
      resum: "Un eixam d'insectes envaeix la rua.",
      descripcio: "Comparsa dedicada al món dels insectes.",
      disfressa: "Insectes de tota mena.",
      carrossa: "Pendent de documentar.",
      distincions: [],
      verificat: true,
      fonts: [FONT_OLIVET_PARTICIPACIONS]
    },
    {
      any: 2010,
      titol: "Chupame les Super Bols",
      icona: "🏆",
      resum: "Primer premi del concurs de comparses del XXXIII Carnestoltes.",
      descripcio: "Amb aquesta comparsa vam guanyar el primer premi del concurs de comparses i, amb ell, el dret a fer la comparsa oficial de l'any següent.",
      disfressa: "Pendent de documentar.",
      carrossa: "Pendent de documentar.",
      resultat: "1r premi",
      distincions: ["premi"],
      verificat: true,
      galeriaExterna: OLIVET + "pagines_2010/carnestoltes/carnestoltes_ruanit_01.html",
      fonts: [
        { nom: "Jaume Olivet · Carnestoltes 2010, rua de nit", url: OLIVET + "pagines_2010/carnestoltes/carnestoltes_ruanit_01.html" },
        { nom: "Nació Digital · «Carnaval republicà» (2011)", url: "https://naciodigital.cat/latorredelpalau/cultura-i-mitjans/carnaval-republicagrave.html" }
      ]
    },
    {
      any: 2011,
      titol: "República del Carnestoltes",
      icona: "🎩",
      resum: "Comparsa oficial: proclamem el President Repubis Anus.",
      descripcio: "Com a guanyadors del 2010, ens va tocar fer la comparsa oficial. Per primera vegada en 34 edicions no hi va haver Rei del Carnestoltes: vam proclamar la República del Carnestoltes amb el President Repubis Anus com a cap de la festa.",
      disfressa: "Pendent de documentar.",
      carrossa: "Carrossa oficial del President Repubis Anus, que encapçalava la rua.",
      resultat: "Comparsa oficial",
      distincions: ["oficial"],
      verificat: true,
      fonts: [
        { nom: "Nació Digital · «Carnaval republicà»", url: "https://naciodigital.cat/latorredelpalau/cultura-i-mitjans/carnaval-republicagrave.html" },
        { nom: "Jaume Olivet · Carnestoltes 2011", url: OLIVET + "pagines_2011/carnestoltes/carnestoltes_2011.html" }
      ]
    },
    {
      any: 2012,
      titol: "Caputeando con Loobas",
      icona: "🐺",
      resum: "Comparsa del XXXV Carnestoltes de Terrassa.",
      descripcio: "Comparsa presentada a la rua adulta del XXXV Carnestoltes de Terrassa.",
      disfressa: "Pendent de documentar.",
      carrossa: "Pendent de documentar.",
      distincions: [],
      verificat: true,
      galeriaExterna: OLIVET + "pagines_2012/carnestoltes/carnestoltes_2012.html",
      fonts: [{ nom: "Jaume Olivet · Carnestoltes 2012", url: OLIVET + "pagines_2012/carnestoltes/carnestoltes_2012.html" }]
    },
    {
      any: 2013,
      titol: "Fogosidad extrema",
      icona: "🌶️",
      resum: "Una comparsa que cremava de passió.",
      descripcio: "Comparsa del XXXVI Carnestoltes de Terrassa, que també va desfilar el diumenge.",
      disfressa: "Pendent de documentar.",
      carrossa: "Pendent de documentar.",
      distincions: [],
      verificat: true,
      galeriaExterna: OLIVET + "pagines_2013/carnestoltes/carnestoltes_2013_e02.html",
      fonts: [FONT_OLIVET_INDEX]
    },
    {
      any: 2014,
      titol: "Xingada de la mort",
      icona: "💀",
      data: "Dissabte 1 de març de 2014",
      resum: "Morts mexicans i una de les comparses més nombroses: unes 150 persones.",
      descripcio: "Vam obrir la rua adulta del XXXVII Carnestoltes amb una comparsa de morts mexicans. Amb unes 150 persones inscrites vam ser la segona comparsa més nombrosa d'aquell any, d'un total de 36 comparses i 2.185 participants. Abans de sortir, sessió de maquillatge col·lectiva al local: uns es maquillaven i altres maquillaven la carrossa.",
      disfressa: "Morts mexicans (calaveres i maquillatge del Dia de Morts).",
      carrossa: "Carrossa d'inspiració mexicana, decorada al mateix local de l'entitat.",
      resultat: "7è classificat",
      distincions: ["classificada"],
      verificat: true,
      galeriaExterna: OLIVET + "pagines_2014/carnestoltes/carnestoltes_2014.html",
      fonts: [
        { nom: "Jaume Olivet · Carnestoltes 2014", url: OLIVET + "pagines_2014/carnestoltes/carnestoltes_2014.html" },
        { nom: "Nació Digital · «La Romeria dels Sants Ovaris, millor comparsa de Terrassa»", url: "https://naciodigital.cat/latorredelpalau/cultura-i-mitjans/la-romeria-dels-sants-ovaris-millor-comparsa-de-terrassa.html" }
      ]
    },
    {
      any: 2015,
      titol: "Cesarea XX",
      icona: "🎭",
      data: "Dissabte 14 de febrer de 2015",
      resum: "Comparsa de la XXXVIII Rua de Carnestoltes.",
      descripcio: "Comparsa presentada a la XXXVIII Rua de Carnestoltes de Terrassa.",
      disfressa: "Pendent de documentar.",
      carrossa: "Pendent de documentar.",
      distincions: [],
      verificat: true,
      galeriaExterna: OLIVET + "pagines_2015/carnestoltes/carnestoltes_2015_050_10_porronet.html",
      fonts: [{ nom: "Jaume Olivet · Carnestoltes 2015", url: OLIVET + "pagines_2015/carnestoltes/carnestoltes_2015_050_10_porronet.html" }]
    },
    {
      any: 2016,
      titol: "Mira't el cul, cipot",
      icona: "🍑",
      resum: "Primer premi del XXXIX Carnestoltes, a ritme dels Village People.",
      descripcio: "El jurat ens va atorgar el primer premi del concurs de comparses de la rua adulta per un muntatge escatològic, presidit per grans màscares al vehicle, en què els nombrosos integrants intentaven fer el que demanava el títol… a ritme dels Village People! Alguns registres també citen aquesta comparsa com «Homes i dones mirall».",
      disfressa: "Disfresses còmiques i escatològiques (alguns records parlen de xurros).",
      carrossa: "Vehicle presidit per grans màscares.",
      resultat: "1r premi",
      distincions: ["premi"],
      verificat: true,
      fonts: [
        { nom: "Diari de Terrassa (07/02/2016) · «El Porronet gana el concurso de comparsas de la rúa»", url: "https://www.diarideterrassa.com/terrassa/2016/02/07/el-porronet-gana-el-concurso-de-comparsas-de-la-rua/" },
        FONT_OLIVET_PARTICIPACIONS
      ]
    },
    {
      any: 2017,
      titol: "Xuxamblea Copular",
      icona: "🗳️",
      resum: "Comparsa oficial… i cedim el primer lloc a La Llanterna pels seus 30 anys.",
      descripcio: "Com a guanyadors del 2016 vam fer la comparsa oficial, la «Xuxamblea Copular» del Carnestoltes. Tradicionalment la comparsa oficial obre la rua, però aquell any vam cedir el primer lloc a La Llanterna, l'entitat d'on vam néixer, que celebrava el seu 30è aniversari. Una setmana després, una versió coordinada pels nostres joves (unes 45 persones) va desfilar també a la rua de Viladecavalls.",
      disfressa: "Pendent de documentar.",
      carrossa: "Carrossa oficial del Carnestoltes.",
      resultat: "Comparsa oficial",
      distincions: ["oficial"],
      verificat: true,
      fonts: [
        { nom: "Diari de Terrassa (24/02/2017) · «La Llanterna irá delante de la comparsa oficial»", url: "https://www.diarideterrassa.com/terrassa/2017/02/24/llanterna-ira-delante-comparsa-oficial/" },
        { nom: "Diari de Terrassa (03/03/2017) · Comparses egarenques a la rua de Viladecavalls", url: "https://www.diarideterrassa.com/terrassa/2017/03/03/comparsas-egarenses-rua-viladecavalls/" }
      ]
    },
    {
      any: 2018,
      titol: "No ens toqueu els ous",
      icona: "🥚",
      data: "10 i 11 de febrer de 2018",
      resum: "Una comparsa amb molta closca.",
      descripcio: "Comparsa del XLI Carnestoltes de Terrassa, que va desfilar a les rues de dissabte i diumenge.",
      disfressa: "Pendent de documentar.",
      carrossa: "Pendent de documentar.",
      distincions: [],
      verificat: true,
      galeriaExterna: OLIVET + "pagines_2018/carnestoltes/carnestoltes_2018_c20_porronet.html",
      fonts: [{ nom: "Jaume Olivet · Carnestoltes 2018", url: OLIVET + "pagines_2018/carnestoltes/carnestoltes_2018_c20_porronet.html" }]
    },
    {
      any: 2019,
      tipus: "pendent",
      titol: "Comparsa 2019",
      icona: "❓",
      resum: "Hi vam participar, però encara no tenim documentat el tema.",
      descripcio: "El Porronet va desfilar a la rua adulta del XLII Carnestoltes de Terrassa (en 12a posició de sortida). Ens falta recuperar el nom de la comparsa: si en tens fotos o records, escriu-nos!",
      disfressa: "Pendent de documentar.",
      carrossa: "Pendent de documentar.",
      distincions: [],
      verificat: false,
      fonts: [{ nom: "Jaume Olivet · Carnestoltes 2019", url: OLIVET + "pagines_2019/carnestoltes/carnestoltes_2019.html" }]
    },
    {
      any: 2020,
      titol: "Que te den por el Paso",
      icona: "🌵",
      data: "Dissabte 22 de febrer de 2020",
      resum: "Una comparsa ambientada en la lluita mexicana.",
      descripcio: "Comparsa ambientada en la lluita mexicana. Va ser l'última rua abans de la pandèmia.",
      disfressa: "Personatges d'inspiració mexicana.",
      carrossa: "Pendent de documentar.",
      distincions: [],
      verificat: true,
      galeriaExterna: OLIVET + "pagines_2020/carnestoltes/20200222_carnestoltes_100_30_porronet.html",
      fonts: [{ nom: "Jaume Olivet · Carnestoltes 2020", url: OLIVET + "pagines_2020/carnestoltes/20200222_carnestoltes_100_30_porronet.html" }]
    },
    {
      any: 2021,
      tipus: "sense-rua",
      titol: "Any sense rua",
      icona: "😷",
      resum: "La pandèmia ens va deixar sense Carnestoltes al carrer.",
      descripcio: "Per culpa de la pandèmia de la COVID-19 no es va poder celebrar la rua. Les ganes de festa es van anar acumulant… i el 2022 van esclatar!",
      disfressa: "",
      carrossa: "",
      distincions: [],
      verificat: true,
      fonts: []
    },
    {
      any: 2022,
      titol: "Ganes de carn, ganes de peix",
      icona: "🐟",
      data: "Dissabte 4 de juny de 2022",
      resum: "Primer premi en el Carnestoltes més estiuenc de la història.",
      descripcio: "«Som El Porronet, portem 28 anys al Carnestoltes de Terrassa i aquest any presentem la comparsa “Ganes de carn, ganes de peix”. Perquè portem dos anys sense la disbauxa del Carnestoltes, perquè tenim ganes de Carnaval, perquè volem sortir d'una vegada per totes i omplir els carrers amb gresca.» El XLV Carnestoltes es va celebrar per primer cop al juny i, d'entre 21 comparses, el jurat ens va donar el primer premi.",
      disfressa: "Peixos amb aletes llargues i afilades.",
      carrossa: "Un gran peix de color ataronjat que movia el cap d'un costat a l'altre.",
      resultat: "1r premi",
      distincions: ["premi"],
      verificat: true,
      galeriaExterna: OLIVET + "pagines_2022/carnestoltes/carnestoltes_2022_0110_porronet.html",
      fonts: [
        { nom: "Món Terrassa (05/06/2022) · «El Porronet, millor comparsa del Carnestoltes de Terrassa 2022»", url: "https://monterrassa.cat/societat/porronet-millor-comparsa-carnestoltes-terrassa-2022-269645/" },
        { nom: "Diari de Terrassa (05/06/2022) · «El Porronet, comparsa guanyadora del Carnestoltes 2022»", url: "https://www.diarideterrassa.com/terrassa/2022/06/05/el-porronet-comparsa-guanyadora-del-carnestoltes-2022-de-terrassa/" },
        { nom: "Jaume Olivet · Carnestoltes 2022", url: OLIVET + "pagines_2022/carnestoltes/carnestoltes_2022_0110_porronet.html" }
      ]
    },
    {
      any: 2023,
      titol: "Ereccions Municipals",
      icona: "🗳️",
      data: "Dissabte 18 de febrer de 2023",
      resum: "Comparsa oficial: un sol partit, el PDT (Porronet de Terrassa), i l'Analdessa Susi Pote.",
      descripcio: "Com a guanyadors del 2022 vam fer la comparsa oficial i vam convertir la rua en una convocatòria «erectoral» amb un sol partit: el PDT, Porronet de Terrassa. Aquell any no hi va haver Rei ni Reina, sinó Analdessa: el personatge no binari Susi Pote, que l'alcalde va investir amb la vara i la banda des del balcó de l'Ajuntament. Una sàtira de com ens veuen els polítics en període electoral… o gairebé sempre.",
      disfressa: "Votants i votantes en plena jornada electoral.",
      carrossa: "Una gran urna electoral que transportava l'Analdessa del Carnestoltes.",
      resultat: "Comparsa oficial",
      distincions: ["oficial"],
      verificat: true,
      galeriaExterna: OLIVET + "pagines_2023/carnestoltes/carnestoltes_2023_0005_porronet.html",
      fonts: [
        { nom: "Món Terrassa (26/01/2023) · Novetats del Carnestoltes 2023", url: "https://monterrassa.cat/cultura/carnestoltes-terrassa-novetats-rues-activitats-311463/" },
        { nom: "Diari de Terrassa (18/02/2023) · «El Carnestoltes torna a omplir els carrers de Terrassa»", url: "https://www.diarideterrassa.com/terrassa/2023/02/18/el-carnestoltes-torna-a-omplir-els-carrers-de-terrassa/" },
        { nom: "Jaume Olivet · Carnestoltes 2023", url: OLIVET + "pagines_2023/carnestoltes/carnestoltes_2023_0005_porronet.html" }
      ]
    },
    {
      any: 2024,
      titol: "Melic's Pelusa",
      icona: "🌀",
      data: "Dissabte 10 de febrer de 2024",
      resum: "La borrissol del melic, protagonista de la rua.",
      descripcio: "Comparsa de la rua adulta del XLVII Carnestoltes de Terrassa.",
      disfressa: "Pendent de documentar.",
      carrossa: "Pendent de documentar.",
      distincions: [],
      verificat: true,
      galeriaExterna: OLIVET + "pagines_2024/carnestoltes/carnestoltes_20240210_20_ruaadulta_0160_porronet.html",
      fonts: [{ nom: "Jaume Olivet · Carnestoltes 2024", url: OLIVET + "pagines_2024/carnestoltes/carnestoltes_20240210_20_ruaadulta_0160_porronet.html" }]
    },
    {
      any: 2025,
      titol: "El Music-Anal",
      icona: "🎤",
      data: "Dissabte 1 de març de 2025",
      resum: "30è aniversari! Disfresses inspirades en els grans musicals.",
      descripcio: "Vam celebrar els nostres 30 anys amb un homenatge als musicals més famosos, com «Cantant sota la pluja» (Singin' in the Rain), i molts altres que el públic havia d'endevinar. Transgressió, reivindicació, gresca, rialles i bon rotllo: l'essència del Carnestoltes de Terrassa.",
      disfressa: "Personatges dels grans musicals.",
      carrossa: "Pendent de documentar.",
      resultat: "7è classificat",
      distincions: ["aniversari", "classificada"],
      verificat: true,
      galeriaExterna: OLIVET + "pagines_2025/carnestoltes/carnestoltes_20250301_0140_porronet.html",
      fonts: [
        { nom: "Jaume Olivet · Carnestoltes 2025 (rua)", url: OLIVET + "pagines_2025/carnestoltes/carnestoltes_20250301_0140_porronet.html" },
        { nom: "Jaume Olivet · Carnestoltes 2025 (premis)", url: OLIVET + "pagines_2025/carnestoltes/carnestoltes_20250302_0001_premis_2.html" }
      ]
    },
    {
      any: 2026,
      titol: "Cremats",
      icona: "🚒",
      data: "Dissabte 14 de febrer de 2026",
      resum: "Crítica a la mala gestió dels incendis. 4a posició!",
      descripcio: "Al XLIX Carnestoltes de Terrassa, amb 25 comparses i 2.189 participants, vam sortir amb «Cremats», una crítica a la mala gestió dels incendis. El jurat ens va situar en quarta posició.",
      disfressa: "Pendent de documentar.",
      carrossa: "Pendent de documentar.",
      resultat: "4t classificat",
      distincions: ["classificada"],
      verificat: true,
      galeriaExterna: OLIVET + "pagines_2026/carnestoltes/carnestoltes_20260214_1160_porronet.html",
      fonts: [
        { nom: "Jaume Olivet · Carnestoltes 2026", url: OLIVET + "pagines_2026/carnestoltes/carnestoltes_20260214_1160_porronet.html" },
        { nom: "Món Terrassa · Premiats del Carnestoltes 2026", url: "https://monterrassa.cat/cultura/carnestoltes-corona-comparsa-carnivals-antitaurina-502132/" }
      ]
    }
  ];
})();
