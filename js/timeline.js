/* =========================================================================
   EL PORRONET · LÍNIA CRONOLÒGICA HORITZONTAL I DIÀLEG D'ANY
   -------------------------------------------------------------------------
   - Renderitza totes les participacions ordenades cronològicament
   - Scroll horitzontal (arrossegar amb ratolí, roda, teclat, botons i tàctil)
   - Animació suau de moviment lateral automàtic (amb botó de pausa)
   - Diàleg emergent amb fitxa de disfressa i carrossa i accés a la galeria
   - Suport complet de canvi d'idioma en viu (CAT / ESP / ENG)
   ========================================================================= */

(function () {
  "use strict";

  var cfg = (window.PORRONET_CONFIG && window.PORRONET_CONFIG.historia) || {};
  var I18N = window.PORRONET_I18N;
  var utils = window.PORRONET_UTILS;
  var galeria = window.PORRONET_GALERIA;

  var finestra = document.getElementById("cronologia-finestra");
  var pista = document.getElementById("cronologia-pista");
  var barraAnys = document.getElementById("cronologia-anys");
  var barraProgres = document.getElementById("cronologia-progres");
  var botoAnt = document.getElementById("cronologia-anterior");
  var botoSeg = document.getElementById("cronologia-seguent");
  var botoPlay = document.getElementById("cronologia-play");

  var dialegAny = document.getElementById("dialeg-any");
  var dialegContingut = document.getElementById("dialeg-contingut");
  var dialegAnt = document.getElementById("dialeg-anterior");
  var dialegSeg = document.getElementById("dialeg-seguent");

  if (!finestra || !pista) return;

  function tr(clau, vars) {
    return I18N ? I18N.t(clau, vars) : "";
  }

  var reduirMoviment = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var dades = [];
  function carregaDades() {
    var font = I18N ? I18N.obteCarnavals() : (window.PORRONET_CARNAVALS || []);
    dades = font.slice().sort(function (a, b) {
      return cfg.ordre === "descendent" ? (b.any - a.any) : (a.any - b.any);
    });
  }

  var usarProvisionals = cfg.imatgesProvisionals !== false;
  var mostrarFonts = cfg.mostrarFonts !== false;

  /* Estat de l'animació lateral */
  var autoActiu = Boolean(cfg.autoDesplacament) && !reduirMoviment;
  var direccioAuto = 1;
  var acumuladorSubpixel = 0;
  var velocitat = Number(cfg.velocitatAuto) || 0.45;
  var pausaFins = 0;
  var ratoliSobre = false;
  var cronologiaEnPantalla = false;
  var arrossegant = false;
  var haArrossegat = false;
  var iniciDragX = 0;
  var iniciScrollLeft = 0;

  var indexDialegActual = -1;
  var origenFocusDialeg = null;
  var obsTargetes = null;

  /* Construeix les etiquetes de distinció d'un any */
  function etiquetesHtml(item) {
    var html = [];
    var dist = item.distincions || [];
    if (dist.indexOf("premi") !== -1) {
      html.push('<span class="etiqueta etiqueta--premi">🏆 ' + utils.escapa(item.resultat || tr("firstPrize")) + "</span>");
    } else if (dist.indexOf("oficial") !== -1) {
      html.push('<span class="etiqueta etiqueta--oficial">👑 ' + utils.escapa(item.resultat || tr("officialTroupe")) + "</span>");
    } else if (item.resultat) {
      html.push('<span class="etiqueta">🎖️ ' + utils.escapa(item.resultat) + "</span>");
    }
    if (dist.indexOf("aniversari") !== -1) {
      html.push('<span class="etiqueta etiqueta--aniversari">🎉 ' + utils.escapa(tr("anniversary30")) + "</span>");
    }
    if (item.verificat === false) {
      html.push('<span class="etiqueta etiqueta--pendent">' + utils.escapa(tr("toComplete")) + "</span>");
    }
    return html.join("");
  }

  function actualitzaAriaControls() {
    if (barraAnys) barraAnys.setAttribute("aria-label", tr("jumpYearAria"));
    if (botoAnt) botoAnt.setAttribute("aria-label", tr("prevYearsAria"));
    if (botoSeg) botoSeg.setAttribute("aria-label", tr("nextYearsAria"));
    if (finestra) finestra.setAttribute("aria-label", tr("timelineRegionAria"));
    actualitzaBotoPlay();

    if (dialegAny) {
      var botoTanca = dialegAny.querySelector("[data-tanca]");
      if (botoTanca) botoTanca.setAttribute("aria-label", tr("closeAria"));
      var navAnys = dialegAny.querySelector(".dialeg__nav");
      if (navAnys) navAnys.setAttribute("aria-label", tr("yearNavAria"));
      if (!dialegAny.open) {
        if (dialegAnt) dialegAnt.textContent = tr("prevYearBtn");
        if (dialegSeg) dialegSeg.textContent = tr("nextYearBtn");
      }
    }
  }

  /* Renderitza els xips d'anys i les targetes de la línia cronològica */
  function renderitzaCronologia(mostrarImmediatament) {
    carregaDades();
    var scrollPrevi = finestra.scrollLeft;

    pista.innerHTML = "";
    barraAnys.innerHTML = "";

    dades.forEach(function (item, idx) {
      var imatges = utils.obteGaleriaAny(item, usarProvisionals);
      var portada = imatges.length ? imatges[0].src : "assets/img/logo.svg";
      var dist = item.distincions || [];

      /* 1. Xip ràpid a la barra d'anys */
      var xip = document.createElement("button");
      xip.type = "button";
      xip.className = "cronologia__xip" + (dist.indexOf("premi") !== -1 ? " cronologia__xip--premi" : "");
      xip.dataset.index = String(idx);
      xip.setAttribute("role", "tab");
      xip.setAttribute("aria-selected", idx === 0 ? "true" : "false");
      xip.textContent = String(item.any);
      xip.title = item.any + " · " + item.titol;
      xip.addEventListener("click", function () {
        pausaTemporalment();
        centraTargeta(idx, true);
      });
      barraAnys.appendChild(xip);

      /* 2. Element de la línia del temps */
      var li = document.createElement("li");
      var classesItem = ["cronologia__item"];
      if (mostrarImmediatament) classesItem.push("es-visible");
      if (dist.indexOf("premi") !== -1) classesItem.push("cronologia__item--premi");
      else if (dist.indexOf("oficial") !== -1) classesItem.push("cronologia__item--oficial");
      if (item.tipus === "sense-rua") classesItem.push("cronologia__item--sense-rua");
      li.className = classesItem.join(" ");
      li.dataset.index = String(idx);
      li.id = "carnaval-" + item.any;

      var numFotosReals = Array.isArray(item.galeria) ? item.galeria.length : 0;
      var textFotos = numFotosReals > 0
        ? ("📷 " + numFotosReals + " " + (numFotosReals === 1 ? tr("photoSingular") : tr("photoPlural")))
        : (imatges.length ? ("🎨 " + tr("visualGallery")) : "");

      var resumDetalls = "";
      if (item.tipus !== "fundacio" && item.tipus !== "sense-rua") {
        var disf = !utils.esPendentDoc(item.disfressa)
          ? utils.trunca(item.disfressa, 58)
          : tr("costumePendingShort");
        resumDetalls =
          '<div class="crono-targeta__detalls">' +
          "<strong>" + utils.escapa(tr("costumeShort")) + ":</strong> " + utils.escapa(disf) +
          "</div>";
      }

      li.innerHTML =
        '<div class="cronologia__node" aria-hidden="true">' + utils.escapa(item.any) + "</div>" +
        '<div class="cronologia__connector" aria-hidden="true"></div>' +
        '<button type="button" class="crono-targeta" aria-label="' +
          utils.escapa(tr("cardAria", { any: item.any, titol: item.titol })) + '">' +
          '<div class="crono-targeta__media">' +
            '<img src="' + portada + '" alt="" loading="lazy">' +
            '<div class="crono-targeta__insignia">' + etiquetesHtml(item) + "</div>" +
            (textFotos ? '<span class="crono-targeta__fotos">' + utils.escapa(textFotos) + "</span>" : "") +
          "</div>" +
          '<div class="crono-targeta__cos">' +
            '<h3 class="crono-targeta__titol">' + utils.escapa((item.icona ? item.icona + " " : "") + item.titol) + "</h3>" +
            '<p class="crono-targeta__resum">' + utils.escapa(item.resum || item.descripcio || "") + "</p>" +
            resumDetalls +
            '<span class="crono-targeta__accio">' +
              "<span>" + utils.escapa(tr("viewDetailsGallery")) + "</span>" +
              '<span class="crono-targeta__fletxa" aria-hidden="true">→</span>' +
            "</span>" +
          "</div>" +
        "</button>";

      var botoTargeta = li.querySelector(".crono-targeta");
      botoTargeta.addEventListener("click", function (ev) {
        if (haArrossegat) {
          ev.preventDefault();
          return;
        }
        obreDialegAny(idx, null, botoTargeta);
      });

      pista.appendChild(li);
    });

    if (!mostrarImmediatament && obsTargetes) {
      pista.querySelectorAll(".cronologia__item").forEach(function (el) {
        obsTargetes.observe(el);
      });
    } else if (!("IntersectionObserver" in window)) {
      pista.querySelectorAll(".cronologia__item").forEach(function (el) {
        el.classList.add("es-visible");
      });
    }

    if (mostrarImmediatament) {
      finestra.scrollLeft = scrollPrevi;
    }
    actualitzaEstatScroll();
  }

  /* Centra una targeta concreta dins de la finestra horitzontal */
  function centraTargeta(idx, suau) {
    var items = pista.querySelectorAll(".cronologia__item");
    var el = items[idx];
    if (!el) return;
    var desti = el.offsetLeft - (finestra.clientWidth - el.offsetWidth) / 2;
    finestra.scrollTo({
      left: Math.max(0, desti),
      behavior: (suau && !reduirMoviment) ? "smooth" : "auto"
    });
  }

  /* Actualitza la barra de progrés i el xip d'any actiu segons la posició */
  function actualitzaEstatScroll() {
    var maxScroll = finestra.scrollWidth - finestra.clientWidth;
    var pct = maxScroll > 0 ? (finestra.scrollLeft / maxScroll) * 100 : 100;
    if (barraProgres) {
      barraProgres.style.width = Math.max(0, Math.min(100, pct)).toFixed(1) + "%";
    }

    var centre = finestra.scrollLeft + finestra.clientWidth / 2;
    var items = pista.querySelectorAll(".cronologia__item");
    var millorIdx = 0;
    var millorDist = Infinity;
    items.forEach(function (el, idx) {
      var c = el.offsetLeft + el.offsetWidth / 2;
      var d = Math.abs(c - centre);
      if (d < millorDist) {
        millorDist = d;
        millorIdx = idx;
      }
    });

    var xips = barraAnys.querySelectorAll(".cronologia__xip");
    xips.forEach(function (x, idx) {
      var actiu = idx === millorIdx;
      x.classList.toggle("es-actiu", actiu);
      x.setAttribute("aria-selected", actiu ? "true" : "false");
    });
  }

  function pausaTemporalment() {
    var espera = Number(cfg.pausaDespresInteraccio) || 6000;
    pausaFins = Date.now() + espera;
  }

  function actualitzaBotoPlay() {
    if (!botoPlay) return;
    botoPlay.setAttribute("aria-pressed", autoActiu ? "true" : "false");
    botoPlay.setAttribute(
      "aria-label",
      autoActiu ? tr("pauseAutoAria") : tr("resumeAutoAria")
    );
    botoPlay.textContent = autoActiu ? "❚❚" : "▶";
  }

  function bucleAutoDesplacament() {
    var dialegObert = (dialegAny && dialegAny.open) ||
      (document.getElementById("galeria") && document.getElementById("galeria").open);

    if (
      autoActiu &&
      cronologiaEnPantalla &&
      !ratoliSobre &&
      !arrossegant &&
      !dialegObert &&
      Date.now() > pausaFins
    ) {
      var maxScroll = finestra.scrollWidth - finestra.clientWidth;
      if (maxScroll > 8) {
        acumuladorSubpixel += velocitat * direccioAuto;
        var pas = Math.trunc(acumuladorSubpixel);
        if (pas !== 0) {
          finestra.scrollLeft += pas;
          acumuladorSubpixel -= pas;
        }
        if (finestra.scrollLeft >= maxScroll - 2) direccioAuto = -1;
        else if (finestra.scrollLeft <= 2) direccioAuto = 1;
      }
    }
    window.requestAnimationFrame(bucleAutoDesplacament);
  }

  /* ----------------- Diàleg emergent d'un any ----------------- */
  function obreDialegAny(idx, direccioAnimacio, origenFocus) {
    if (!dialegAny || idx < 0 || idx >= dades.length) return;
    indexDialegActual = idx;
    if (origenFocus) origenFocusDialeg = origenFocus;

    var item = dades[idx];
    var imatges = utils.obteGaleriaAny(item, usarProvisionals);

    dialegAny.classList.remove("surt-esq", "surt-dre");
    void dialegAny.offsetWidth;
    if (direccioAnimacio === "esq") dialegAny.classList.add("surt-esq");
    if (direccioAnimacio === "dre") dialegAny.classList.add("surt-dre");

    var metaParts = [];
    if (item.data) metaParts.push("<span>📅 " + utils.escapa(item.data) + "</span>");
    if (item.edicio) metaParts.push("<span>" + utils.escapa(item.edicio + " " + tr("editionSuffix")) + "</span>");
    var etiquetes = etiquetesHtml(item);
    if (etiquetes) metaParts.push(etiquetes);

    var fitxaHtml = "";
    if (item.tipus !== "fundacio" && item.tipus !== "sense-rua") {
      fitxaHtml =
        '<div class="dialeg__fitxa">' +
          "<div>" +
            "<h4>👗 " + utils.escapa(tr("costumeLabel")) + "</h4>" +
            "<p>" + utils.escapa(item.disfressa || tr("pendingDoc")) + "</p>" +
          "</div>" +
          "<div>" +
            "<h4>🚛 " + utils.escapa(tr("floatLabel")) + "</h4>" +
            "<p>" + utils.escapa(item.carrossa || tr("pendingDoc")) + "</p>" +
          "</div>" +
        "</div>";
    }

    var galeriaHtml = "";
    if (imatges.length) {
      var miniaturaItems = imatges.map(function (imgObj, mIdx) {
        var altText = imgObj.alt || tr("imageN", { n: mIdx + 1 });
        return (
          '<button type="button" class="miniatura" data-galeria-idx="' + mIdx + '" ' +
          'aria-label="' + utils.escapa(tr("zoomImageAria", { alt: altText })) + '">' +
            '<img src="' + imgObj.src + '" alt="' + utils.escapa(imgObj.alt || "") + '">' +
          "</button>"
        );
      }).join("");

      var avisProvisional = imatges[0].provisional
        ? '<p class="avis" style="text-align:left;margin-top:.5rem">' + utils.escapa(tr("provisionalNotice")) + "</p>"
        : "";

      galeriaHtml =
        '<h4 class="dialeg__seccio-titol">' + utils.escapa(tr("screenGalleryTitle")) + "</h4>" +
        '<div class="dialeg__miniatures">' + miniaturaItems + "</div>" +
        avisProvisional +
        '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-top:1rem">' +
          '<button type="button" class="boto boto--contorn" data-obre-galeria>' + utils.escapa(tr("openFullscreenGallery", { n: imatges.length })) + "</button>" +
          (item.galeriaExterna
            ? '<a class="boto boto--vermell" href="' + utils.escapa(item.galeriaExterna) + '" target="_blank" rel="noopener noreferrer">' + utils.escapa(tr("externalPhotoReport")) + "</a>"
            : "") +
        "</div>";
    } else if (item.galeriaExterna) {
      galeriaHtml =
        '<p style="margin-top:1.25rem">' +
          '<a class="boto boto--vermell" href="' + utils.escapa(item.galeriaExterna) + '" target="_blank" rel="noopener noreferrer">' + utils.escapa(tr("viewExternalPhotoReport")) + "</a>" +
        "</p>";
    }

    var fontsHtml = "";
    if (mostrarFonts && Array.isArray(item.fonts) && item.fonts.length) {
      var llistaFonts = item.fonts.map(function (f) {
        return '<li><a href="' + utils.escapa(f.url) + '" target="_blank" rel="noopener noreferrer">' +
          utils.escapa(f.nom) + " ↗</a></li>";
      }).join("");
      fontsHtml =
        '<div class="dialeg__fonts">' +
          '<h4 class="dialeg__seccio-titol">' + utils.escapa(tr("sourcesTitle")) + "</h4>" +
          "<ul>" + llistaFonts + "</ul>" +
        "</div>";
    }

    dialegContingut.innerHTML =
      '<header class="dialeg__capcalera">' +
        '<div class="dialeg__any">' + utils.escapa(item.any) + "</div>" +
        '<h3 class="dialeg__titol" id="dialeg-titol">' + utils.escapa((item.icona ? item.icona + " " : "") + item.titol) + "</h3>" +
        (metaParts.length ? '<div class="dialeg__meta">' + metaParts.join(" ") + "</div>" : "") +
      "</header>" +
      '<div class="dialeg__cos">' +
        '<p class="dialeg__descripcio">' + utils.escapa(item.descripcio || item.resum || "") + "</p>" +
        fitxaHtml +
        galeriaHtml +
        fontsHtml +
      "</div>";

    dialegContingut.querySelectorAll("[data-galeria-idx]").forEach(function (botoMin) {
      botoMin.addEventListener("click", function () {
        var i = Number(botoMin.getAttribute("data-galeria-idx")) || 0;
        galeria.obre(imatges, i, botoMin);
      });
    });
    var botoObrirGaleria = dialegContingut.querySelector("[data-obre-galeria]");
    if (botoObrirGaleria) {
      botoObrirGaleria.addEventListener("click", function () {
        galeria.obre(imatges, 0, botoObrirGaleria);
      });
    }

    if (dialegAnt) {
      dialegAnt.disabled = idx <= 0;
      dialegAnt.textContent = idx > 0 ? ("‹ " + dades[idx - 1].any) : tr("prevYearBtn");
    }
    if (dialegSeg) {
      dialegSeg.disabled = idx >= dades.length - 1;
      dialegSeg.textContent = idx < dades.length - 1 ? (dades[idx + 1].any + " ›") : tr("nextYearBtn");
    }

    if (typeof dialegAny.showModal === "function") {
      if (!dialegAny.open) dialegAny.showModal();
    } else {
      dialegAny.setAttribute("open", "");
    }

    centraTargeta(idx, true);
  }

  function tancaDialegAny() {
    if (!dialegAny) return;
    if (typeof dialegAny.close === "function" && dialegAny.open) {
      dialegAny.close();
    } else {
      dialegAny.removeAttribute("open");
    }
    if (origenFocusDialeg && typeof origenFocusDialeg.focus === "function") {
      origenFocusDialeg.focus();
    }
  }

  /* ----------------- Esdeveniments d'interacció ----------------- */
  function configuraEsdeveniments() {
    finestra.addEventListener("scroll", actualitzaEstatScroll, { passive: true });

    var pasLateral = function () {
      return Math.max(300, Math.round(finestra.clientWidth * 0.72));
    };
    if (botoAnt) {
      botoAnt.addEventListener("click", function () {
        pausaTemporalment();
        finestra.scrollBy({ left: -pasLateral(), behavior: reduirMoviment ? "auto" : "smooth" });
      });
    }
    if (botoSeg) {
      botoSeg.addEventListener("click", function () {
        pausaTemporalment();
        finestra.scrollBy({ left: pasLateral(), behavior: reduirMoviment ? "auto" : "smooth" });
      });
    }
    if (botoPlay) {
      actualitzaBotoPlay();
      botoPlay.addEventListener("click", function () {
        autoActiu = !autoActiu;
        pausaFins = 0;
        actualitzaBotoPlay();
      });
    }

    finestra.addEventListener("mouseenter", function () { ratoliSobre = true; });
    finestra.addEventListener("mouseleave", function () { ratoliSobre = false; });

    finestra.addEventListener("mousedown", function (ev) {
      if (ev.button !== 0) return;
      arrossegant = true;
      haArrossegat = false;
      iniciDragX = ev.pageX;
      iniciScrollLeft = finestra.scrollLeft;
      finestra.classList.add("arrossegant");
      pausaTemporalment();
    });

    window.addEventListener("mousemove", function (ev) {
      if (!arrossegant) return;
      var dx = ev.pageX - iniciDragX;
      if (Math.abs(dx) > 6) haArrossegat = true;
      finestra.scrollLeft = iniciScrollLeft - dx;
    });

    window.addEventListener("mouseup", function () {
      if (!arrossegant) return;
      arrossegant = false;
      finestra.classList.remove("arrossegant");
      setTimeout(function () { haArrossegat = false; }, 40);
    });

    finestra.addEventListener("wheel", function (ev) {
      if (Math.abs(ev.deltaY) <= Math.abs(ev.deltaX)) {
        pausaTemporalment();
        return;
      }
      var maxScroll = finestra.scrollWidth - finestra.clientWidth;
      var capADreta = ev.deltaY > 0 && finestra.scrollLeft < maxScroll - 2;
      var capAEsquerra = ev.deltaY < 0 && finestra.scrollLeft > 2;
      if (capADreta || capAEsquerra) {
        ev.preventDefault();
        pausaTemporalment();
        finestra.scrollLeft += ev.deltaY;
      }
    }, { passive: false });

    finestra.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowRight") {
        ev.preventDefault();
        pausaTemporalment();
        finestra.scrollBy({ left: 320, behavior: reduirMoviment ? "auto" : "smooth" });
      } else if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        pausaTemporalment();
        finestra.scrollBy({ left: -320, behavior: reduirMoviment ? "auto" : "smooth" });
      }
    });

    if (dialegAny) {
      var botoTanca = dialegAny.querySelector("[data-tanca]");
      if (botoTanca) botoTanca.addEventListener("click", tancaDialegAny);

      dialegAny.addEventListener("click", function (ev) {
        if (ev.target === dialegAny) tancaDialegAny();
      });

      if (dialegAnt) {
        dialegAnt.addEventListener("click", function () {
          if (indexDialegActual > 0) obreDialegAny(indexDialegActual - 1, "esq");
        });
      }
      if (dialegSeg) {
        dialegSeg.addEventListener("click", function () {
          if (indexDialegActual < dades.length - 1) obreDialegAny(indexDialegActual + 1, "dre");
        });
      }

      dialegAny.addEventListener("keydown", function (ev) {
        var galDialeg = document.getElementById("galeria");
        if (galDialeg && galDialeg.open) return;
        if (ev.key === "ArrowLeft" && indexDialegActual > 0) {
          ev.preventDefault();
          obreDialegAny(indexDialegActual - 1, "esq");
        } else if (ev.key === "ArrowRight" && indexDialegActual < dades.length - 1) {
          ev.preventDefault();
          obreDialegAny(indexDialegActual + 1, "dre");
        }
      });
    }

    if ("IntersectionObserver" in window) {
      obsTargetes = new IntersectionObserver(function (entrades) {
        entrades.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("es-visible");
            obsTargetes.unobserve(e.target);
          }
        });
      }, { root: finestra, threshold: 0.12 });

      var obsSeccio = new IntersectionObserver(function (entrades) {
        entrades.forEach(function (e) {
          cronologiaEnPantalla = e.isIntersecting;
        });
      }, { threshold: 0.2 });
      obsSeccio.observe(finestra);
    } else {
      cronologiaEnPantalla = true;
    }
  }

  /* Inicialització */
  configuraEsdeveniments();
  actualitzaAriaControls();
  renderitzaCronologia(false);

  if (I18N) {
    I18N.enCanviar(function () {
      actualitzaAriaControls();
      renderitzaCronologia(true);
      if (dialegAny && dialegAny.open && indexDialegActual >= 0) {
        obreDialegAny(indexDialegActual, null);
      }
    });
  }

  window.addEventListener("load", function () {
    if (cfg.iniciarAlFinal) {
      finestra.scrollLeft = finestra.scrollWidth;
      direccioAuto = -1;
    }
    actualitzaEstatScroll();
  });

  window.requestAnimationFrame(bucleAutoDesplacament);

  window.PORRONET_CRONOLOGIA = {
    obreAny: function (anyNumeric) {
      var idx = dades.findIndex(function (d) { return Number(d.any) === Number(anyNumeric); });
      if (idx !== -1) obreDialegAny(idx, null, document.activeElement);
    }
  };
})();
