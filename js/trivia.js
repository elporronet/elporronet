/* =========================================================================
   EL PORRONET · LÒGICA DEL JOC TRIVIAL
   -------------------------------------------------------------------------
   - 20 preguntes amb 3 opcions (només 1 de correcta)
   - Recull totes les respostes i mostra el resultat final amb 4 missatges
     segons els encerts: <5, 5–14, 15–19 o 20/20 perfecte
   - Revisió completa de totes les respostes amb explicació
   - Suport complet de canvi d'idioma en viu (CAT / ESP / ENG) sense perdre
     el progrés de la partida
   ========================================================================= */

(function () {
  "use strict";

  var contenidor = document.getElementById("trivia-joc");
  var dades = window.PORRONET_TRIVIA;
  var I18N = window.PORRONET_I18N;
  var U = window.PORRONET_UTILS;

  if (!contenidor || !dades || !Array.isArray(dades.preguntes) || !dades.preguntes.length) {
    return;
  }

  var preguntes = dades.preguntes;
  var total = preguntes.length;
  var LLETRES = ["A", "B", "C"];

  var fase = "inici"; /* "inici" | "jugant" | "resultat" */
  var indexActual = 0;
  var respostes = [];
  var mostrarRevisio = false;

  function idioma() {
    var codi = I18N && typeof I18N.obteIdioma === "function" ? I18N.obteIdioma() : "ca";
    return (codi === "es" || codi === "en") ? codi : "ca";
  }

  function tr(clau, vars) {
    return I18N ? I18N.t(clau, vars) : "";
  }

  function textLocal(obj) {
    if (!obj) return "";
    var lang = idioma();
    return obj[lang] !== undefined ? obj[lang] : (obj.ca || "");
  }

  function reiniciaPartida(comencaJa) {
    respostes = new Array(total);
    for (var i = 0; i < total; i++) respostes[i] = null;
    indexActual = 0;
    mostrarRevisio = false;
    fase = comencaJa ? "jugant" : "inici";
    renderitza();
  }

  function comptaRespostes() {
    var n = 0;
    for (var i = 0; i < total; i++) {
      if (respostes[i] !== null) n++;
    }
    return n;
  }

  function primeraSenseRespondre() {
    for (var i = 0; i < total; i++) {
      if (respostes[i] === null) return i;
    }
    return -1;
  }

  function calculaEncerts() {
    var encerts = 0;
    for (var i = 0; i < total; i++) {
      if (respostes[i] === preguntes[i].correcta) encerts++;
    }
    return encerts;
  }

  function obteNivell(encerts) {
    if (encerts === total) return "perfecte";
    if (encerts >= 15) return "alt";
    if (encerts >= 5) return "mitja";
    return "baix";
  }

  function enfocaElement(selector) {
    var el = contenidor.querySelector(selector);
    if (el && typeof el.focus === "function") el.focus();
  }

  function renderitzaInici() {
    contenidor.innerHTML =
      '<div class="targeta trivia-inici">' +
        '<div class="trivia-inici__icona" aria-hidden="true">🎯</div>' +
        '<h3 class="trivia-inici__titol">' + U.escapa(tr("triviaStartTitle")) + "</h3>" +
        '<p class="trivia-inici__text">' + U.escapa(tr("triviaStartDesc")) + "</p>" +
        '<ul class="trivia-inici__dades">' +
          '<li class="trivia-inici__dada"><strong>' + total + "</strong><span>" + U.escapa(tr("triviaStatQuestions")) + "</span></li>" +
          '<li class="trivia-inici__dada"><strong>3</strong><span>' + U.escapa(tr("triviaStatOptions")) + "</span></li>" +
          '<li class="trivia-inici__dada"><strong>1</strong><span>' + U.escapa(tr("triviaStatCorrect")) + "</span></li>" +
        "</ul>" +
        '<button type="button" class="boto" id="trivia-comenca">' + U.escapa(tr("triviaStartBtn")) + "</button>" +
      "</div>";

    var botoComenca = document.getElementById("trivia-comenca");
    if (botoComenca) {
      botoComenca.addEventListener("click", function () {
        reiniciaPartida(true);
        enfocaElement(".trivia-pregunta");
      });
    }
  }

  function renderitzaPregunta() {
    var q = preguntes[indexActual];
    var opcions = textLocal(q.opcions) || [];
    var tema = textLocal(q.tema);
    var seleccionada = respostes[indexActual];
    var respostesFetes = comptaRespostes();
    var pct = Math.round((respostesFetes / total) * 100);
    var esUltima = indexActual === total - 1;
    var totesRespostes = respostesFetes === total;

    var opcionsHtml = opcions.map(function (textOpcio, idx) {
      var activa = seleccionada === idx;
      return (
        '<button type="button" class="trivia-opcio' + (activa ? " es-seleccionada" : "") + '" ' +
          'role="radio" aria-checked="' + (activa ? "true" : "false") + '" data-opcio="' + idx + '">' +
          '<span class="trivia-opcio__lletra" aria-hidden="true">' + LLETRES[idx] + "</span>" +
          '<span class="trivia-opcio__text">' + U.escapa(textOpcio) + "</span>" +
          '<span class="trivia-opcio__marca" aria-hidden="true">✓</span>' +
        "</button>"
      );
    }).join("");

    var passosHtml = preguntes.map(function (_item, idx) {
      var classes = ["trivia-pas"];
      if (respostes[idx] !== null) classes.push("es-resposta");
      if (idx === indexActual) classes.push("es-actual");
      return (
        '<button type="button" class="' + classes.join(" ") + '" data-pas="' + idx + '" ' +
          'aria-label="' + U.escapa(tr("triviaJumpQuestionAria", { n: idx + 1 })) + '"' +
          (idx === indexActual ? ' aria-current="step"' : "") + ">" +
          (idx + 1) +
        "</button>"
      );
    }).join("");

    var textSeguent;
    var classeSeguent = "boto";
    var desactivaSeguent = false;

    if (esUltima) {
      if (totesRespostes) {
        textSeguent = tr("triviaFinishBtn");
        classeSeguent = "boto boto--vermell";
      } else {
        textSeguent = tr("triviaGoMissingBtn");
        desactivaSeguent = seleccionada === null;
      }
    } else {
      textSeguent = tr("triviaNextBtn");
      desactivaSeguent = seleccionada === null;
    }

    contenidor.innerHTML =
      '<div class="targeta trivia-joc">' +
        '<div class="trivia-capcalera">' +
          '<p class="trivia-progres-text">' + U.escapa(tr("triviaQuestionOf", { current: indexActual + 1, total: total })) + "</p>" +
          (tema ? '<span class="trivia-tema">' + U.escapa(tema) + "</span>" : "") +
        "</div>" +
        '<div class="trivia-barra" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + respostesFetes + '" ' +
          'aria-label="' + U.escapa(tr("triviaAnsweredCount", { answered: respostesFetes, total: total })) + '">' +
          '<span class="trivia-barra__omplert" style="width:' + pct + '%"></span>' +
        "</div>" +
        '<h3 class="trivia-pregunta" tabindex="-1">' + U.escapa(textLocal(q.pregunta)) + "</h3>" +
        '<div class="trivia-opcions" role="radiogroup" aria-label="' + U.escapa(tr("triviaOptionsAria")) + '">' +
          opcionsHtml +
        "</div>" +
        '<div class="trivia-controls">' +
          '<button type="button" class="boto boto--contorn" id="trivia-anterior"' + (indexActual === 0 ? " disabled" : "") + ">" +
            U.escapa(tr("triviaPrevBtn")) +
          "</button>" +
          '<p class="trivia-estat-respostes" aria-live="polite">' +
            U.escapa(tr("triviaAnsweredCount", { answered: respostesFetes, total: total })) +
          "</p>" +
          '<button type="button" class="' + classeSeguent + '" id="trivia-seguent"' + (desactivaSeguent ? " disabled" : "") + ">" +
            U.escapa(textSeguent) +
          "</button>" +
        "</div>" +
        '<div class="trivia-passos" aria-label="' + U.escapa(tr("triviaStepsAria")) + '">' +
          passosHtml +
        "</div>" +
      "</div>";

    contenidor.querySelectorAll("[data-opcio]").forEach(function (boto) {
      boto.addEventListener("click", function () {
        var idxOpcio = Number(boto.getAttribute("data-opcio"));
        respostes[indexActual] = idxOpcio;
        renderitzaPregunta();
        var botoActiu = contenidor.querySelector('[data-opcio="' + idxOpcio + '"]');
        if (botoActiu) botoActiu.focus();
      });
    });

    var botoAnt = document.getElementById("trivia-anterior");
    if (botoAnt) {
      botoAnt.addEventListener("click", function () {
        if (indexActual > 0) {
          indexActual--;
          renderitzaPregunta();
          enfocaElement(".trivia-pregunta");
        }
      });
    }

    var botoSeg = document.getElementById("trivia-seguent");
    if (botoSeg) {
      botoSeg.addEventListener("click", function () {
        if (esUltima) {
          var pendent = primeraSenseRespondre();
          if (pendent === -1) {
            fase = "resultat";
            renderitzaResultat();
            enfocaElement(".trivia-resultat__titol");
          } else {
            indexActual = pendent;
            renderitzaPregunta();
            enfocaElement(".trivia-pregunta");
          }
        } else if (indexActual < total - 1) {
          indexActual++;
          renderitzaPregunta();
          enfocaElement(".trivia-pregunta");
        }
      });
    }

    contenidor.querySelectorAll("[data-pas]").forEach(function (botoPas) {
      botoPas.addEventListener("click", function () {
        var desti = Number(botoPas.getAttribute("data-pas"));
        if (!isNaN(desti) && desti >= 0 && desti < total) {
          indexActual = desti;
          renderitzaPregunta();
          enfocaElement(".trivia-pregunta");
        }
      });
    });
  }

  function renderitzaResultat() {
    var encerts = calculaEncerts();
    var nivell = obteNivell(encerts);
    var blocNivell = dades.resultats[nivell] || dades.resultats.baix;
    var textosNivell = textLocal(blocNivell);
    var pct = Math.round((encerts / total) * 100);

    var revisioHtml = "";
    if (mostrarRevisio) {
      var itemsHtml = preguntes.map(function (q, idx) {
        var opcions = textLocal(q.opcions) || [];
        var resp = respostes[idx];
        var encert = resp === q.correcta;
        var textUsuari = resp !== null && opcions[resp] !== undefined ? opcions[resp] : "—";
        var textCorrecta = opcions[q.correcta] !== undefined ? opcions[q.correcta] : "";
        var explicacio = textLocal(q.explicacio);

        return (
          '<li class="trivia-revisio__item ' + (encert ? "es-encert" : "es-error") + '">' +
            '<p class="trivia-revisio__pregunta">' +
              (encert ? "✅ " : "❌ ") + (idx + 1) + ". " + U.escapa(textLocal(q.pregunta)) +
            "</p>" +
            '<p class="trivia-revisio__detall">' +
              "<strong>" + U.escapa(tr("triviaYourAnswer")) + ":</strong> " + U.escapa(textUsuari) +
              (!encert
                ? " · <strong>" + U.escapa(tr("triviaCorrectAnswer")) + ":</strong> " + U.escapa(textCorrecta)
                : "") +
            "</p>" +
            (explicacio ? '<p class="trivia-revisio__explicacio">' + U.escapa(explicacio) + "</p>" : "") +
          "</li>"
        );
      }).join("");

      revisioHtml =
        '<div class="trivia-revisio" id="trivia-revisio">' +
          '<h4 class="trivia-revisio__titol">' + U.escapa(tr("triviaReviewTitle")) + "</h4>" +
          '<ol class="trivia-revisio__llista">' + itemsHtml + "</ol>" +
        "</div>";
    }

    contenidor.innerHTML =
      '<div class="targeta trivia-resultat trivia-resultat--' + nivell + '">' +
        '<div class="trivia-resultat__capcalera">' +
          '<div class="trivia-resultat__icona" aria-hidden="true">' + U.escapa(blocNivell.icona || "🎭") + "</div>" +
          '<div class="trivia-resultat__puntuacio">' + encerts + " / " + total + "</div>" +
          '<p class="trivia-resultat__etiqueta">' + U.escapa(tr("triviaScoreLabel", { score: encerts, total: total, pct: pct })) + "</p>" +
        "</div>" +
        '<h3 class="trivia-resultat__titol" tabindex="-1">' + U.escapa(textosNivell.titol) + "</h3>" +
        '<p class="trivia-resultat__missatge">' + U.escapa(textosNivell.missatge) + "</p>" +
        '<div class="trivia-resultat__accions">' +
          '<button type="button" class="boto" id="trivia-repeteix">' + U.escapa(tr("triviaPlayAgainBtn")) + "</button>" +
          '<button type="button" class="boto boto--contorn" id="trivia-toggle-revisio" aria-expanded="' + (mostrarRevisio ? "true" : "false") + '">' +
            U.escapa(mostrarRevisio ? tr("triviaHideReviewBtn") : tr("triviaShowReviewBtn")) +
          "</button>" +
        "</div>" +
        revisioHtml +
      "</div>";

    var botoRepeteix = document.getElementById("trivia-repeteix");
    if (botoRepeteix) {
      botoRepeteix.addEventListener("click", function () {
        reiniciaPartida(true);
        enfocaElement(".trivia-pregunta");
      });
    }

    var botoRevisio = document.getElementById("trivia-toggle-revisio");
    if (botoRevisio) {
      botoRevisio.addEventListener("click", function () {
        mostrarRevisio = !mostrarRevisio;
        renderitzaResultat();
        var nouBoto = document.getElementById("trivia-toggle-revisio");
        if (nouBoto) nouBoto.focus();
      });
    }
  }

  function renderitza() {
    if (fase === "jugant") {
      renderitzaPregunta();
    } else if (fase === "resultat") {
      renderitzaResultat();
    } else {
      renderitzaInici();
    }
  }

  reiniciaPartida(false);

  if (I18N) {
    I18N.enCanviar(renderitza);
  }

  window.PORRONET_TRIVIA_JOC = {
    reinicia: function () { reiniciaPartida(false); },
    comenca: function () { reiniciaPartida(true); }
  };
})();
