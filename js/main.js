/* =========================================================================
   EL PORRONET · INICIALITZACIÓ PRINCIPAL DE LA PÀGINA I SELECTOR D'IDIOMA
   -------------------------------------------------------------------------
   Carrega per defecte en Català (CAT) i permet commutar en viu entre
   CAT (Català), ESP (Español) i ENG (English) sense recarregar la pàgina.
   ========================================================================= */

(function () {
  "use strict";

  var I18N = window.PORRONET_I18N;
  var U = window.PORRONET_UTILS;

  function tr(clau, vars) {
    return I18N ? I18N.t(clau, vars) : "";
  }

  function posaText(id, valor) {
    var el = document.getElementById(id);
    if (el && valor !== undefined && valor !== null) {
      el.textContent = valor;
    }
  }

  var obsApareix = null;
  var seccioActivaMenu = "";
  var dataObjectiuRua = null;
  var inicialitzat = false;

  /* ---------------- Selector d'idioma a la capçalera ---------------- */
  var contIdioma = document.getElementById("selector-idioma");
  var botoIdioma = document.getElementById("idioma-boto");
  var actualIdioma = document.getElementById("idioma-actual");
  var llistaIdioma = document.getElementById("idioma-llista");

  function tancaMenuIdioma() {
    if (!botoIdioma || !llistaIdioma) return;
    botoIdioma.setAttribute("aria-expanded", "false");
    llistaIdioma.hidden = true;
  }

  function actualitzaSelectorIdioma() {
    if (!I18N || !botoIdioma || !actualIdioma || !llistaIdioma) return;
    var actiu = I18N.obteMetaIdioma();

    botoIdioma.setAttribute("aria-label", tr("langSelectorAria") + ": " + actiu.nom);
    actualIdioma.innerHTML = I18N.banderaSvg(actiu.codi) + "<span>" + U.escapa(actiu.etiqueta) + "</span>";

    llistaIdioma.innerHTML = I18N.idiomes.map(function (item) {
      var seleccionat = item.codi === actiu.codi;
      return (
        '<li role="option" aria-selected="' + (seleccionat ? "true" : "false") + '">' +
          '<button type="button" class="idioma__opcio" data-lang="' + U.escapa(item.codi) + '" aria-selected="' + (seleccionat ? "true" : "false") + '">' +
            I18N.banderaSvg(item.codi) +
            '<span class="idioma__codi">' + U.escapa(item.etiqueta) + "</span>" +
            '<span class="idioma__nom">' + U.escapa(item.nom) + "</span>" +
          "</button>" +
        "</li>"
      );
    }).join("");

    llistaIdioma.querySelectorAll("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () {
        var nou = b.getAttribute("data-lang");
        tancaMenuIdioma();
        I18N.canviaIdioma(nou);
        botoIdioma.focus();
      });
    });
  }

  if (botoIdioma && llistaIdioma) {
    botoIdioma.addEventListener("click", function (ev) {
      ev.stopPropagation();
      var obert = botoIdioma.getAttribute("aria-expanded") === "true";
      botoIdioma.setAttribute("aria-expanded", obert ? "false" : "true");
      llistaIdioma.hidden = obert;
    });

    document.addEventListener("click", function (ev) {
      if (contIdioma && !contIdioma.contains(ev.target)) {
        tancaMenuIdioma();
      }
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && botoIdioma.getAttribute("aria-expanded") === "true") {
        tancaMenuIdioma();
        botoIdioma.focus();
      }
    });
  }

  /* ---------------- Menú mòbil ---------------- */
  var menuLlista = document.getElementById("menu-llista");
  var menuNav = document.getElementById("menu-principal");
  var menuBoto = document.getElementById("menu-boto");

  if (menuBoto && menuNav) {
    menuBoto.addEventListener("click", function () {
      var obert = menuBoto.getAttribute("aria-expanded") === "true";
      menuBoto.setAttribute("aria-expanded", obert ? "false" : "true");
      menuNav.classList.toggle("es-obert", !obert);
    });
    menuNav.addEventListener("click", function (ev) {
      if (ev.target.closest("a")) {
        menuBoto.setAttribute("aria-expanded", "false");
        menuNav.classList.remove("es-obert");
      }
    });
  }

  /* ---------------- Vídeo i confeti de la portada (una sola vegada) ---------------- */
  function inicialitzaMediaPortada(C) {
    if (!C.hero) return;
    var heroFons = document.getElementById("hero-fons");
    var heroVideo = document.getElementById("hero-video");
    var reduir = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var vf = C.hero.videoFons;
    var teVideo = Boolean(vf && (vf.webm || vf.mp4));

    if (heroVideo && teVideo) {
      var srcWebm = document.getElementById("hero-video-webm");
      var srcMp4 = document.getElementById("hero-video-mp4");
      if (vf.poster) heroVideo.poster = vf.poster;
      if (srcMp4 && vf.mp4 && srcMp4.getAttribute("src") !== vf.mp4) {
        srcMp4.src = vf.mp4;
        heroVideo.load();
      }
      if (srcWebm && vf.webm && srcWebm.getAttribute("src") !== vf.webm) {
        srcWebm.src = vf.webm;
        heroVideo.load();
      }
      if (reduir) {
        heroVideo.removeAttribute("autoplay");
        heroVideo.pause();
      } else {
        var intentPlay = heroVideo.play();
        if (intentPlay && typeof intentPlay.catch === "function") {
          intentPlay.catch(function () {});
        }
      }
    } else if (heroFons) {
      if (heroVideo) heroVideo.hidden = true;
      heroFons.classList.add("hero__fons--estatic");
      var urlFons = C.hero.imatgeFons || "assets/img/hero-poster.png";
      heroFons.style.backgroundImage = 'url("' + urlFons + '")';
    }

    var confetiContenidor = document.getElementById("hero-confeti");
    if (confetiContenidor && !reduir) {
      var colorsConfeti = [
        "var(--color-groc)",
        "var(--color-taronja)",
        "var(--color-vermell)",
        "var(--color-blanc)"
      ];
      for (var i = 0; i < 22; i++) {
        var peca = document.createElement("span");
        peca.className = "confeti";
        peca.style.left = ((i * 4.5 + (i % 3) * 1.7) % 100).toFixed(1) + "%";
        peca.style.background = colorsConfeti[i % colorsConfeti.length];
        peca.style.animationDuration = (7 + (i % 6) * 1.4).toFixed(1) + "s";
        peca.style.animationDelay = (-1 * (i * 0.8)).toFixed(1) + "s";
        confetiContenidor.appendChild(peca);
      }
    }
  }

  /* ---------------- Compte enrere fins a la rua ---------------- */
  function actualitzaCompte() {
    var compteCont = document.getElementById("compte-enrere");
    if (!compteCont || !dataObjectiuRua || isNaN(dataObjectiuRua.getTime())) return;
    var diff = dataObjectiuRua.getTime() - Date.now();
    if (diff <= 0) {
      compteCont.innerHTML = '<p class="compte__missatge">' + U.escapa(tr("countdownLive")) + "</p>";
      return;
    }
    var segonsTotals = Math.floor(diff / 1000);
    var dies = Math.floor(segonsTotals / 86400);
    var hores = Math.floor((segonsTotals % 86400) / 3600);
    var minuts = Math.floor((segonsTotals % 3600) / 60);
    var segons = segonsTotals % 60;

    var unitats = [
      { val: dies, txt: dies === 1 ? tr("unitDay") : tr("unitDays") },
      { val: String(hores).padStart(2, "0"), txt: tr("unitHours") },
      { val: String(minuts).padStart(2, "0"), txt: tr("unitMinutes") },
      { val: String(segons).padStart(2, "0"), txt: tr("unitSeconds") }
    ];
    compteCont.innerHTML = unitats.map(function (u) {
      return (
        '<div class="compte__unitat">' +
          '<span class="compte__valor">' + u.val + "</span>" +
          '<span class="compte__text">' + U.escapa(u.txt) + "</span>" +
        "</div>"
      );
    }).join("");
  }

  function registraApareix(contenidor, visibleDirecte) {
    if (!contenidor) return;
    contenidor.querySelectorAll(".apareix").forEach(function (el) {
      if (visibleDirecte || !obsApareix) {
        el.classList.add("es-visible");
      } else {
        obsApareix.observe(el);
      }
    });
  }

  /* ---------------- Renderització completa per idioma ---------------- */
  function renderitzaPagina(esCanviIdioma) {
    var C = I18N ? I18N.obteConfig() : (window.PORRONET_CONFIG || {});
    var metaIdioma = I18N ? I18N.obteMetaIdioma() : { htmlLang: "ca", locale: "ca-ES" };

    /* 0. Metadades del document i etiquetes estàtiques [data-i18n] */
    document.documentElement.lang = metaIdioma.htmlLang;
    document.title = tr("pageTitle") || document.title;
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && tr("metaDescription")) {
      metaDesc.setAttribute("content", tr("metaDescription"));
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var clau = el.getAttribute("data-i18n");
      var val = tr(clau);
      if (val) el.textContent = val;
    });

    var marcaEnllac = document.getElementById("marca-enllac");
    if (marcaEnllac) marcaEnllac.setAttribute("aria-label", tr("brandHomeAria"));
    if (menuNav) menuNav.setAttribute("aria-label", tr("mainMenuAria"));
    posaText("menu-boto-text", tr("openMenuAria"));

    actualitzaSelectorIdioma();

    /* 1. Camps automàtics [data-config="clau.subclau"] i logotip */
    document.querySelectorAll("[data-config]").forEach(function (el) {
      var ruta = el.getAttribute("data-config").split(".");
      var val = C;
      for (var i = 0; i < ruta.length && val; i++) val = val[ruta[i]];
      if (typeof val === "string" || typeof val === "number") {
        el.textContent = String(val);
      }
    });

    if (C.entitat && C.entitat.logo && !inicialitzat) {
      ["marca-logo", "peu-logo"].forEach(function (idLogo) {
        var imgLogo = document.getElementById(idLogo);
        if (imgLogo) imgLogo.src = C.entitat.logo;
      });
      var fav = document.getElementById("favicon");
      if (fav) fav.href = C.entitat.logo;
    }

    /* 2. Menú de navegació */
    if (menuLlista && Array.isArray(C.menu)) {
      menuLlista.innerHTML = C.menu.map(function (m) {
        var actiu = seccioActivaMenu === m.id ? " es-actiu" : "";
        return '<li><a class="menu__enllac' + actiu + '" href="#' + U.escapa(m.id) + '">' + U.escapa(m.text) + "</a></li>";
      }).join("");
    }

    /* 3. Portada (textos i botons) */
    if (C.hero) {
      posaText("hero-subtitol", C.hero.subtitol);
      posaText("hero-titol", C.hero.titol);
      posaText("hero-text", C.hero.text);

      var heroBotons = document.getElementById("hero-botons");
      if (heroBotons) {
        var bHtml = [];
        if (C.hero.botoPrincipal && C.hero.botoPrincipal.text) {
          bHtml.push(
            '<a class="boto" href="' + U.escapa(C.hero.botoPrincipal.enllac || "#carnaval") + '">' +
            U.escapa(C.hero.botoPrincipal.text) + "</a>"
          );
        }
        if (C.hero.botoSecundari && C.hero.botoSecundari.text) {
          bHtml.push(
            '<a class="boto boto--secundari" href="' + U.escapa(C.hero.botoSecundari.enllac || "#historia") + '">' +
            U.escapa(C.hero.botoSecundari.text) + "</a>"
          );
        }
        heroBotons.innerHTML = bHtml.join("");
      }
    }

    /* 4. Carnaval en curs */
    if (C.carnavalActual) {
      var ca = C.carnavalActual;
      posaText("carnaval-titol", ca.titolSeccio);
      posaText("carnaval-subtitol", ca.subtitol);
      posaText("proposta-any", ca.any);

      var caixaProposta = document.getElementById("proposta");
      if (caixaProposta) {
        caixaProposta.classList.toggle("es-revelada", ca.estatProposta === "revelada");
      }
      if (ca.proposta) {
        posaText("proposta-titol", ca.proposta.titol);
        posaText("proposta-text", ca.proposta.descripcio);
      }

      dataObjectiuRua = ca.dataRua ? new Date(ca.dataRua) : null;
      var compteData = document.getElementById("compte-data");
      if (compteData && dataObjectiuRua && !isNaN(dataObjectiuRua.getTime())) {
        try {
          compteData.textContent = dataObjectiuRua.toLocaleDateString(metaIdioma.locale, {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
          });
        } catch (_e) {
          compteData.textContent = ca.dataRua;
        }
      }
      actualitzaCompte();

      var destacatsCont = document.getElementById("carnaval-destacats");
      if (destacatsCont && Array.isArray(ca.destacats)) {
        destacatsCont.innerHTML = ca.destacats.map(function (d) {
          return (
            '<article class="destacat apareix">' +
              '<div class="destacat__icona" aria-hidden="true">' + U.escapa(d.icona || "🎭") + "</div>" +
              "<h3>" + U.escapa(d.titol) + "</h3>" +
              "<p>" + U.escapa(d.text) + "</p>" +
            "</article>"
          );
        }).join("");
        registraApareix(destacatsCont, esCanviIdioma);
      }

      var agendaCont = document.getElementById("carnaval-agenda");
      if (agendaCont && Array.isArray(ca.agenda)) {
        agendaCont.innerHTML = ca.agenda.map(function (a) {
          return (
            '<li class="agenda__element apareix">' +
              '<span class="agenda__data">' + U.escapa(a.data) + "</span>" +
              "<div>" +
                "<h4>" + U.escapa(a.titol) + "</h4>" +
                "<p>" + U.escapa(a.text) + "</p>" +
              "</div>" +
            "</li>"
          );
        }).join("");
        registraApareix(agendaCont, esCanviIdioma);
      }
      posaText("carnaval-avis", ca.avisAgenda || "");
    }

    /* 5. Qui som */
    if (C.quiSom) {
      var qs = C.quiSom;
      posaText("qui-som-titol", qs.titol);

      var qsText = document.getElementById("qui-som-text");
      if (qsText && Array.isArray(qs.paragrafs)) {
        qsText.innerHTML = qs.paragrafs.map(function (p) {
          return "<p>" + U.escapa(p) + "</p>";
        }).join("");
      }

      var qsImg = document.getElementById("qui-som-imatge");
      if (qsImg) {
        var fontImg = qs.imatge || "assets/img/qui-som.svg";
        qsImg.innerHTML = '<img src="' + U.escapa(fontImg) + '" alt="' + U.escapa(tr("aboutImgAlt")) + '" loading="lazy">';
      }

      var qsXifres = document.getElementById("qui-som-xifres");
      if (qsXifres && Array.isArray(qs.xifres)) {
        qsXifres.innerHTML = qs.xifres.map(function (x) {
          return (
            '<li class="xifra apareix">' +
              '<span class="xifra__valor">' + U.escapa(x.valor) + "</span>" +
              '<span class="xifra__text">' + U.escapa(x.text) + "</span>" +
            "</li>"
          );
        }).join("");
        registraApareix(qsXifres, esCanviIdioma);
      }

      var qsFites = document.getElementById("qui-som-fites");
      if (qsFites && Array.isArray(qs.fites)) {
        qsFites.innerHTML = qs.fites.map(function (f) {
          return (
            '<li class="fita apareix">' +
              '<button type="button" class="fita__any" data-salta-any="' + U.escapa(f.any) + '" title="' + U.escapa(tr("milestoneJumpTitle", { any: f.any })) + '">' +
                U.escapa(f.any) +
              "</button>" +
              '<p class="fita__text">' + U.escapa(f.text) + "</p>" +
            "</li>"
          );
        }).join("");

        qsFites.querySelectorAll("[data-salta-any]").forEach(function (botoAny) {
          botoAny.addEventListener("click", function () {
            var any = botoAny.getAttribute("data-salta-any");
            var seccioHist = document.getElementById("historia");
            if (seccioHist) seccioHist.scrollIntoView({ behavior: "smooth" });
            if (window.PORRONET_CRONOLOGIA) {
              window.PORRONET_CRONOLOGIA.obreAny(any);
            }
          });
        });
        registraApareix(qsFites, esCanviIdioma);
      }
    }

    /* 6. Capçalera de la secció d'història */
    if (C.historia) {
      posaText("historia-titol", C.historia.titol);
      posaText("historia-intro", C.historia.intro);
    }

    /* 6b. Capçalera de la secció del Trivial */
    if (C.trivia) {
      posaText("trivia-titol", C.trivia.titol);
      posaText("trivia-intro", C.trivia.intro);
    }

    /* 7. Xarxes socials i enllaços d'interès */
    if (C.xarxes) {
      posaText("xarxes-titol", C.xarxes.titol);
      posaText("xarxes-intro", C.xarxes.intro);

      var xarxesLlista = document.getElementById("xarxes-llista");
      if (xarxesLlista && Array.isArray(C.xarxes.llista)) {
        xarxesLlista.innerHTML = C.xarxes.llista.map(function (x) {
          var activa = Boolean(x.url && x.url.trim());
          var contingut =
            '<span class="xarxa__icona">' + U.iconaXarxa(x.icona || x.nom) + "</span>" +
            '<span class="xarxa__nom">' + U.escapa(x.nom) + "</span>" +
            (x.usuari ? '<span class="xarxa__usuari">' + U.escapa(x.usuari) + "</span>" : "") +
            (!activa ? '<span class="xarxa__estat">' + U.escapa(tr("comingSoon")) + "</span>" : "");

          if (activa) {
            return (
              '<li class="apareix">' +
                '<a class="xarxa" href="' + U.escapa(x.url) + '" target="_blank" rel="noopener noreferrer">' +
                  contingut +
                "</a>" +
              "</li>"
            );
          }
          return '<li class="apareix"><div class="xarxa xarxa--properament">' + contingut + "</div></li>";
        }).join("");
        registraApareix(xarxesLlista, esCanviIdioma);
      }

      var xarxesEnllacos = document.getElementById("xarxes-enllacos");
      if (xarxesEnllacos && Array.isArray(C.xarxes.enllacosInteres)) {
        xarxesEnllacos.innerHTML = C.xarxes.enllacosInteres.map(function (e) {
          return (
            '<li class="apareix">' +
              '<a href="' + U.escapa(e.url) + '" target="_blank" rel="noopener noreferrer">' +
                "<span>" + U.escapa(e.nom) + "</span>" +
                '<span aria-hidden="true">↗</span>' +
              "</a>" +
            "</li>"
          );
        }).join("");
        registraApareix(xarxesEnllacos, esCanviIdioma);
      }
    }

    /* 8. Contacte */
    if (C.contacte) {
      var ct = C.contacte;
      posaText("contacte-titol", ct.titol);
      posaText("contacte-intro", ct.intro);

      var contacteDades = document.getElementById("contacte-dades");
      if (contacteDades) {
        var blocs = [];

        if (ct.correu) {
          var assumpte = encodeURIComponent(ct.assumpteCorreu || "Contacte des de la web");
          blocs.push(
            '<article class="targeta contacte__bloc apareix">' +
              '<div class="destacat__icona" aria-hidden="true">✉️</div>' +
              "<h3>" + U.escapa(tr("emailTitle")) + "</h3>" +
              "<p>" + U.escapa(ct.correu) + "</p>" +
              '<a class="boto" href="mailto:' + U.escapa(ct.correu) + "?subject=" + assumpte + '">' + U.escapa(tr("sendEmailBtn")) + "</a>" +
            "</article>"
          );
        }

        if (ct.adreca) {
          var adrecaCompleta = [ct.adreca, [ct.codiPostal, ct.poblacio].filter(Boolean).join(" ")].filter(Boolean).join(" · ");
          blocs.push(
            '<article class="targeta contacte__bloc apareix">' +
              '<div class="destacat__icona" aria-hidden="true">📍</div>' +
              "<h3>" + U.escapa(tr("venueTitle")) + "</h3>" +
              "<p>" + U.escapa(adrecaCompleta) + "</p>" +
              (ct.mapaEnllac
                ? '<a class="boto boto--secundari" href="' + U.escapa(ct.mapaEnllac) + '" target="_blank" rel="noopener noreferrer">' + U.escapa(tr("showMapBtn")) + "</a>"
                : "") +
            "</article>"
          );
        }

        if (ct.telefon) {
          blocs.push(
            '<article class="targeta contacte__bloc apareix">' +
              '<div class="destacat__icona" aria-hidden="true">📞</div>' +
              "<h3>" + U.escapa(tr("phoneTitle")) + "</h3>" +
              "<p>" + U.escapa(ct.telefon) + "</p>" +
              '<a class="boto boto--secundari" href="tel:' + U.escapa(ct.telefon.replace(/\s+/g, "")) + '">' + U.escapa(tr("callUsBtn")) + "</a>" +
            "</article>"
          );
        }

        blocs.push(
          '<article class="targeta contacte__bloc apareix">' +
            '<div class="destacat__icona" aria-hidden="true">🏛️</div>' +
            "<h3>" + U.escapa(tr("municipalRegTitle")) + "</h3>" +
            "<p>" + U.escapa(tr("municipalRegText")) + "</p>" +
            '<a class="boto boto--contorn" href="https://espaientitats.terrassa.cat/entitats/ent-cultural-el-porronet-de-terrassa/" target="_blank" rel="noopener noreferrer">' + U.escapa(tr("municipalRegBtn")) + "</a>" +
          "</article>"
        );

        contacteDades.innerHTML = blocs.join("");
        registraApareix(contacteDades, esCanviIdioma);
      }
    }

    /* 9. Peu de pàgina */
    if (C.peu) {
      posaText("peu-text", C.peu.text);
      posaText("peu-avis", C.peu.avisImatges);
    }
    posaText("peu-any", new Date().getFullYear());
  }

  /* ---------------- Observadors d'scroll i arrencada ---------------- */
  if ("IntersectionObserver" in window) {
    obsApareix = new IntersectionObserver(function (entrades) {
      entrades.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("es-visible");
          obsApareix.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });

    var obsMenu = new IntersectionObserver(function (entrades) {
      entrades.forEach(function (e) {
        if (!e.isIntersecting) return;
        seccioActivaMenu = e.target.id;
        document.querySelectorAll(".menu__enllac").forEach(function (a) {
          a.classList.toggle("es-actiu", a.getAttribute("href") === "#" + seccioActivaMenu);
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });

    document.querySelectorAll("main section[id]").forEach(function (sec) {
      obsMenu.observe(sec);
    });
  }

  var configInicial = I18N ? I18N.obteConfig() : (window.PORRONET_CONFIG || {});
  inicialitzaMediaPortada(configInicial);
  renderitzaPagina(false);
  inicialitzat = true;

  setInterval(actualitzaCompte, 1000);

  if (I18N) {
    I18N.enCanviar(function () {
      renderitzaPagina(true);
    });
  }
})();
