/* =========================================================================
   EL PORRONET · SISTEMA MULTILINGÜE (CAT / ESP / ENG)
   -------------------------------------------------------------------------
   Idioma per defecte en carregar la web: Català ("ca" · CAT).
   Inclou les banderes SVG (Senyera, Espanya, Regne Unit), tots els textos
   d'interfície i les traduccions completes de continguts i carnavals.
   ========================================================================= */

(function () {
  "use strict";

  var IDIOMES = [
    { codi: "ca", etiqueta: "CAT", nom: "Català", htmlLang: "ca", locale: "ca-ES" },
    { codi: "es", etiqueta: "ESP", nom: "Español", htmlLang: "es", locale: "es-ES" },
    { codi: "en", etiqueta: "ENG", nom: "English", htmlLang: "en", locale: "en-GB" }
  ];

  /* Banderes SVG nítides (funcionen igual a Windows, Mac, iOS i Android) */
  function banderaSvg(codi) {
    if (codi === "ca") {
      /* Senyera catalana */
      return (
        '<svg class="idioma-bandera" viewBox="0 0 27 18" aria-hidden="true">' +
          '<rect width="27" height="18" fill="#fcdd09"/>' +
          '<rect y="2" width="27" height="2" fill="#da121a"/>' +
          '<rect y="6" width="27" height="2" fill="#da121a"/>' +
          '<rect y="10" width="27" height="2" fill="#da121a"/>' +
          '<rect y="14" width="27" height="2" fill="#da121a"/>' +
        "</svg>"
      );
    }
    if (codi === "es") {
      /* Bandera d'Espanya */
      return (
        '<svg class="idioma-bandera" viewBox="0 0 27 18" aria-hidden="true">' +
          '<rect width="27" height="18" fill="#aa151b"/>' +
          '<rect y="4.5" width="27" height="9" fill="#f1bf00"/>' +
          '<rect x="6.2" y="6.8" width="2.6" height="4.4" rx="1" fill="#aa151b"/>' +
        "</svg>"
      );
    }
    /* Bandera del Regne Unit (Union Jack) per a ENG */
    return (
      '<svg class="idioma-bandera" viewBox="0 0 27 18" aria-hidden="true">' +
        '<rect width="27" height="18" fill="#012169"/>' +
        '<path d="M0,0 L27,18 M27,0 L0,18" stroke="#ffffff" stroke-width="3.6"/>' +
        '<path d="M0,0 L27,18 M27,0 L0,18" stroke="#c8102e" stroke-width="1.8"/>' +
        '<path d="M13.5,0 V18 M0,9 H27" stroke="#ffffff" stroke-width="5.6"/>' +
        '<path d="M13.5,0 V18 M0,9 H27" stroke="#c8102e" stroke-width="3.2"/>' +
      "</svg>"
    );
  }

  /* ---------------- Textos fixos de la interfície ---------------- */
  var UI = {
    ca: {
      pageTitle: "El Porronet · Comparsa del Carnestoltes de Terrassa",
      metaDescription: "Entitat Cultural El Porronet de Terrassa: comparsa del Carnestoltes de Terrassa des del 1995. Història, disfresses, carrosses, premis, xarxes i contacte.",
      skipContent: "Salta al contingut",
      brandHomeAria: "El Porronet, anar a l'inici",
      openMenuAria: "Obre el menú",
      mainMenuAria: "Menú principal",
      langSelectorAria: "Selector d'idioma",

      carnavalEyebrow: "El carnaval en curs",
      countdownTitle: "Compte enrere per a la rua",
      countdownLive: "🎉 Ja som en ple Carnestoltes! Ens veiem a la rua!",
      unitDay: "dia",
      unitDays: "dies",
      unitHours: "hores",
      unitMinutes: "minuts",
      unitSeconds: "segons",
      ourTroupe: "La nostra comparsa",
      agendaTitle: "Agenda de la setmana de Carnestoltes",

      aboutEyebrow: "Origen i formació",
      aboutImgAlt: "Preparatius de disfresses i carrossa al local d'El Porronet",
      milestonesTitle: "Fites destacades",
      milestoneJumpTitle: "Obre l'any {any} a la cronologia",

      historyEyebrow: "Any rere any",
      jumpYearAria: "Salta a un any",
      prevYearsAria: "Anys anteriors",
      nextYearsAria: "Anys següents",
      pauseAutoAria: "Atura el desplaçament automàtic",
      resumeAutoAria: "Reprèn el desplaçament automàtic",
      timelineRegionAria: "Línia cronològica dels carnavals. Feu servir les fletxes per desplaçar-vos.",
      timelineHelp: "Arrossega, fes servir la roda del ratolí o les fletxes per moure't pel temps.",

      firstPrize: "1r premi",
      officialTroupe: "Comparsa oficial",
      anniversary30: "30è aniversari",
      toComplete: "Per completar",
      photoSingular: "foto",
      photoPlural: "fotos",
      visualGallery: "Galeria visual",
      costumeShort: "Disfressa",
      costumePendingShort: "Pendent de documentar",
      viewDetailsGallery: "Veure detalls i galeria",
      cardAria: "{any}: {titol}. Obre els detalls i la galeria",

      editionSuffix: "Carnestoltes de Terrassa",
      costumeLabel: "Disfressa",
      floatLabel: "Carrossa i posada en escena",
      pendingDoc: "Pendent de documentar.",
      screenGalleryTitle: "Galeria en pantalla",
      provisionalNotice: "Aquestes làmines són provisionals fins que s'hi incorporin les fotografies de l'arxiu de l'entitat.",
      openFullscreenGallery: "🔍 Obre la galeria a pantalla completa ({n})",
      externalPhotoReport: "📸 Reportatge fotogràfic extern ↗",
      viewExternalPhotoReport: "📸 Veure reportatge fotogràfic extern ↗",
      sourcesTitle: "Fonts documentals",
      zoomImageAria: "Amplia a pantalla completa: {alt}",
      imageN: "Imatge {n}",
      prevYearBtn: "‹ Any anterior",
      nextYearBtn: "Any següent ›",
      yearNavAria: "Navegació entre anys",
      closeAria: "Tanca",

      svgDefaultSubtitle: "CARNESTOLTES DE TERRASSA",
      svgProvisionalNote: "Il·lustració provisional · El Porronet",
      svgPlate1Alt: "Làmina commemorativa de «{titol}» ({any})",
      svgPlate1Credit: "Il·lustració provisional (pendent d'afegir fotos de l'arxiu de l'entitat)",
      svgCostumeHeader: "LA DISFRESSA · {any}",
      svgCostumeFallback: "Vestuari artesanal preparat per la colla al local.",
      svgCostumeAlt: "Fitxa visual de la disfressa de «{titol}» ({any})",
      svgCostumeCredit: "Fitxa visual de la disfressa · Il·lustració provisional",
      svgFloatHeader: "LA CARROSSA · {any}",
      svgFloatFallback: "Carrossa i posada en escena a la rua adulta de Terrassa.",
      svgFloatAlt: "Fitxa visual de la carrossa de «{titol}» ({any})",
      svgFloatCredit: "Fitxa visual de la carrossa · Il·lustració provisional",

      galleryAria: "Galeria d'imatges",
      closeGalleryAria: "Tanca la galeria",
      prevImgAria: "Imatge anterior",
      nextImgAria: "Imatge següent",
      showImgAria: "Mostra la imatge {n}",

      socialEyebrow: "Xarxes socials",
      comingSoon: "Properament",
      usefulLinksTitle: "Enllaços d'interès",

      triviaEyebrow: "Posa't a prova",
      triviaStartTitle: "Què en saps d'El Porronet i el Carnestoltes?",
      triviaStartDesc: "Respon totes les preguntes triant l'única resposta correcta de cada una. Quan acabis, descobriràs quin grau d'esperit porroner tens!",
      triviaStatQuestions: "preguntes",
      triviaStatOptions: "opcions",
      triviaStatCorrect: "correcta",
      triviaStartBtn: "Comença el Trivial",
      triviaQuestionOf: "Pregunta {current} de {total}",
      triviaOptionsAria: "Opcions de resposta",
      triviaPrevBtn: "‹ Anterior",
      triviaNextBtn: "Següent ›",
      triviaFinishBtn: "Veure el resultat",
      triviaGoMissingBtn: "Pregunta pendent ›",
      triviaAnsweredCount: "{answered} de {total} respostes",
      triviaStepsAria: "Navegació entre preguntes",
      triviaJumpQuestionAria: "Ves a la pregunta {n}",
      triviaScoreLabel: "{score} encerts de {total} ({pct}%)",
      triviaPlayAgainBtn: "Torna a jugar",
      triviaShowReviewBtn: "Revisa les respostes",
      triviaHideReviewBtn: "Amaga la revisió",
      triviaReviewTitle: "Repàs de les 20 preguntes",
      triviaYourAnswer: "La teva resposta",
      triviaCorrectAnswer: "Resposta correcta",

      contactEyebrow: "Parlem?",
      emailTitle: "Correu electrònic",
      sendEmailBtn: "Envia'ns un correu",
      venueTitle: "El nostre local",
      showMapBtn: "Mostra al mapa ↗",
      phoneTitle: "Telèfon",
      callUsBtn: "Truca'ns",
      municipalRegTitle: "Registre municipal",
      municipalRegText: "Inscrita al directori d'entitats culturals de l'Ajuntament de Terrassa com a entitat sense ànim de lucre.",
      municipalRegBtn: "Fitxa a Espai Entitats ↗",

      rightsReserved: "Tots els drets reservats."
    },

    es: {
      pageTitle: "El Porronet · Comparsa del Carnaval de Terrassa",
      metaDescription: "Entitat Cultural El Porronet de Terrassa: comparsa del Carnaval de Terrassa desde 1995. Historia, disfraces, carrozas, premios, redes y contacto.",
      skipContent: "Saltar al contenido",
      brandHomeAria: "El Porronet, ir al inicio",
      openMenuAria: "Abrir el menú",
      mainMenuAria: "Menú principal",
      langSelectorAria: "Selector de idioma",

      carnavalEyebrow: "El carnaval en curso",
      countdownTitle: "Cuenta atrás para la rúa",
      countdownLive: "🎉 ¡Ya estamos en pleno Carnaval! ¡Nos vemos en la rúa!",
      unitDay: "día",
      unitDays: "días",
      unitHours: "horas",
      unitMinutes: "minutos",
      unitSeconds: "segundos",
      ourTroupe: "Nuestra comparsa",
      agendaTitle: "Agenda de la semana de Carnaval",

      aboutEyebrow: "Origen y formación",
      aboutImgAlt: "Preparativos de disfraces y carroza en el local de El Porronet",
      milestonesTitle: "Hitos destacados",
      milestoneJumpTitle: "Abrir el año {any} en la cronología",

      historyEyebrow: "Año tras año",
      jumpYearAria: "Saltar a un año",
      prevYearsAria: "Años anteriores",
      nextYearsAria: "Años siguientes",
      pauseAutoAria: "Detener el desplazamiento automático",
      resumeAutoAria: "Reanudar el desplazamiento automático",
      timelineRegionAria: "Línea cronológica de los carnavales. Usa las flechas para desplazarte.",
      timelineHelp: "Arrastra, usa la rueda del ratón o las flechas para moverte por el tiempo.",

      firstPrize: "1.er premio",
      officialTroupe: "Comparsa oficial",
      anniversary30: "30.º aniversario",
      toComplete: "Por completar",
      photoSingular: "foto",
      photoPlural: "fotos",
      visualGallery: "Galería visual",
      costumeShort: "Disfraz",
      costumePendingShort: "Pendiente de documentar",
      viewDetailsGallery: "Ver detalles y galería",
      cardAria: "{any}: {titol}. Abrir detalles y galería",

      editionSuffix: "Carnaval de Terrassa",
      costumeLabel: "Disfraz",
      floatLabel: "Carroza y puesta en escena",
      pendingDoc: "Pendiente de documentar.",
      screenGalleryTitle: "Galería en pantalla",
      provisionalNotice: "Estas láminas son provisionales hasta que se incorporen las fotografías del archivo de la entidad.",
      openFullscreenGallery: "🔍 Abrir galería a pantalla completa ({n})",
      externalPhotoReport: "📸 Reportaje fotográfico externo ↗",
      viewExternalPhotoReport: "📸 Ver reportaje fotográfico externo ↗",
      sourcesTitle: "Fuentes documentales",
      zoomImageAria: "Ampliar a pantalla completa: {alt}",
      imageN: "Imagen {n}",
      prevYearBtn: "‹ Año anterior",
      nextYearBtn: "Año siguiente ›",
      yearNavAria: "Navegación entre años",
      closeAria: "Cerrar",

      svgDefaultSubtitle: "CARNAVAL DE TERRASSA",
      svgProvisionalNote: "Ilustración provisional · El Porronet",
      svgPlate1Alt: "Lámina conmemorativa de «{titol}» ({any})",
      svgPlate1Credit: "Ilustración provisional (pendiente de añadir fotos del archivo de la entidad)",
      svgCostumeHeader: "EL DISFRAZ · {any}",
      svgCostumeFallback: "Vestuario artesanal preparado por la comparsa en el local.",
      svgCostumeAlt: "Ficha visual del disfraz de «{titol}» ({any})",
      svgCostumeCredit: "Ficha visual del disfraz · Ilustración provisional",
      svgFloatHeader: "LA CARROZA · {any}",
      svgFloatFallback: "Carroza y puesta en escena en la rúa adulta de Terrassa.",
      svgFloatAlt: "Ficha visual de la carroza de «{titol}» ({any})",
      svgFloatCredit: "Ficha visual de la carroza · Ilustración provisional",

      galleryAria: "Galería de imágenes",
      closeGalleryAria: "Cerrar la galería",
      prevImgAria: "Imagen anterior",
      nextImgAria: "Imagen siguiente",
      showImgAria: "Mostrar la imagen {n}",

      socialEyebrow: "Redes sociales",
      comingSoon: "Próximamente",
      usefulLinksTitle: "Enlaces de interés",

      triviaEyebrow: "Ponte a prueba",
      triviaStartTitle: "¿Cuánto sabes de El Porronet y el Carnaval?",
      triviaStartDesc: "Responde todas las preguntas eligiendo la única opción correcta de cada una. Al finalizar, descubrirás tu nivel de espíritu porronero.",
      triviaStatQuestions: "preguntas",
      triviaStatOptions: "opciones",
      triviaStatCorrect: "correcta",
      triviaStartBtn: "Empezar el Trivial",
      triviaQuestionOf: "Pregunta {current} de {total}",
      triviaOptionsAria: "Opciones de respuesta",
      triviaPrevBtn: "‹ Anterior",
      triviaNextBtn: "Siguiente ›",
      triviaFinishBtn: "Ver el resultado",
      triviaGoMissingBtn: "Pregunta pendiente ›",
      triviaAnsweredCount: "{answered} de {total} respondidas",
      triviaStepsAria: "Navegación entre preguntas",
      triviaJumpQuestionAria: "Ir a la pregunta {n}",
      triviaScoreLabel: "{score} aciertos de {total} ({pct}%)",
      triviaPlayAgainBtn: "Volver a jugar",
      triviaShowReviewBtn: "Revisar respuestas",
      triviaHideReviewBtn: "Ocultar revisión",
      triviaReviewTitle: "Repaso de las 20 preguntas",
      triviaYourAnswer: "Tu respuesta",
      triviaCorrectAnswer: "Respuesta correcta",

      contactEyebrow: "¿Hablamos?",
      emailTitle: "Correo electrónico",
      sendEmailBtn: "Envíanos un correo",
      venueTitle: "Nuestro local",
      showMapBtn: "Ver en el mapa ↗",
      phoneTitle: "Teléfono",
      callUsBtn: "Llámanos",
      municipalRegTitle: "Registro municipal",
      municipalRegText: "Inscrita en el directorio de entidades culturales del Ayuntamiento de Terrassa como entidad sin ánimo de lucro.",
      municipalRegBtn: "Ficha en Espai Entitats ↗",

      rightsReserved: "Todos los derechos reservados."
    },

    en: {
      pageTitle: "El Porronet · Terrassa Carnival Troupe",
      metaDescription: "Entitat Cultural El Porronet de Terrassa: non-profit Terrassa Carnival troupe founded in 1995. History, costumes, floats, awards, social media and contact.",
      skipContent: "Skip to content",
      brandHomeAria: "El Porronet, go to top",
      openMenuAria: "Open menu",
      mainMenuAria: "Main menu",
      langSelectorAria: "Language selector",

      carnavalEyebrow: "Current Carnival",
      countdownTitle: "Countdown to the parade",
      countdownLive: "🎉 Carnival is here! See you at the parade!",
      unitDay: "day",
      unitDays: "days",
      unitHours: "hours",
      unitMinutes: "minutes",
      unitSeconds: "seconds",
      ourTroupe: "Our troupe",
      agendaTitle: "Carnival week schedule",

      aboutEyebrow: "Origins & background",
      aboutImgAlt: "Preparing costumes and the float at El Porronet's workshop",
      milestonesTitle: "Key milestones",
      milestoneJumpTitle: "Open year {any} in the timeline",

      historyEyebrow: "Year after year",
      jumpYearAria: "Jump to a year",
      prevYearsAria: "Earlier years",
      nextYearsAria: "Later years",
      pauseAutoAria: "Pause automatic scrolling",
      resumeAutoAria: "Resume automatic scrolling",
      timelineRegionAria: "Chronological carnival timeline. Use left and right arrow keys to scroll.",
      timelineHelp: "Drag, use your mouse wheel, or press the arrow keys to travel through time.",

      firstPrize: "1st prize",
      officialTroupe: "Official troupe",
      anniversary30: "30th anniversary",
      toComplete: "To be completed",
      photoSingular: "photo",
      photoPlural: "photos",
      visualGallery: "Visual gallery",
      costumeShort: "Costume",
      costumePendingShort: "Pending documentation",
      viewDetailsGallery: "View details & gallery",
      cardAria: "{any}: {titol}. Open details and gallery",

      editionSuffix: "Terrassa Carnival",
      costumeLabel: "Costume",
      floatLabel: "Float & staging",
      pendingDoc: "Pending documentation.",
      screenGalleryTitle: "On-screen gallery",
      provisionalNotice: "These illustrations are placeholders until photographs from the association's archive are added.",
      openFullscreenGallery: "🔍 Open full-screen gallery ({n})",
      externalPhotoReport: "📸 External photo report ↗",
      viewExternalPhotoReport: "📸 View external photo report ↗",
      sourcesTitle: "Documentary sources",
      zoomImageAria: "View full screen: {alt}",
      imageN: "Image {n}",
      prevYearBtn: "‹ Previous year",
      nextYearBtn: "Next year ›",
      yearNavAria: "Navigate between years",
      closeAria: "Close",

      svgDefaultSubtitle: "TERRASSA CARNIVAL",
      svgProvisionalNote: "Provisional illustration · El Porronet",
      svgPlate1Alt: "Commemorative plate for «{titol}» ({any})",
      svgPlate1Credit: "Provisional illustration (pending archive photographs)",
      svgCostumeHeader: "THE COSTUME · {any}",
      svgCostumeFallback: "Handcrafted costumes made by the troupe at our workshop.",
      svgCostumeAlt: "Costume visual card for «{titol}» ({any})",
      svgCostumeCredit: "Costume visual card · Provisional illustration",
      svgFloatHeader: "THE FLOAT · {any}",
      svgFloatFallback: "Float and street performance at the Terrassa main parade.",
      svgFloatAlt: "Float visual card for «{titol}» ({any})",
      svgFloatCredit: "Float visual card · Provisional illustration",

      galleryAria: "Image gallery",
      closeGalleryAria: "Close gallery",
      prevImgAria: "Previous image",
      nextImgAria: "Next image",
      showImgAria: "Show image {n}",

      socialEyebrow: "Social media",
      comingSoon: "Coming soon",
      usefulLinksTitle: "Useful links",

      triviaEyebrow: "Test your knowledge",
      triviaStartTitle: "How well do you know El Porronet & Terrassa Carnival?",
      triviaStartDesc: "Answer all 20 questions by picking the single correct option for each. Once you finish, you'll get your final score and Carnival rank!",
      triviaStatQuestions: "questions",
      triviaStatOptions: "answers",
      triviaStatCorrect: "correct",
      triviaStartBtn: "Start the Trivia",
      triviaQuestionOf: "Question {current} of {total}",
      triviaOptionsAria: "Answer options",
      triviaPrevBtn: "‹ Previous",
      triviaNextBtn: "Next ›",
      triviaFinishBtn: "See final result",
      triviaGoMissingBtn: "Unanswered question ›",
      triviaAnsweredCount: "{answered} of {total} answered",
      triviaStepsAria: "Question navigation",
      triviaJumpQuestionAria: "Go to question {n}",
      triviaScoreLabel: "{score} correct out of {total} ({pct}%)",
      triviaPlayAgainBtn: "Play again",
      triviaShowReviewBtn: "Review answers",
      triviaHideReviewBtn: "Hide review",
      triviaReviewTitle: "Review of all 20 questions",
      triviaYourAnswer: "Your answer",
      triviaCorrectAnswer: "Correct answer",

      contactEyebrow: "Let's talk!",
      emailTitle: "Email",
      sendEmailBtn: "Send us an email",
      venueTitle: "Our workshop",
      showMapBtn: "View on map ↗",
      phoneTitle: "Phone",
      callUsBtn: "Call us",
      municipalRegTitle: "Municipal registry",
      municipalRegText: "Registered in the Terrassa City Council cultural associations directory as a non-profit organization.",
      municipalRegBtn: "View on Espai Entitats ↗",

      rightsReserved: "All rights reserved."
    }
  };

  /* ---------------- Traduccions de continguts (config.js) ---------------- */
  var CONTINGUT = {
    es: {
      menu: [
        { id: "carnaval", text: "Carnaval 2027" },
        { id: "qui-som", text: "Quiénes somos" },
        { id: "historia", text: "Nuestra historia" },
        { id: "trivia", text: "Trivial" },
        { id: "xarxes", text: "Redes" },
        { id: "contacte", text: "Contacto" }
      ],
      hero: {
        titol: "El Porronet",
        subtitol: "Comparsa del Carnaval de Terrassa",
        text: "Más de treinta años llenando las calles de color, disfraces, carrozas y mucha juerga. Somos una entidad sin ánimo de lucro formada por amigas, amigos y familias que lo dan todo cada febrero.",
        botoPrincipal: { text: "¿Qué preparamos para 2027?", enllac: "#carnaval" },
        botoSecundari: { text: "Descubre nuestra historia", enllac: "#historia" }
      },
      carnavalActual: {
        titolSeccio: "Carnaval de Terrassa 2027",
        subtitol: "50.ª edición · ¡el Carnaval cumple medio siglo y nosotros volvemos a salir!",
        proposta: {
          titol: "¡Top secret!",
          descripcio: "La nueva comparsa ya se está cociendo en el local: disfraces, carroza y coreografía. Desvelaremos la temática muy pronto… ¡Estate atento a nuestras redes!"
        },
        destacats: [
          { icona: "🎭", titol: "Comparsa oficial 2027", text: "Carnivals, ganadores del Carnaval 2026 con «La última cornada… y no de placer»." },
          { icona: "🔥", titol: "De dónde venimos", text: "En 2026 salimos con «Cremats», una crítica a la mala gestión de los incendios, y quedamos en 4.ª posición." },
          { icona: "🙋", titol: "¿Quieres salir con nosotros?", text: "Las inscripciones para la comparsa se abren unas semanas antes de la rúa. ¡Escríbenos y te avisamos!" }
        ],
        agenda: [
          { data: "Jueves 4 de febrero", titol: "Jueves Lardero", text: "Empieza la semana de Carnaval." },
          { data: "Sábado 6 de febrero", titol: "Rúa adulta", text: "El gran desfile de comparsas por el centro de Terrassa. ¡Allí nos vemos!" },
          { data: "Sábado 6 de febrero (noche)", titol: "Baile de Máscaras", text: "Fiesta en el Recinto Ferial y entrega de premios." },
          { data: "Domingo 7 de febrero", titol: "Rúa infantil", text: "El desfile de las escuelas y las familias." },
          { data: "Miércoles 10 de febrero", titol: "Miércoles de Ceniza", text: "Entierro del Carnaval y sardinada popular." }
        ],
        avisAgenda: "Fechas orientativas según el calendario del Carnaval 2027. Consulta el programa oficial cuando se publique."
      },
      quiSom: {
        titol: "Quiénes somos",
        paragrafs: [
          "La Entitat Cultural El Porronet nació en el año 1995 en Terrassa, cuando un grupo de jóvenes de La Llanterna —otra comparsa histórica de la ciudad— decidió emprender su propio camino. Aquella escisión de gente joven con ganas de fiesta es el origen de una de las comparsas más emblemáticas del carnaval egarense.",
          "Desde entonces no hemos faltado casi nunca a la rúa adulta. Hemos crecido hasta ser una de las comparsas más numerosas —en 2014 desfilamos unas 150 personas— y hemos hecho de la sátira, la transgresión, el humor y la crítica social nuestra seña de identidad.",
          "En nuestro local, unas semanas antes de cada rúa, cosemos disfraces, construimos la carroza, ensayamos la coreografía y nos maquillamos todos juntos. Somos una entidad sin ánimo de lucro y lo que nos mueve es pasarlo bien y hacer que todo el mundo disfrute."
        ],
        xifres: [
          { valor: "1995", text: "año de fundación" },
          { valor: "30+", text: "años de Carnaval" },
          { valor: "4", text: "primeros premios" },
          { valor: "3", text: "veces comparsa oficial" }
        ],
        fites: [
          { any: "1995", text: "Nacimiento de la entidad a partir de un grupo de jóvenes de La Llanterna." },
          { any: "2002", text: "Primer premio de comparsas con «Foc al cos»." },
          { any: "2010", text: "Primer premio de comparsas con «Chupame les Super Bols»." },
          { any: "2011", text: "Comparsa oficial: proclamamos la República del Carnaval con el Presidente Repubis Anus." },
          { any: "2016", text: "Primer premio con «Mira't el cul, cipot», a ritmo de Village People." },
          { any: "2017", text: "Comparsa oficial con la «Xuxamblea Copular»." },
          { any: "2022", text: "Primer premio en el Carnaval de verano con «Ganes de carn, ganes de peix»." },
          { any: "2023", text: "Comparsa oficial con «Ereccions Municipals» y la Analdessa Susi Pote." },
          { any: "2025", text: "Celebramos nuestro 30.º aniversario con «El Music-Anal»." }
        ]
      },
      historia: {
        titol: "Nuestra historia",
        intro: "Desliza la línea del tiempo, elige un año y descubre qué disfraz y qué carroza llevamos. Haz clic en cualquier tarjeta para ver todos los detalles y la galería."
      },
      trivia: {
        titol: "Trivial porronero y del Carnaval",
        intro: "¿Crees que conoces bien El Porronet y el Carnaval de Terrassa? ¡Ponte a prueba con 20 preguntas basadas en nuestra historia y los medios locales!"
      },
      xarxes: {
        titol: "Síguenos",
        intro: "Fotos, vídeos, ensayos y toda la previa de la rúa. ¡Únete a la familia porronera!",
        usuariWhatsapp: "Canal de difusión",
        enllacosInteres: [
          { nom: "Carnaval de Terrassa (Ayuntamiento)", url: "https://www.terrassa.cat/carnestoltes-historia" },
          { nom: "Carnestoltes Terrassa en X (@CarnestoltesTRS)", url: "https://x.com/CarnestoltesTRS" },
          { nom: "Galerías de El Porronet · Jaume Olivet", url: "https://jaumeolivet.cat/pagines/carnestoltes/comparsa_adulta.html#porronet" }
        ]
      },
      contacte: {
        titol: "Contacto",
        intro: "¿Quieres salir en la comparsa, colaborar con nosotros o proponernos alguna actividad? ¡Escríbenos!",
        assumpteCorreu: "Contacto desde la web de El Porronet"
      },
      peu: {
        text: "Entitat Cultural El Porronet de Terrassa · Entidad sin ánimo de lucro",
        avisImatges: "Las ilustraciones marcadas como provisionales se sustituirán por fotografías de la entidad."
      }
    },

    en: {
      menu: [
        { id: "carnaval", text: "Carnival 2027" },
        { id: "qui-som", text: "About us" },
        { id: "historia", text: "Our history" },
        { id: "trivia", text: "Trivia" },
        { id: "xarxes", text: "Social" },
        { id: "contacte", text: "Contact" }
      ],
      hero: {
        titol: "El Porronet",
        subtitol: "Terrassa Carnival Troupe",
        text: "Over thirty years filling the streets with colour, costumes, floats and pure joy. We are a non-profit local group made up of friends and families who give their all every February.",
        botoPrincipal: { text: "What's coming in 2027?", enllac: "#carnaval" },
        botoSecundari: { text: "Explore our history", enllac: "#historia" }
      },
      carnavalActual: {
        titolSeccio: "Terrassa Carnival 2027",
        subtitol: "50th edition · Terrassa Carnival turns half a century old and we'll be right there!",
        proposta: {
          titol: "Top secret!",
          descripcio: "Our new parade show is already taking shape at our workshop: costumes, float and choreography. We'll reveal the theme very soon… Stay tuned to our social channels!"
        },
        destacats: [
          { icona: "🎭", titol: "2027 Official Troupe", text: "Carnivals, winners of the 2026 Carnival with «La última cornada… y no de placer»." },
          { icona: "🔥", titol: "Where we come from", text: "In 2026 we paraded with «Cremats», a satire on wildfire mismanagement, earning 4th place." },
          { icona: "🙋", titol: "Want to parade with us?", text: "Registration to join the troupe opens a few weeks before the parade. Drop us a line and we'll let you know!" }
        ],
        agenda: [
          { data: "Thursday 4 February", titol: "Fat Thursday", text: "Carnival week kicks off in Terrassa." },
          { data: "Saturday 6 February", titol: "Main Adult Parade", text: "The grand troupe parade through downtown Terrassa. See you there!" },
          { data: "Saturday 6 February (night)", titol: "Masquerade Ball", text: "Late-night party at the Exhibition Centre and awards ceremony." },
          { data: "Sunday 7 February", titol: "Children's Parade", text: "The daytime parade for schools and families." },
          { data: "Wednesday 10 February", titol: "Ash Wednesday", text: "Burial of the Carnival and traditional sardine roast." }
        ],
        avisAgenda: "Indicative dates based on the 2027 Carnival calendar. Check the official city programme once published."
      },
      quiSom: {
        titol: "About us",
        paragrafs: [
          "Entitat Cultural El Porronet was born in 1995 in Terrassa when a group of young members from La Llanterna —another historic local carnival troupe— decided to forge their own path. That youthful spin-off eager to party became one of the most iconic troupes of the Terrassa Carnival.",
          "Ever since, we have barely missed a single adult parade. We have grown into one of the largest troupes in the city —marching with around 150 members in 2014— making satire, irreverence, humour and social commentary our trademark.",
          "At our local workshop, in the weeks leading up to every parade, we sew costumes, build our float, rehearse choreography and put on our makeup together. We are a non-profit association driven by one simple goal: having a blast and making sure everyone on the street has one too."
        ],
        xifres: [
          { valor: "1995", text: "year founded" },
          { valor: "30+", text: "years of Carnival" },
          { valor: "4", text: "first prizes" },
          { valor: "3", text: "times official troupe" }
        ],
        fites: [
          { any: "1995", text: "Founded by a group of young members from La Llanterna." },
          { any: "2002", text: "First prize in the troupe competition with «Foc al cos»." },
          { any: "2010", text: "First prize in the troupe competition with «Chupame les Super Bols»." },
          { any: "2011", text: "Official troupe: we proclaimed the Carnival Republic led by President Repubis Anus." },
          { any: "2016", text: "First prize with «Mira't el cul, cipot», dancing to the Village People." },
          { any: "2017", text: "Official troupe with «Xuxamblea Copular»." },
          { any: "2022", text: "First prize at the special summer Carnival with «Ganes de carn, ganes de peix»." },
          { any: "2023", text: "Official troupe with «Ereccions Municipals» and the non-binary Analdessa Susi Pote." },
          { any: "2025", text: "Celebrated our 30th anniversary with «El Music-Anal»." }
        ]
      },
      historia: {
        titol: "Our history",
        intro: "Slide along the horizontal timeline, pick a year, and discover what costume and float we brought to the streets. Click any card for full details and the gallery."
      },
      trivia: {
        titol: "Porronet & Terrassa Carnival Trivia",
        intro: "Think you know El Porronet and the Terrassa Carnival inside out? Challenge yourself with 20 questions drawn from our history and local Terrassa media!"
      },
      xarxes: {
        titol: "Follow us",
        intro: "Photos, videos, rehearsals and all the build-up to the parade. Join the Porronet family!",
        usuariWhatsapp: "Broadcast channel",
        enllacosInteres: [
          { nom: "Terrassa Carnival (City Council)", url: "https://www.terrassa.cat/carnestoltes-historia" },
          { nom: "Carnestoltes Terrassa on X (@CarnestoltesTRS)", url: "https://x.com/CarnestoltesTRS" },
          { nom: "El Porronet Photo Galleries · Jaume Olivet", url: "https://jaumeolivet.cat/pagines/carnestoltes/comparsa_adulta.html#porronet" }
        ]
      },
      contacte: {
        titol: "Contact",
        intro: "Want to join the parade with us, collaborate, or propose an activity? Write to us!",
        assumpteCorreu: "Contact from El Porronet website"
      },
      peu: {
        text: "Entitat Cultural El Porronet de Terrassa · Non-profit cultural association",
        avisImatges: "Illustrations marked as provisional will be replaced with archive photographs from the association."
      }
    }
  };

  /* ---------------- Traduccions dels carnavals per any ---------------- */
  var CARNAVALS = {
    es: {
      1995: {
        titol: "Nace El Porronet",
        resum: "Un grupo de jóvenes de La Llanterna decide emprender camino propio.",
        descripcio: "La Entitat Cultural El Porronet nace como una escisión de jóvenes miembros de La Llanterna, una de las comparsas históricas del Carnaval de Terrassa. Aquel grupo de amistades puso la primera piedra de una colla que, tres décadas después, sigue saliendo a la rúa año tras año."
      },
      2002: {
        resum: "Primer premio del concurso de comparsas.",
        descripcio: "Una comparsa muy ardiente que convenció al jurado y nos dio el primer gran premio de nuestra historia.",
        disfressa: "Pendiente de documentar.",
        carrossa: "Pendiente de documentar.",
        resultat: "1.er premio"
      },
      2006: {
        resum: "Hombres bala listos para salir disparados hacia la fiesta.",
        descripcio: "Comparsa inspirada en los hombres bala del circo.",
        disfressa: "Hombres bala de circo.",
        carrossa: "Pendiente de documentar."
      },
      2007: {
        resum: "Un futuro postapocalíptico a ritmo de Carnaval.",
        descripcio: "Comparsa inspirada en el universo postapocalíptico de Mad Max.",
        disfressa: "Supervivientes postapocalípticos al estilo Mad Max.",
        carrossa: "Pendiente de documentar."
      },
      2008: {
        resum: "El Edificio Gutenberg invadido por la hiedra en un futuro lejano.",
        descripcio: "La carroza imaginaba cómo sería, en un futuro lejano, el Edificio Gutenberg de Terrassa completamente cubierto de hiedra.",
        disfressa: "Hiedra y vegetación trepadora.",
        carrossa: "El Edificio Gutenberg de Terrassa cubierto de hiedra."
      },
      2009: {
        resum: "Un enjambre de insectos invade la rúa.",
        descripcio: "Comparsa dedicada al mundo de los insectos.",
        disfressa: "Insectos de todo tipo.",
        carrossa: "Pendiente de documentar."
      },
      2010: {
        resum: "Primer premio del concurso de comparsas del XXXIII Carnaval.",
        descripcio: "Con esta comparsa ganamos el primer premio del concurso de comparsas y, con él, el honor de organizar la comparsa oficial del año siguiente.",
        disfressa: "Pendiente de documentar.",
        carrossa: "Pendiente de documentar.",
        resultat: "1.er premio"
      },
      2011: {
        titol: "República del Carnaval",
        resum: "Comparsa oficial: proclamamos al Presidente Repubis Anus.",
        descripcio: "Como ganadores de 2010, nos tocó organizar la comparsa oficial. Por primera vez en 34 ediciones no hubo Rey del Carnaval: proclamamos la República del Carnaval con el Presidente Repubis Anus al frente de la fiesta.",
        disfressa: "Pendiente de documentar.",
        carrossa: "Carroza oficial del Presidente Repubis Anus encabezando la rúa.",
        resultat: "Comparsa oficial"
      },
      2012: {
        resum: "Comparsa del XXXV Carnaval de Terrassa.",
        descripcio: "Comparsa presentada en la rúa adulta del XXXV Carnaval de Terrassa.",
        disfressa: "Pendiente de documentar.",
        carrossa: "Pendiente de documentar."
      },
      2013: {
        resum: "Una comparsa que ardía de pasión.",
        descripcio: "Comparsa del XXXVI Carnaval de Terrassa, que también desfiló el domingo.",
        disfressa: "Pendiente de documentar.",
        carrossa: "Pendiente de documentar."
      },
      2014: {
        data: "Sábado 1 de marzo de 2014",
        resum: "Muertos mexicanos y una de las comparsas más numerosas: unas 150 personas.",
        descripcio: "Abrimos la rúa adulta del XXXVII Carnaval con una comparsa de muertos mexicanos. Con unas 150 personas inscritas fuimos la segunda comparsa más numerosa de aquel año, de un total de 36 comparsas y 2.185 participantes. Antes de salir, sesión colectiva de maquillaje en el local mientras otros terminaban de maquillar la carroza.",
        disfressa: "Muertos mexicanos (calaveras y maquillaje del Día de Muertos).",
        carrossa: "Carroza de inspiración mexicana decorada en el propio local de la entidad.",
        resultat: "7.º clasificado"
      },
      2015: {
        data: "Sábado 14 de febrero de 2015",
        resum: "Comparsa de la XXXVIII Rúa de Carnaval.",
        descripcio: "Comparsa presentada en la XXXVIII Rúa del Carnaval de Terrassa.",
        disfressa: "Pendiente de documentar.",
        carrossa: "Pendiente de documentar."
      },
      2016: {
        resum: "Primer premio del XXXIX Carnaval, a ritmo de Village People.",
        descripcio: "El jurado nos otorgó el primer premio del concurso de comparsas de la rúa adulta por un montaje escatológico, presidido por grandes máscaras en el vehículo, en el que sus numerosos integrantes intentaban hacer lo que pedía el título… ¡a ritmo de Village People! Algunos registros también citan esta comparsa como «Homes i dones mirall».",
        disfressa: "Disfraces cómicos y escatológicos (algunos recuerdos hablan de churros).",
        carrossa: "Vehículo presidido por grandes máscaras.",
        resultat: "1.er premio"
      },
      2017: {
        resum: "Comparsa oficial… y cedemos el primer puesto a La Llanterna por sus 30 años.",
        descripcio: "Como ganadores de 2016 montamos la comparsa oficial, la «Xuxamblea Copular» del Carnaval. Tradicionalmente la comparsa oficial abre la rúa, pero aquel año cedimos excepcionalmente el primer lugar a La Llanterna —la entidad de la que nacimos—, que celebraba su 30.º aniversario. Una semana después, una expedición coordinada por nuestros jóvenes (unas 45 personas) desfiló también en la rúa de Viladecavalls.",
        disfressa: "Pendiente de documentar.",
        carrossa: "Carroza oficial del Carnaval.",
        resultat: "Comparsa oficial"
      },
      2018: {
        data: "10 y 11 de febrero de 2018",
        resum: "Una comparsa con mucha cáscara.",
        descripcio: "Comparsa del XLI Carnaval de Terrassa, que desfiló en las rúas de sábado y domingo.",
        disfressa: "Pendiente de documentar.",
        carrossa: "Pendiente de documentar."
      },
      2019: {
        titol: "Comparsa 2019",
        resum: "Participamos en la rúa, pero aún nos falta documentar el título.",
        descripcio: "El Porronet desfiló en la rúa adulta del XLII Carnaval de Terrassa (en 12.ª posición de salida). Nos falta recuperar el lema de la comparsa: ¡si tienes fotos o recuerdos, escríbenos!",
        disfressa: "Pendiente de documentar.",
        carrossa: "Pendiente de documentar."
      },
      2020: {
        data: "Sábado 22 de febrero de 2020",
        resum: "Una comparsa ambientada en la lucha mexicana.",
        descripcio: "Comparsa ambientada en la lucha mexicana. Fue la última rúa antes de la pandemia.",
        disfressa: "Personajes de inspiración mexicana.",
        carrossa: "Pendiente de documentar."
      },
      2021: {
        titol: "Año sin rúa",
        resum: "La pandemia nos dejó sin Carnaval en la calle.",
        descripcio: "A causa de la pandemia de la COVID-19 no se pudo celebrar la rúa. Las ganas de fiesta se fueron acumulando… ¡y en 2022 estallaron!"
      },
      2022: {
        data: "Sábado 4 de junio de 2022",
        resum: "Primer premio en el Carnaval más veraniego de la historia.",
        descripcio: "«Somos El Porronet, llevamos 28 años en el Carnaval de Terrassa y este año presentamos la comparsa “Ganes de carn, ganes de peix”. Porque llevamos dos años sin el desenfreno del Carnaval, porque queremos salir de una vez por todas y llenar las calles de juerga.» El XLV Carnaval se celebró por primera vez en junio y, entre 21 comparsas, el jurado nos dio el primer premio.",
        disfressa: "Peces con aletas largas y afiladas.",
        carrossa: "Un gran pez de color anaranjado que movía la cabeza de un lado a otro.",
        resultat: "1.er premio"
      },
      2023: {
        data: "Sábado 18 de febrero de 2023",
        resum: "Comparsa oficial: un único partido, el PDT (Porronet de Terrassa), y la Analdessa Susi Pote.",
        descripcio: "Como ganadores de 2022 organizamos la comparsa oficial y convertimos la rúa en una convocatoria «erectoral» con un único partido: el PDT, Porronet de Terrassa. Aquel año no hubo Rey ni Reina, sino Analdessa: el personaje no binario Susi Pote, investido con la vara y la banda desde el balcón del Ayuntamiento. Una sátira sobre cómo nos ven los políticos en campaña… o casi siempre.",
        disfressa: "Votantes en plena jornada electoral.",
        carrossa: "Una gran urna electoral que transportaba a la Analdessa del Carnaval.",
        resultat: "Comparsa oficial"
      },
      2024: {
        data: "Sábado 10 de febrero de 2024",
        resum: "La pelusa del ombligo, protagonista de la rúa.",
        descripcio: "Comparsa de la rúa adulta del XLVII Carnaval de Terrassa.",
        disfressa: "Pendiente de documentar.",
        carrossa: "Pendiente de documentar."
      },
      2025: {
        data: "Sábado 1 de marzo de 2025",
        resum: "¡30.º aniversario! Disfraces inspirados en los grandes musicales.",
        descripcio: "Celebramos nuestros 30 años con un homenaje a los musicales más famosos, como «Cantando bajo la lluvia» (Singin' in the Rain) y muchos otros que el público tenía que adivinar. Transgresión, reivindicación, juerga, risas y buen rollo: la esencia del Carnaval de Terrassa.",
        disfressa: "Personajes de los grandes musicales.",
        carrossa: "Pendiente de documentar.",
        resultat: "7.º clasificado"
      },
      2026: {
        data: "Sábado 14 de febrero de 2026",
        resum: "Crítica a la mala gestión de los incendios. ¡4.ª posición!",
        descripcio: "En el XLIX Carnaval de Terrassa, con 25 comparsas y 2.189 participantes, salimos con «Cremats», una sátira y crítica a la mala gestión de los incendios. El jurado nos situó en cuarta posición.",
        disfressa: "Pendiente de documentar.",
        carrossa: "Pendiente de documentar.",
        resultat: "4.º clasificado"
      }
    },

    en: {
      1995: {
        titol: "El Porronet is born",
        resum: "A group of young members from La Llanterna sets out on its own path.",
        descripcio: "Entitat Cultural El Porronet began as a spin-off by young members of La Llanterna, one of Terrassa Carnival's historic troupes. That group of friends laid the cornerstone of a troupe that, three decades later, still parades through the streets every single year."
      },
      2002: {
        resum: "First prize in the troupe competition.",
        descripcio: "A fiery parade show («Fire in the Body») that won over the jury and earned the very first top award in our history.",
        disfressa: "Pending documentation.",
        carrossa: "Pending documentation.",
        resultat: "1st prize"
      },
      2006: {
        resum: "Human cannonballs ready to blast straight into the party.",
        descripcio: "A troupe inspired by classic circus human cannonballs («Homes bala»).",
        disfressa: "Circus human cannonballs.",
        carrossa: "Pending documentation."
      },
      2007: {
        resum: "A post-apocalyptic future marching to the beat of Carnival.",
        descripcio: "A troupe inspired by the post-apocalyptic world of Mad Max.",
        disfressa: "Mad Max-style post-apocalyptic survivors.",
        carrossa: "Pending documentation."
      },
      2008: {
        resum: "Terrassa's Gutenberg Building overgrown with ivy in a distant future.",
        descripcio: "Our float imagined what Terrassa's iconic Gutenberg Building would look like in a distant future completely overgrown with climbing ivy («Hiedra»).",
        disfressa: "Climbing ivy and wild foliage.",
        carrossa: "Replica of Terrassa's Gutenberg Building covered in ivy."
      },
      2009: {
        resum: "A giant swarm of insects takes over the parade.",
        descripcio: "A troupe dedicated to the world of insects («Insectos»).",
        disfressa: "Insects of all kinds.",
        carrossa: "Pending documentation."
      },
      2010: {
        resum: "First prize in the 33rd Terrassa Carnival troupe competition.",
        descripcio: "With «Chupame les Super Bols» we won first prize in the main parade competition — earning the honour of building the official Carnival float the following year.",
        disfressa: "Pending documentation.",
        carrossa: "Pending documentation.",
        resultat: "1st prize"
      },
      2011: {
        titol: "The Carnival Republic",
        resum: "Official troupe: we proclaimed President Repubis Anus.",
        descripcio: "As the 2010 winners, we led the parade as the official troupe. For the first time in 34 editions there was no King of Carnival: we proclaimed the Carnival Republic headed by President Repubis Anus.",
        disfressa: "Pending documentation.",
        carrossa: "Official presidential float of Repubis Anus leading the parade.",
        resultat: "Official troupe"
      },
      2012: {
        resum: "Troupe at the 35th Terrassa Carnival.",
        descripcio: "Troupe presented at the main adult parade of the 35th Terrassa Carnival («Caputeando con Loobas»).",
        disfressa: "Pending documentation.",
        carrossa: "Pending documentation."
      },
      2013: {
        resum: "A troupe burning with extreme passion.",
        descripcio: "Entry for the 36th Terrassa Carnival («Fogosidad extrema»), parading on both Saturday and Sunday.",
        disfressa: "Pending documentation.",
        carrossa: "Pending documentation."
      },
      2014: {
        data: "Saturday 1 March 2014",
        resum: "Mexican Day of the Dead — one of the largest troupes with ~150 people.",
        descripcio: "We opened the 37th Carnival adult parade with a Mexican Day of the Dead theme («Xingada de la mort»). With around 150 registered participants we were the second largest troupe out of 36 troupes and 2,185 marchers, after a massive group makeup session at our workshop.",
        disfressa: "Mexican Day of the Dead skulls and traditional makeup.",
        carrossa: "Mexican-themed float decorated at our association's workshop.",
        resultat: "7th place"
      },
      2015: {
        data: "Saturday 14 February 2015",
        resum: "Entry for the 38th Carnival Parade.",
        descripcio: "Troupe presented at the 38th Terrassa Carnival Parade («Cesarea XX»).",
        disfressa: "Pending documentation.",
        carrossa: "Pending documentation."
      },
      2016: {
        resum: "First prize at the 39th Carnival, dancing to the Village People.",
        descripcio: "The jury awarded us first prize in the adult parade competition for «Mira't el cul, cipot», an irreverent, larger-than-life show topped with giant masks on the float while members danced to the Village People.",
        disfressa: "Cheeky comic costumes.",
        carrossa: "Float crowned with oversized carnival masks.",
        resultat: "1st prize"
      },
      2017: {
        resum: "Official troupe… yielding the lead spot to La Llanterna for their 30th anniversary.",
        descripcio: "As 2016 winners we built the official troupe, «Xuxamblea Copular». Traditionally the official troupe opens the parade, but we yielded first place to La Llanterna —the troupe from which we originally spun off— in honour of their 30th anniversary. A youth-led group of ~45 members also paraded in nearby Viladecavalls.",
        disfressa: "Pending documentation.",
        carrossa: "Official Terrassa Carnival float.",
        resultat: "Official troupe"
      },
      2018: {
        data: "10 & 11 February 2018",
        resum: "A bold, hard-boiled carnival entry.",
        descripcio: "Troupe for the 41st Terrassa Carnival («No ens toqueu els ous»), marching in both the Saturday and Sunday parades.",
        disfressa: "Pending documentation.",
        carrossa: "Pending documentation."
      },
      2019: {
        titol: "2019 Troupe",
        resum: "We marched in the parade, though the theme title is still being recovered.",
        descripcio: "El Porronet paraded in 12th starting position at the 42nd Terrassa Carnival adult parade. We are still recovering the exact title from our archive — if you have photos or memories from 2019, write to us!",
        disfressa: "Pending documentation.",
        carrossa: "Pending documentation."
      },
      2020: {
        data: "Saturday 22 February 2020",
        resum: "A troupe inspired by Mexican wrestling.",
        descripcio: "Mexican wrestling-inspired show («Que te den por el Paso»), marking the last street parade before the pandemic.",
        disfressa: "Mexican-inspired characters and wrestlers.",
        carrossa: "Pending documentation."
      },
      2021: {
        titol: "Year without a parade",
        resum: "The pandemic kept Carnival off the streets.",
        descripcio: "Due to the COVID-19 pandemic no street parade could be held. All that pent-up energy kept building… until it exploded in 2022!"
      },
      2022: {
        data: "Saturday 4 June 2022",
        resum: "First prize at the most summery Carnival in Terrassa's history.",
        descripcio: "Held extraordinarily in June after two years without street parades, our troupe «Ganes de carn, ganes de peix» celebrated the city's hunger to party again — winning 1st prize out of 21 competing troupes.",
        disfressa: "Vibrant fish costumes with long, sharp fins.",
        carrossa: "A giant orange fish atop the float moving its head from side to side.",
        resultat: "1st prize"
      },
      2023: {
        data: "Saturday 18 February 2023",
        resum: "Official troupe: a single party —PDT (Porronet de Terrassa)— and Analdessa Susi Pote.",
        descripcio: "As 2022 winners we served as the official troupe, turning the parade into a satirical municipal election («Ereccions Municipals») with one sole party: PDT, Porronet de Terrassa. Instead of a King or Queen, the non-binary character Susi Pote was inaugurated on the City Hall balcony as the city's Analdessa.",
        disfressa: "Voters on election day.",
        carrossa: "A giant ballot box carrying the Carnival Analdessa.",
        resultat: "Official troupe"
      },
      2024: {
        data: "Saturday 10 February 2024",
        resum: "Belly-button lint takes centre stage on the street.",
        descripcio: "Adult parade entry for the 47th Terrassa Carnival («Melic's Pelusa»).",
        disfressa: "Pending documentation.",
        carrossa: "Pending documentation."
      },
      2025: {
        data: "Saturday 1 March 2025",
        resum: "30th anniversary! Costumes inspired by iconic stage and film musicals.",
        descripcio: "We celebrated our 30th birthday with «El Music-Anal», a tribute to famous musicals like Singin' in the Rain and many others for the crowd to guess — blending irreverence, laughter and classic Terrassa Carnival spirit.",
        disfressa: "Characters from world-famous musicals.",
        carrossa: "Pending documentation.",
        resultat: "7th place"
      },
      2026: {
        data: "Saturday 14 February 2026",
        resum: "Satire on wildfire mismanagement — 4th place!",
        descripcio: "At the 49th Terrassa Carnival, among 25 troupes and 2,189 participants, we marched with «Cremats» ('Burned Out'), a sharp critique of wildfire mismanagement, earning 4th place from the jury.",
        disfressa: "Pending documentation.",
        carrossa: "Pending documentation.",
        resultat: "4th place"
      }
    }
  };

  /* ---------------- Estat i API pública d'idioma ---------------- */
  var baseConfig = window.PORRONET_CONFIG || {};
  var cfgIdioma = baseConfig.idiomes || {};
  var idiomaActual = cfgIdioma.defecte || "ca";
  var oients = [];

  /* Si la configuració activa persistència o es passa ?lang=ca|es|en a l'URL */
  try {
    var params = new URLSearchParams(window.location.search);
    var langUrl = params.get("lang");
    if (langUrl && UI[langUrl]) {
      idiomaActual = langUrl;
    } else if (cfgIdioma.persistir && window.localStorage) {
      var desat = localStorage.getItem("porronet_idioma");
      if (desat && UI[desat]) idiomaActual = desat;
    }
  } catch (_e) {}

  function t(clau, vars) {
    var dic = UI[idiomaActual] || UI.ca;
    var plantilla = dic[clau] !== undefined ? dic[clau] : (UI.ca[clau] || "");
    if (!vars) return plantilla;
    return String(plantilla).replace(/\{(\w+)\}/g, function (_, k) {
      return vars[k] !== undefined ? String(vars[k]) : "";
    });
  }

  function obteMetaIdioma(codi) {
    var c = codi || idiomaActual;
    for (var i = 0; i < IDIOMES.length; i++) {
      if (IDIOMES[i].codi === c) return IDIOMES[i];
    }
    return IDIOMES[0];
  }

  /* Retorna una còpia de PORRONET_CONFIG adaptada a l'idioma actiu */
  function obteConfig() {
    var base = window.PORRONET_CONFIG || {};
    if (idiomaActual === "ca" || !CONTINGUT[idiomaActual]) return base;

    var tr = CONTINGUT[idiomaActual];
    var resultat = Object.assign({}, base);

    if (tr.menu) resultat.menu = tr.menu;
    if (tr.hero) resultat.hero = Object.assign({}, base.hero, tr.hero);
    if (tr.carnavalActual) {
      resultat.carnavalActual = Object.assign({}, base.carnavalActual, tr.carnavalActual);
      if (tr.carnavalActual.proposta) {
        resultat.carnavalActual.proposta = Object.assign({}, base.carnavalActual.proposta, tr.carnavalActual.proposta);
      }
    }
    if (tr.quiSom) resultat.quiSom = Object.assign({}, base.quiSom, tr.quiSom);
    if (tr.historia) resultat.historia = Object.assign({}, base.historia, tr.historia);
    if (tr.trivia) resultat.trivia = Object.assign({}, base.trivia, tr.trivia);
    if (tr.xarxes) {
      resultat.xarxes = Object.assign({}, base.xarxes, {
        titol: tr.xarxes.titol,
        intro: tr.xarxes.intro,
        enllacosInteres: tr.xarxes.enllacosInteres || base.xarxes.enllacosInteres,
        llista: (base.xarxes.llista || []).map(function (x) {
          if (x.icona === "whatsapp" && tr.xarxes.usuariWhatsapp && x.usuari) {
            return Object.assign({}, x, { usuari: tr.xarxes.usuariWhatsapp });
          }
          return x;
        })
      });
    }
    if (tr.contacte) resultat.contacte = Object.assign({}, base.contacte, tr.contacte);
    if (tr.peu) resultat.peu = Object.assign({}, base.peu, tr.peu);

    return resultat;
  }

  /* Retorna la llista de PORRONET_CARNAVALS traduïda a l'idioma actiu */
  function obteCarnavals() {
    var llista = window.PORRONET_CARNAVALS || [];
    if (idiomaActual === "ca" || !CARNAVALS[idiomaActual]) return llista;

    var mapa = CARNAVALS[idiomaActual];
    return llista.map(function (item) {
      var trAny = mapa[item.any];
      return trAny ? Object.assign({}, item, trAny) : item;
    });
  }

  function canviaIdioma(nouCodi) {
    if (!UI[nouCodi] || nouCodi === idiomaActual) return;
    idiomaActual = nouCodi;
    if (cfgIdioma.persistir) {
      try { localStorage.setItem("porronet_idioma", nouCodi); } catch (_e) {}
    }
    oients.forEach(function (fn) {
      try { fn(idiomaActual); } catch (_err) {}
    });
  }

  function enCanviar(fn) {
    if (typeof fn === "function") oients.push(fn);
  }

  window.PORRONET_I18N = {
    idiomes: IDIOMES,
    obteIdioma: function () { return idiomaActual; },
    obteMetaIdioma: obteMetaIdioma,
    canviaIdioma: canviaIdioma,
    enCanviar: enCanviar,
    t: t,
    obteConfig: obteConfig,
    obteCarnavals: obteCarnavals,
    banderaSvg: banderaSvg
  };
})();
