/* =========================================================================
   EL PORRONET · DADES DEL TRIVIAL (20 PREGUNTES · CAT / ESP / ENG)
   -------------------------------------------------------------------------
   20 preguntes amb 3 opcions (només 1 de correcta) sobre l'Entitat Cultural
   El Porronet, el Carnestoltes de Terrassa i la cultura popular egarenca i
   de rodalies, documentades a mitjans locals.
   Inclou els 4 missatges de resultat segons la puntuació obtinguda:
     - baix:     menys de 5 encerts (0–4)
     - mitja:    entre 5 i 14 encerts (5–14)
     - alt:      entre 15 i 19 encerts (15–19)
     - perfecte: 20 de 20 encerts (20)
   ========================================================================= */

(function () {
  "use strict";

  var RESULTATS = {
    baix: {
      icona: "🎭",
      ca: {
        titol: "Acabat d'aterrar a la rua!",
        missatge: "Has aconseguit menys de 5 encerts… però no pateixis! Fes una volta per la nostra línia cronològica, posa't una bona disfressa i vine a la propera rua de Terrassa per posar-te al dia."
      },
      es: {
        titol: "¡Recién aterrizado en la rúa!",
        missatge: "Has conseguido menos de 5 aciertos… ¡pero no te preocupes! Date una vuelta por nuestra línea cronológica, ponte un buen disfraz y ven a la próxima rúa de Terrassa para ponerte al día."
      },
      en: {
        titol: "Fresh off the parade sidelines!",
        missatge: "You scored under 5 correct answers… don't worry! Take a stroll through our timeline, grab a costume, and join us at the next Terrassa Carnival parade to catch up."
      }
    },
    mitja: {
      icona: "🥳",
      ca: {
        titol: "Ja portes l'esperit porroner!",
        missatge: "Entre 5 i 14 encerts: coneixes força bé el Carnestoltes de Terrassa i les aventures d'El Porronet! Amb una mica més de gresca al local i una repassada a la nostra història arribaràs al podi."
      },
      es: {
        titol: "¡Ya llevas el espíritu porronero!",
        missatge: "Entre 5 y 14 aciertos: ¡conoces bastante bien el Carnaval de Terrassa y las aventuras de El Porronet! Con un poco más de juerga en el local y un repaso a nuestra historia llegarás al podio."
      },
      en: {
        titol: "You've got the Porronet spirit!",
        missatge: "Between 5 and 14 correct answers: you already know your way around the Terrassa Carnival and El Porronet! A quick trip through our history timeline and you'll be podium-ready."
      }
    },
    alt: {
      icona: "🏆",
      ca: {
        titol: "Autèntica enciclopèdia del Carnestoltes!",
        missatge: "Entre 15 i 19 encerts: brutals! Domines la història d'El Porronet, les rues de Terrassa i les tradicions de la ciutat gairebé a la perfecció. Només t'ha faltat un pèl per fer el ple!"
      },
      es: {
        titol: "¡Auténtica enciclopedia del Carnaval!",
        missatge: "Entre 15 y 19 aciertos: ¡brutal! Dominas la historia de El Porronet, las rúas de Terrassa y las tradiciones de la ciudad casi a la perfección. ¡Solo te ha faltado un pelo para el pleno!"
      },
      en: {
        titol: "True Terrassa Carnival expert!",
        missatge: "Between 15 and 19 correct answers: impressive! You know El Porronet's history, Terrassa's parades, and local traditions inside out. You were just inches away from a perfect score!"
      }
    },
    perfecte: {
      icona: "👑",
      ca: {
        titol: "20 de 20! Majestat absoluta d'El Porronet!",
        missatge: "Ple absolut! Tens memòria fotogràfica del Carnestoltes de Terrassa i de cada gesta d'El Porronet. Et mereixes pujar dalt de la carrossa, llegir el pregó des de l'Ajuntafems i encapçalar la rua!"
      },
      es: {
        titol: "¡20 de 20! ¡Majestad absoluta de El Porronet!",
        missatge: "¡Pleno absoluto! Tienes memoria fotográfica del Carnaval de Terrassa y de cada hazaña de El Porronet. ¡Te mereces subir a lo alto de la carroza, leer el pregón desde el Ajuntafems y encabezar la rúa!"
      },
      en: {
        titol: "20 out of 20! Supreme Legend of El Porronet!",
        missatge: "A flawless sweep! You have an encyclopaedic memory of the Terrassa Carnival and every milestone of El Porronet. You've earned a spot atop the float leading the main parade!"
      }
    }
  };

  var PREGUNTES = [
    {
      id: 1,
      correcta: 1,
      tema: { ca: "El Porronet", es: "El Porronet", en: "El Porronet" },
      pregunta: {
        ca: "En quin any va néixer l'Entitat Cultural El Porronet de Terrassa?",
        es: "¿En qué año nació la Entitat Cultural El Porronet de Terrassa?",
        en: "In which year was Entitat Cultural El Porronet de Terrassa founded?"
      },
      opcions: {
        ca: ["1985", "1995", "2002"],
        es: ["1985", "1995", "2002"],
        en: ["1985", "1995", "2002"]
      },
      explicacio: {
        ca: "El Porronet va néixer el 1995 a Terrassa i el 2025 va celebrar el seu 30è aniversari.",
        es: "El Porronet nació en 1995 en Terrassa y en 2025 celebró su 30.º aniversario.",
        en: "El Porronet was founded in Terrassa in 1995 and celebrated its 30th anniversary in 2025."
      }
    },
    {
      id: 2,
      correcta: 0,
      tema: { ca: "El Porronet", es: "El Porronet", en: "El Porronet" },
      pregunta: {
        ca: "De quina comparsa històrica de Terrassa es van escindir els joves fundadors d'El Porronet?",
        es: "¿De qué comparsa histórica de Terrassa se escindieron los jóvenes fundadores de El Porronet?",
        en: "From which historic Terrassa carnival troupe did the young founders of El Porronet split off?"
      },
      opcions: {
        ca: ["La Llanterna", "Carnivals", "Groc Cridaner"],
        es: ["La Llanterna", "Carnivals", "Groc Cridaner"],
        en: ["La Llanterna", "Carnivals", "Groc Cridaner"]
      },
      explicacio: {
        ca: "Tal com recull el Diari de Terrassa, El Porronet va néixer el 1995 a partir d'un grup de joves de La Llanterna.",
        es: "Tal como recoge el Diari de Terrassa, El Porronet nació en 1995 a partir de un grupo de jóvenes de La Llanterna.",
        en: "As documented by Diari de Terrassa, El Porronet started in 1995 as a spin-off by young members of La Llanterna."
      }
    },
    {
      id: 3,
      correcta: 1,
      tema: { ca: "Carnestoltes de Terrassa", es: "Carnaval de Terrassa", en: "Terrassa Carnival" },
      pregunta: {
        ca: "En quin any es va recuperar l'etapa contemporània del Carnestoltes de Terrassa després del franquisme?",
        es: "¿En qué año se recuperó la etapa contemporánea del Carnaval de Terrassa tras el franquismo?",
        en: "In which year did the modern era of the Terrassa Carnival return to the streets after the Franco-era ban?"
      },
      opcions: {
        ca: ["1968", "1978", "1989"],
        es: ["1968", "1978", "1989"],
        en: ["1968", "1978", "1989"]
      },
      explicacio: {
        ca: "La recuperació democràtica del Carnestoltes terrassenc s'inicia el 1978; per això el 2027 arriba a la 50a edició.",
        es: "La recuperación democrática del Carnaval egarense arranca en 1978; por eso en 2027 cumple su 50.ª edición.",
        en: "Terrassa's modern Carnival restarted in 1978, meaning 2027 marks its 50th edition."
      }
    },
    {
      id: 4,
      correcta: 2,
      tema: { ca: "Carnestoltes de Terrassa", es: "Carnaval de Terrassa", en: "Terrassa Carnival" },
      pregunta: {
        ca: "Quina entitat organitza actualment el Carnestoltes de Terrassa juntament amb l'Ajuntament?",
        es: "¿Qué entidad organiza actualmente el Carnaval de Terrassa junto con el Ayuntamiento?",
        en: "Which local association currently organizes the Terrassa Carnival alongside the City Council?"
      },
      opcions: {
        ca: ["La Colla del Drac", "L'Associació de la Rambla", "La Confraria La Mascarada"],
        es: ["La Colla del Drac", "La Asociación de la Rambla", "La Confraria La Mascarada"],
        en: ["La Colla del Drac", "Rambla Carnival Guild", "Confraria La Mascarada"]
      },
      explicacio: {
        ca: "La Confraria La Mascarada és l'entitat encarregada de coordinar els actes i preservar els rituals del Carnestoltes terrassenc.",
        es: "La Confraria La Mascarada es la entidad encargada de coordinar los actos y preservar los rituales del Carnaval de Terrassa.",
        en: "Confraria La Mascarada is the non-profit guild responsible for coordinating the city's Carnival events and rituals."
      }
    },
    {
      id: 5,
      correcta: 0,
      tema: { ca: "Història local", es: "Historia local", en: "Local history" },
      pregunta: {
        ca: "Quina entitat històrica va organitzar l'Enterrament del Carnestoltes de Terrassa del 1991 al 2013 i va cedir el seu arxiu a l'Arxiu Tobella?",
        es: "¿Qué entidad histórica organizó el Entierro del Carnaval de Terrassa de 1991 a 2013 y cedió su fondo al Arxiu Tobella?",
        en: "Which historic group ran Terrassa's Burial of the Carnival from 1991 to 2013 before donating its archive to Arxiu Tobella?"
      },
      opcions: {
        ca: ["La Sussietat de l'Embut", "Els Minyons del Raval", "La Colla del Porró"],
        es: ["La Sussietat de l'Embut", "Els Minyons del Raval", "La Colla del Porró"],
        en: ["La Sussietat de l'Embut", "Els Minyons del Raval", "La Colla del Porró"]
      },
      explicacio: {
        ca: "La Sussietat de l'Embut va marcar més de dues dècades de sàtira i va editar el llibre dels 30 anys del Carnestoltes (1978–2007).",
        es: "La Sussietat de l'Embut marcó más de dos décadas de sátira y publicó el libro de los 30 años del Carnaval (1978–2007).",
        en: "La Sussietat de l'Embut shaped over two decades of Carnival satire and published the 30-year history book (1978–2007)."
      }
    },
    {
      id: 6,
      correcta: 1,
      tema: { ca: "Tradició terrassenca", es: "Tradición egarense", en: "Terrassa tradition" },
      pregunta: {
        ca: "Quin nom satíric rep l'edifici de l'Ajuntament de Terrassa durant el Carnestoltes i la vetlla del Rei?",
        es: "¿Qué nombre satírico recibe el edificio del Ayuntamiento de Terrassa durante el Carnaval y el velatorio del Rey?",
        en: "What satirical nickname is given to Terrassa City Hall during Carnival and the King's wake?"
      },
      opcions: {
        ca: ["El Palau del Porró", "L'Ajuntafems", "La Casa de les Màscares"],
        es: ["El Palau del Porró", "L'Ajuntafems", "La Casa de les Màscares"],
        en: ["El Palau del Porró", "L'Ajuntafems", "The House of Masks"]
      },
      explicacio: {
        ca: "Durant el Carnestoltes, l'Ajuntament al Raval de Montserrat es converteix simbòlicament en l'«Ajuntafems».",
        es: "Durante el Carnaval, el Ayuntamiento en el Raval de Montserrat se convierte simbólicamente en el «Ajuntafems».",
        en: "During Carnival, City Hall on Raval de Montserrat is playfully renamed the «Ajuntafems»."
      }
    },
    {
      id: 7,
      correcta: 2,
      tema: { ca: "Cultura popular", es: "Cultura popular", en: "Popular culture" },
      pregunta: {
        ca: "Quina bèstia de foc terrassenca fa el paper de vídua desconsolada a l'Enterrament del Dimecres de Cendra?",
        es: "¿Qué bestia de fuego de Terrassa hace el papel de viuda desconsolada en el Entierro del Miércoles de Ceniza?",
        en: "Which iconic Terrassa fire beast plays the grieving widow in the Ash Wednesday funeral procession?"
      },
      opcions: {
        ca: ["El Drac de Terrassa", "La Víbria d'Ègara", "La Pàjara de Terrassa"],
        es: ["El Drac de Terrassa", "La Víbria d'Ègara", "La Pàjara de Terrassa"],
        en: ["El Drac de Terrassa", "La Víbria d'Ègara", "La Pàjara de Terrassa"]
      },
      explicacio: {
        ca: "Creada el 1983, la Pàjara de Terrassa presideix el dol del seguici fúnebre del Carnestoltes fins a la crema final.",
        es: "Creada en 1983, la Pàjara de Terrassa preside el duelo del cortejo fúnebre del Carnaval hasta la quema final.",
        en: "Created in 1983, La Pàjara de Terrassa leads the Carnival King's mourning procession all the way to the final bonfire."
      }
    },
    {
      id: 8,
      correcta: 0,
      tema: { ca: "Carnestoltes de Terrassa", es: "Carnaval de Terrassa", en: "Terrassa Carnival" },
      pregunta: {
        ca: "En quin espai de la ciutat acaben tradicionalment la rua mortuòria, la crema del Rei i la sardinada popular?",
        es: "¿En qué espacio de la ciudad terminan tradicionalmente la rúa mortuoria, la quema del Rey y la sardinada popular?",
        en: "Where do the Ash Wednesday funeral procession, the burning of the King, and the free sardine roast traditionally end?"
      },
      opcions: {
        ca: ["Al Parc de Vallparadís", "Al Parc de Sant Jordi", "A la Plaça Nova"],
        es: ["En el Parc de Vallparadís", "En el Parc de Sant Jordi", "En la Plaça Nova"],
        en: ["Parc de Vallparadís", "Parc de Sant Jordi", "Plaça Nova"]
      },
      explicacio: {
        ca: "El seguici baixa fins al Parc de Vallparadís (zona del Castell Cartoixa), on es llegeix el testament i es fa la sardinada.",
        es: "La comitiva baja hasta el Parc de Vallparadís (zona del Castell Cartoixa), donde se lee el testamento y se celebra la sardinada.",
        en: "The procession finishes in Parc de Vallparadís (near Castell Cartoixa) with the testament reading, burning, and sardine roast."
      }
    },
    {
      id: 9,
      correcta: 1,
      tema: { ca: "Carnestoltes de Terrassa", es: "Carnaval de Terrassa", en: "Terrassa Carnival" },
      pregunta: {
        ca: "On se celebren habitualment el Ball de Màscares de dissabte a la nit i el lliurament de premis de les comparses?",
        es: "¿Dónde se celebran habitualmente el Baile de Máscaras del sábado por la noche y la entrega de premios de las comparsas?",
        en: "Where are the Saturday night Masquerade Ball and troupe awards ceremony traditionally held?"
      },
      opcions: {
        ca: ["Al Teatre Principal", "Al Recinte Firal de Terrassa", "Al Vapor Ventalló"],
        es: ["En el Teatre Principal", "En el Recinte Firal de Terrassa", "En el Vapor Ventalló"],
        en: ["Teatre Principal", "Recinte Firal de Terrassa", "Vapor Ventalló"]
      },
      explicacio: {
        ca: "El Recinte Firal de Terrassa acull la revetlla del Ball de Màscares i el veredicte del jurat del concurs de comparses.",
        es: "El Recinte Firal de Terrassa acoge la fiesta del Baile de Máscaras y el veredicto del jurado del concurso de comparsas.",
        en: "The Recinte Firal de Terrassa hosts the Saturday Masquerade Ball and the jury's awards ceremony."
      }
    },
    {
      id: 10,
      correcta: 2,
      tema: { ca: "Carnestoltes de Terrassa", es: "Carnaval de Terrassa", en: "Terrassa Carnival" },
      pregunta: {
        ca: "Quin honor especial guanya la comparsa que obté el 1r premi del concurs de Terrassa per a l'edició següent?",
        es: "¿Qué honor especial obtiene la comparsa ganadora del 1.er premio de Terrassa para la edición siguiente?",
        en: "What special honour does the 1st-prize troupe earn for the following year's Terrassa Carnival?"
      },
      opcions: {
        ca: ["Dissenyar el cartell de la Festa Major", "Triar la data del Dimecres de Cendra", "Ser la Comparsa Oficial que encapçala la rua"],
        es: ["Diseñar el cartel de la Festa Major", "Elegir la fecha del Miércoles de Ceniza", "Ser la Comparsa Oficial que encabeza la rúa"],
        en: ["Designing the Festa Major poster", "Choosing the date of Ash Wednesday", "Serving as the Official Troupe leading the parade"]
      },
      explicacio: {
        ca: "La colla guanyadora assumeix el paper de Comparsa Oficial l'any següent; El Porronet ho ha estat tres vegades (2011, 2017 i 2023).",
        es: "La comparsa ganadora asume el papel de Comparsa Oficial al año siguiente; El Porronet lo ha sido tres veces (2011, 2017 y 2023).",
        en: "The winning troupe becomes the Official Troupe the next year; El Porronet has held that role three times (2011, 2017, and 2023)."
      }
    },
    {
      id: 11,
      correcta: 0,
      tema: { ca: "El Porronet", es: "El Porronet", en: "El Porronet" },
      pregunta: {
        ca: "Amb quin lema va guanyar El Porronet el primer 1r premi de la seva història l'any 2002?",
        es: "¿Con qué lema ganó El Porronet el primer 1.er premio de su historia en el año 2002?",
        en: "With which theme did El Porronet win their very first 1st prize in 2002?"
      },
      opcions: {
        ca: ["«Foc al cos»", "«Mad Max»", "«Homes bala»"],
        es: ["«Foc al cos»", "«Mad Max»", "«Homes bala»"],
        en: ["«Foc al cos»", "«Mad Max»", "«Homes bala»"]
      },
      explicacio: {
        ca: "El 2002, «Foc al cos» va donar a El Porronet el primer dels seus quatre primers premis a la rua de Terrassa.",
        es: "En 2002, «Foc al cos» dio a El Porronet el primero de sus cuatro primeros premios en la rúa de Terrassa.",
        en: "In 2002, «Foc al cos» gave El Porronet the first of their four 1st-prize trophies at the Terrassa parade."
      }
    },
    {
      id: 12,
      correcta: 1,
      tema: { ca: "El Porronet", es: "El Porronet", en: "El Porronet" },
      pregunta: {
        ca: "Quin edifici emblemàtic de Terrassa apareixia completament cobert d'heura a la carrossa «Hiedra» d'El Porronet el 2008?",
        es: "¿Qué edificio emblemático de Terrassa aparecía completamente cubierto de hiedra en la carroza «Hiedra» de El Porronet en 2008?",
        en: "Which Terrassa landmark was depicted completely overgrown with ivy on El Porronet's 2008 float («Hiedra»)?"
      },
      opcions: {
        ca: ["La Masia Freixa", "L'Edifici Gutenberg", "El Castell Cartoixa"],
        es: ["La Masia Freixa", "El Edificio Gutenberg", "El Castell Cartoixa"],
        en: ["Masia Freixa", "The Gutenberg Building", "Castell Cartoixa"]
      },
      explicacio: {
        ca: "La carrossa del 2008 imaginava l'Edifici Gutenberg de Terrassa envaït per la vegetació en un futur llunyà.",
        es: "La carroza de 2008 imaginaba el Edificio Gutenberg de Terrassa invadido por la vegetación en un futuro lejano.",
        en: "The 2008 float imagined Terrassa's Gutenberg Building overtaken by wild ivy in the distant future."
      }
    },
    {
      id: 13,
      correcta: 2,
      tema: { ca: "El Porronet", es: "El Porronet", en: "El Porronet" },
      pregunta: {
        ca: "Com a Comparsa Oficial del 2011, quina novetat històrica va fer El Porronet per primera vegada en 34 edicions?",
        es: "Como Comparsa Oficial de 2011, ¿qué novedad histórica hizo El Porronet por primera vez en 34 ediciones?",
        en: "As Official Troupe in 2011, what unprecedented twist did El Porronet pull off for the first time in 34 editions?"
      },
      opcions: {
        ca: ["Va fer la rua a primera hora del matí", "Va substituir totes les carrosses per bicicletes", "Va proclamar la República del Carnestoltes amb el President Repubis Anus"],
        es: ["Hizo la rúa a primera hora de la mañana", "Sustituyó todas las carrozas por bicicletas", "Proclamó la República del Carnaval con el Presidente Repubis Anus"],
        en: ["Held the main parade at sunrise", "Replaced every float with bicycles", "Proclaimed the Carnival Republic with President Repubis Anus instead of a King"]
      },
      explicacio: {
        ca: "Segons va recollir Nació Digital (La Torre del Palau), el 2011 no hi va haver Rei: El Porronet va instaurar la República del Carnestoltes.",
        es: "Según recogió Nació Digital (La Torre del Palau), en 2011 no hubo Rey: El Porronet instauró la República del Carnaval.",
        en: "As reported by Nació Digital (La Torre del Palau), El Porronet replaced the Carnival King with President Repubis Anus."
      }
    },
    {
      id: 14,
      correcta: 1,
      tema: { ca: "El Porronet", es: "El Porronet", en: "El Porronet" },
      pregunta: {
        ca: "Aproximadament quantes persones van desfilar amb El Porronet el 2014 («Xingada de la mort»), sent la segona comparsa més nombrosa?",
        es: "¿Aproximadamente cuántas personas desfilaron con El Porronet en 2014 («Xingada de la mort»), siendo la segunda comparsa más numerosa?",
        en: "Roughly how many people marched with El Porronet in 2014 («Xingada de la mort»), making them the 2nd largest troupe?"
      },
      opcions: {
        ca: ["Unes 50 persones", "Unes 150 persones", "Unes 400 persones"],
        es: ["Unas 50 personas", "Unas 150 personas", "Unas 400 personas"],
        en: ["Around 50 people", "Around 150 people", "Around 400 people"]
      },
      explicacio: {
        ca: "Amb unes 150 persones maquillades de morts mexicans, El Porronet va obrir la rua adulta del 2014.",
        es: "Con unas 150 personas maquilladas de muertos mexicanos, El Porronet abrió la rúa adulta de 2014.",
        en: "Around 150 members dressed in Mexican Day of the Dead makeup opened the 2014 adult parade."
      }
    },
    {
      id: 15,
      correcta: 2,
      tema: { ca: "El Porronet", es: "El Porronet", en: "El Porronet" },
      pregunta: {
        ca: "A ritme de quin famós grup musical va guanyar El Porronet el 1r premi del 2016 amb «Mira't el cul, cipot»?",
        es: "¿A ritmo de qué famoso grupo musical ganó El Porronet el 1.er premio de 2016 con «Mira't el cul, cipot»?",
        en: "Dancing to which famous music group did El Porronet win 1st prize in 2016 with «Mira't el cul, cipot»?"
      },
      opcions: {
        ca: ["ABBA", "Queen", "Village People"],
        es: ["ABBA", "Queen", "Village People"],
        en: ["ABBA", "Queen", "Village People"]
      },
      explicacio: {
        ca: "El Diari de Terrassa va destacar la victòria d'El Porronet el 2016 amb una posada en escena satírica a ritme dels Village People.",
        es: "El Diari de Terrassa destacó la victoria de El Porronet en 2016 con una puesta en escena satírica a ritmo de Village People.",
        en: "Diari de Terrassa highlighted El Porronet's 2016 win, featuring giant float masks and choreography to the Village People."
      }
    },
    {
      id: 16,
      correcta: 0,
      tema: { ca: "Terrassa i rodalies", es: "Terrassa y cercanías", en: "Terrassa & nearby" },
      pregunta: {
        ca: "El 2017 («Xuxamblea Copular»), a més de cedir el primer lloc a La Llanterna, en quin municipi veí van desfilar també els joves d'El Porronet una setmana després?",
        es: "En 2017 («Xuxamblea Copular»), además de ceder el primer puesto a La Llanterna, ¿en qué municipio vecino desfilaron también los jóvenes de El Porronet una semana después?",
        en: "In 2017 («Xuxamblea Copular»), after yielding 1st place in line to La Llanterna, in which nearby town did El Porronet's youth also parade a week later?"
      },
      opcions: {
        ca: ["Viladecavalls", "Matadepera", "Rubí"],
        es: ["Viladecavalls", "Matadepera", "Rubí"],
        en: ["Viladecavalls", "Matadepera", "Rubí"]
      },
      explicacio: {
        ca: "Tal com va informar el Diari de Terrassa, unes 45 persones coordinades pels joves d'El Porronet van portar la comparsa a la rua de Viladecavalls.",
        es: "Según informó el Diari de Terrassa, unas 45 personas coordinadas por los jóvenes de El Porronet llevaron la comparsa a la rúa de Viladecavalls.",
        en: "As reported by Diari de Terrassa, around 45 young Porronet members also took the show to nearby Viladecavalls."
      }
    },
    {
      id: 17,
      correcta: 1,
      tema: { ca: "El Porronet", es: "El Porronet", en: "El Porronet" },
      pregunta: {
        ca: "En quin mes inusual es va celebrar el Carnestoltes de Terrassa 2022 que va guanyar El Porronet amb «Ganes de carn, ganes de peix»?",
        es: "¿En qué mes inusual se celebró el Carnaval de Terrassa 2022 que ganó El Porronet con «Ganes de carn, ganes de peix»?",
        en: "In which unusual month was the 2022 Terrassa Carnival held, where El Porronet won 1st prize with «Ganes de carn, ganes de peix»?"
      },
      opcions: {
        ca: ["Abril", "Juny", "Octubre"],
        es: ["Abril", "Junio", "Octubre"],
        en: ["April", "June", "October"]
      },
      explicacio: {
        ca: "Després de la pausa de la pandèmia, el 45è Carnestoltes es va celebrar el 4 de juny del 2022, i el gran peix taronja d'El Porronet s'hi va endur el 1r premi.",
        es: "Tras la pausa por la pandemia, el 45.º Carnaval se celebró el 4 de junio de 2022, y el gran pez naranja de El Porronet se llevó el 1.er premio.",
        en: "After pandemic delays, the 45th Carnival took place on 4 June 2022, where El Porronet's giant orange fish float won 1st prize."
      }
    },
    {
      id: 18,
      correcta: 2,
      tema: { ca: "El Porronet", es: "El Porronet", en: "El Porronet" },
      pregunta: {
        ca: "Com es deia el personatge no binari investit com a «Analdessa» des del balcó de l'Ajuntament a les «Ereccions Municipals» d'El Porronet del 2023?",
        es: "¿Cómo se llamaba el personaje no binario investido como «Analdessa» desde el balcón del Ayuntamiento en las «Ereccions Municipals» de El Porronet de 2023?",
        en: "What was the name of the non-binary «Analdessa» inaugurated from City Hall's balcony during El Porronet's 2023 Official Troupe («Ereccions Municipals»)?"
      },
      opcions: {
        ca: ["Reina Carnestoltes", "Lola Mascarada", "Susi Pote"],
        es: ["Reina Carnestoltes", "Lola Mascarada", "Susi Pote"],
        en: ["Reina Carnestoltes", "Lola Mascarada", "Susi Pote"]
      },
      explicacio: {
        ca: "Món Terrassa i Diari de Terrassa van recollir la investidura de l'Analdessa Susi Pote i la sàtira electoral del partit únic PDT (Porronet de Terrassa).",
        es: "Món Terrassa y Diari de Terrassa recogieron la investidura de la Analdessa Susi Pote y la sátira electoral del partido único PDT (Porronet de Terrassa).",
        en: "Món Terrassa and Diari de Terrassa covered Analdessa Susi Pote's inauguration and El Porronet's satirical single-party campaign (PDT)."
      }
    },
    {
      id: 19,
      correcta: 0,
      tema: { ca: "El Porronet", es: "El Porronet", en: "El Porronet" },
      pregunta: {
        ca: "A què va retre homenatge la comparsa del 30è aniversari d'El Porronet el 2025, titulada «El Music-Anal»?",
        es: "¿A qué rindió homenaje la comparsa del 30.º aniversario de El Porronet en 2025, titulada «El Music-Anal»?",
        en: "What did El Porronet's 30th-anniversary troupe in 2025 («El Music-Anal») pay tribute to?"
      },
      opcions: {
        ca: ["Als grans musicals famosos, com «Cantant sota la pluja»", "A les pel·lícules clàssiques de ciència-ficció", "Als grups de rock de Terrassa"],
        es: ["A los grandes musicales famosos, como «Cantando bajo la lluvia»", "A las películas clásicas de ciencia ficción", "A los grupos de rock de Terrassa"],
        en: ["Famous stage and film musicals like Singin' in the Rain", "Classic science-fiction movies", "Local Terrassa rock bands"]
      },
      explicacio: {
        ca: "El 2025, El Porronet va celebrar 30 anys amb disfresses de musicals mítics que el públic havia d'endevinar al pas de la rua.",
        es: "En 2025, El Porronet celebró 30 años con disfraces de musicales míticos que el público debía adivinar al paso de la rúa.",
        en: "In 2025, El Porronet celebrated 30 years with costumes inspired by famous musicals for the parade crowd to guess."
      }
    },
    {
      id: 20,
      correcta: 1,
      tema: { ca: "Actualitat", es: "Actualidad", en: "Recent edition" },
      pregunta: {
        ca: "Quina problemàtica va criticar El Porronet el 2026 amb «Cremats», quedant en 4a posició d'entre 25 comparses?",
        es: "¿Qué problemática criticó El Porronet en 2026 con «Cremats», quedando en 4.ª posición entre 25 comparsas?",
        en: "What issue did El Porronet satirize in 2026 with «Cremats», finishing 4th out of 25 troupes?"
      },
      opcions: {
        ca: ["Els retards del transport públic", "La mala gestió dels incendis", "La pujada del preu dels lloguers"],
        es: ["Los retrasos del transporte público", "La mala gestión de los incendios", "La subida del precio de los alquileres"],
        en: ["Public transport delays", "Wildfire mismanagement", "Rising housing rents"]
      },
      explicacio: {
        ca: "Al 49è Carnestoltes de Terrassa (2026), recollit per Món Terrassa, «Cremats» va fer una crítica àcida a la gestió dels incendis.",
        es: "En el 49.º Carnaval de Terrassa (2026), recogido por Món Terrassa, «Cremats» lanzó una crítica ácida a la gestión de los incendios.",
        en: "At the 49th Terrassa Carnival (2026), covered by Món Terrassa, «Cremats» delivered a sharp satire on wildfire mismanagement."
      }
    }
  ];

  window.PORRONET_TRIVIA = {
    preguntes: PREGUNTES,
    resultats: RESULTATS
  };
})();
