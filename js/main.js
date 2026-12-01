/* =========================================================================
   EL PORRONET · INICIALITZACIÓ PRINCIPAL DE LA PÀGINA
   -------------------------------------------------------------------------
   Llegeix window.PORRONET_CONFIG i omple totes les seccions: capçalera,
   portada amb confeti, carnaval en curs amb compte enrere, qui som,
   xarxes socials, contacte i peu de pàgina.
   ========================================================================= */

(function () {
  "use strict";

  var C = window.PORRONET_CONFIG || {};
  var U = window.PORRONET_UTILS;

  function posaText(id, valor) {
    var el = document.getElementById(id);
    if (el && valor !== undefined && valor !== null) {
      el.textContent = valor;
    }
  }

  /* 1. Camps automàtics [data-config="clau.subclau"] */
  document.querySelectorAll("[data-config]").forEach(function (el) {
    var ruta = el.getAttribute("data-config").split(".");
    var val = C;
    for (var i = 0; i < ruta.length && val; i++) val = val[ruta[i]];
    if (typeof val === "string" || typeof val === "number") {
      el.textContent = String(val);
    }
  });

  /* 1b. Logotip parametritzat des de config.entitat.logo */
  if (C.entitat && C.entitat.logo) {
    ["marca-logo", "peu-logo"].forEach(function (idLogo) {
      var imgLogo = document.getElementById(idLogo);
      if (imgLogo) imgLogo.src = C.entitat.logo;
    });
    var fav = document.getElementById("favicon");
    if (fav) fav.href = C.entitat.logo;
  }

  /* 2. Menú principal i menú mòbil */
  var menuLlista = document.getElementById("menu-llista");
  var menuNav = document.getElementById("menu-principal");
  var menuBoto = document.getElementById("menu-boto");

  if (menuLlista && Array.isArray(C.menu)) {
    menuLlista.innerHTML = C.menu.map(function (m) {
      return '<li><a class="menu__enllac" href="#' + U.escapa(m.id) + '">' + U.escapa(m.text) + "</a></li>";
    }).join("");
  }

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

  /* 3. Portada (hero) + confeti animat */
  if (C.hero) {
    posaText("hero-subtitol", C.hero.subtitol);
    posaText("hero-titol", C.hero.titol);
    posaText("hero-text", C.hero.text);

    var heroFons = document.getElementById("hero-fons");
    var heroVideo = document.getElementById("hero-video");
    var reduir = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var vf = C.hero.videoFons;
    var teVideo = Boolean(vf && (vf.webm || vf.mp4));

    if (heroVideo && teVideo) {
      var srcWebm = document.getElementById("hero-video-webm");
      var srcMp4 = document.getElementById("hero-video-mp4");
      if (vf.poster) heroVideo.poster = vf.poster;
      if (srcWebm && vf.webm && srcWebm.getAttribute("src") !== vf.webm) {
        srcWebm.src = vf.webm;
        heroVideo.load();
      }
      if (srcMp4 && vf.mp4 && srcMp4.getAttribute("src") !== vf.mp4) {
        srcMp4.src = vf.mp4;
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

    /* Confeti amb els colors corporatius */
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

  /* 4. Carnaval en curs i compte enrere */
  if (C.carnavalActual) {
    var ca = C.carnavalActual;
    posaText("carnaval-titol", ca.titolSeccio);
    posaText("carnaval-subtitol", ca.subtitol);
    posaText("proposta-any", ca.any);

    var caixaProposta = document.getElementById("proposta");
    if (caixaProposta && ca.estatProposta === "revelada") {
      caixaProposta.classList.add("es-revelada");
    }
    if (ca.proposta) {
      posaText("proposta-titol", ca.proposta.titol);
      posaText("proposta-text", ca.proposta.descripcio);
    }

    /* Compte enrere fins a la rua */
    var compteCont = document.getElementById("compte-enrere");
    var compteData = document.getElementById("compte-data");
    var dataObjectiu = ca.dataRua ? new Date(ca.dataRua) : null;

    if (compteData && dataObjectiu && !isNaN(dataObjectiu.getTime())) {
      try {
        compteData.textContent = dataObjectiu.toLocaleDateString("ca-ES", {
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

    function actualitzaCompte() {
      if (!compteCont || !dataObjectiu || isNaN(dataObjectiu.getTime())) return;
      var diff = dataObjectiu.getTime() - Date.now();
      if (diff <= 0) {
        compteCont.innerHTML = '<p class="compte__missatge">🎉 Ja som en ple Carnestoltes! Ens veiem a la rua!</p>';
        return;
      }
      var segonsTotals = Math.floor(diff / 1000);
      var dies = Math.floor(segonsTotals / 86400);
      var hores = Math.floor((segonsTotals % 86400) / 3600);
      var minuts = Math.floor((segonsTotals % 3600) / 60);
      var segons = segonsTotals % 60;

      var unitats = [
        { val: dies, txt: dies === 1 ? "dia" : "dies" },
        { val: String(hores).padStart(2, "0"), txt: "hores" },
        { val: String(minuts).padStart(2, "0"), txt: "minuts" },
        { val: String(segons).padStart(2, "0"), txt: "segons" }
      ];
      compteCont.innerHTML = unitats.map(function (u) {
        return (
          '<div class="compte__unitat">' +
            '<span class="compte__valor">' + u.val + "</span>" +
            '<span class="compte__text">' + u.txt + "</span>" +
          "</div>"
        );
      }).join("");
    }
    actualitzaCompte();
    setInterval(actualitzaCompte, 1000);

    /* Destacats */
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
    }

    /* Agenda */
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
    }
    posaText("carnaval-avis", ca.avisAgenda || "");
  }

  /* 5. Qui som (origen i formació) */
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
      qsImg.innerHTML = '<img src="' + U.escapa(fontImg) + '" alt="Preparatius de disfresses i carrossa al local d\'El Porronet" loading="lazy">';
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
    }

    var qsFites = document.getElementById("qui-som-fites");
    if (qsFites && Array.isArray(qs.fites)) {
      qsFites.innerHTML = qs.fites.map(function (f) {
        return (
          '<li class="fita apareix">' +
            '<button type="button" class="fita__any" data-salta-any="' + U.escapa(f.any) + '" title="Obre l\'any ' + U.escapa(f.any) + ' a la cronologia">' +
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
    }
  }

  /* 6. Capçalera de la secció d'història */
  if (C.historia) {
    posaText("historia-titol", C.historia.titol);
    posaText("historia-intro", C.historia.intro);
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
          (!activa ? '<span class="xarxa__estat">Properament</span>' : "");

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
            "<h3>Correu electrònic</h3>" +
            "<p>" + U.escapa(ct.correu) + "</p>" +
            '<a class="boto" href="mailto:' + U.escapa(ct.correu) + "?subject=" + assumpte + '">Envia\'ns un correu</a>' +
          "</article>"
        );
      }

      if (ct.adreca) {
        var adrecaCompleta = [ct.adreca, [ct.codiPostal, ct.poblacio].filter(Boolean).join(" ")].filter(Boolean).join(" · ");
        blocs.push(
          '<article class="targeta contacte__bloc apareix">' +
            '<div class="destacat__icona" aria-hidden="true">📍</div>' +
            "<h3>El nostre local</h3>" +
            "<p>" + U.escapa(adrecaCompleta) + "</p>" +
            (ct.mapaEnllac
              ? '<a class="boto boto--secundari" href="' + U.escapa(ct.mapaEnllac) + '" target="_blank" rel="noopener noreferrer">Mostra al mapa ↗</a>'
              : "") +
          "</article>"
        );
      }

      if (ct.telefon) {
        blocs.push(
          '<article class="targeta contacte__bloc apareix">' +
            '<div class="destacat__icona" aria-hidden="true">📞</div>' +
            "<h3>Telèfon</h3>" +
            "<p>" + U.escapa(ct.telefon) + "</p>" +
            '<a class="boto boto--secundari" href="tel:' + U.escapa(ct.telefon.replace(/\s+/g, "")) + '">Truca\'ns</a>' +
          "</article>"
        );
      }

      blocs.push(
        '<article class="targeta contacte__bloc apareix">' +
          '<div class="destacat__icona" aria-hidden="true">🏛️</div>' +
          "<h3>Registre municipal</h3>" +
          "<p>Inscrita al directori d'entitats culturals de l'Ajuntament de Terrassa com a entitat sense ànim de lucre.</p>" +
          '<a class="boto boto--contorn" href="https://espaientitats.terrassa.cat/entitats/ent-cultural-el-porronet-de-terrassa/" target="_blank" rel="noopener noreferrer">Fitxa a Espai Entitats ↗</a>' +
        "</article>"
      );

      contacteDades.innerHTML = blocs.join("");
    }
  }

  /* 9. Peu de pàgina */
  if (C.peu) {
    posaText("peu-text", C.peu.text);
    posaText("peu-avis", C.peu.avisImatges);
  }
  posaText("peu-any", new Date().getFullYear());

  /* 10. Animacions d'aparició i ressaltat de secció activa al menú */
  if ("IntersectionObserver" in window) {
    var obsApareix = new IntersectionObserver(function (entrades) {
      entrades.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("es-visible");
          obsApareix.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(".apareix").forEach(function (el) {
      obsApareix.observe(el);
    });

    var enllacosMenu = document.querySelectorAll(".menu__enllac");
    var obsMenu = new IntersectionObserver(function (entrades) {
      entrades.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id;
        enllacosMenu.forEach(function (a) {
          a.classList.toggle("es-actiu", a.getAttribute("href") === "#" + id);
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });

    document.querySelectorAll("main section[id]").forEach(function (sec) {
      obsMenu.observe(sec);
    });
  } else {
    document.querySelectorAll(".apareix").forEach(function (el) {
      el.classList.add("es-visible");
    });
  }
})();
