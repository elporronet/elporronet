/* =========================================================================
   EL PORRONET · GALERIA D'IMATGES A PANTALLA COMPLETA
   -------------------------------------------------------------------------
   Controla el diàleg <dialog id="galeria"> amb navegació lateral animada,
   miniatures, teclat (fletxes i Esc) i gest de lliscament tàctil.
   ========================================================================= */

(function () {
  "use strict";

  var dialeg = document.getElementById("galeria");
  var img = document.getElementById("galeria-imatge");
  var peu = document.getElementById("galeria-peu");
  var comptador = document.getElementById("galeria-comptador");
  var miniatures = document.getElementById("galeria-miniatures");
  var botoAnt = document.getElementById("galeria-anterior");
  var botoSeg = document.getElementById("galeria-seguent");

  var llistaActual = [];
  var indexActual = 0;
  var elementRetorn = null;
  var iniciTouchX = null;

  function renderitzaMiniatures() {
    miniatures.innerHTML = "";
    if (llistaActual.length <= 1) {
      miniatures.hidden = true;
      botoAnt.hidden = true;
      botoSeg.hidden = true;
      return;
    }
    miniatures.hidden = false;
    botoAnt.hidden = false;
    botoSeg.hidden = false;

    llistaActual.forEach(function (item, idx) {
      var boto = document.createElement("button");
      boto.type = "button";
      boto.setAttribute("aria-label", "Mostra la imatge " + (idx + 1));
      boto.setAttribute("aria-current", idx === indexActual ? "true" : "false");
      var mImg = document.createElement("img");
      mImg.src = item.src;
      mImg.alt = "";
      mImg.loading = "lazy";
      boto.appendChild(mImg);
      boto.addEventListener("click", function () {
        mostraImatge(idx, idx > indexActual ? "dre" : "esq");
      });
      miniatures.appendChild(boto);
    });
  }

  function mostraImatge(nouIndex, direccio) {
    if (!llistaActual.length) return;
    indexActual = (nouIndex + llistaActual.length) % llistaActual.length;
    var item = llistaActual[indexActual];

    img.classList.remove("entra-esq", "entra-dre");
    void img.offsetWidth; // reinicia l'animació CSS
    if (direccio === "esq") img.classList.add("entra-esq");
    if (direccio === "dre") img.classList.add("entra-dre");

    img.src = item.src;
    img.alt = item.alt || "";

    var textosPeu = [];
    if (item.alt) textosPeu.push(item.alt);
    if (item.credit) textosPeu.push(item.credit);
    peu.textContent = textosPeu.join(" · ");

    comptador.textContent = (indexActual + 1) + " / " + llistaActual.length;

    var botons = miniatures.querySelectorAll("button");
    botons.forEach(function (b, idx) {
      b.setAttribute("aria-current", idx === indexActual ? "true" : "false");
      if (idx === indexActual && b.scrollIntoView) {
        b.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    });
  }

  function obreGaleria(imatges, indexInicial, origenFocus) {
    if (!Array.isArray(imatges) || !imatges.length || !dialeg) return;
    llistaActual = imatges;
    indexActual = Math.max(0, Math.min(indexInicial || 0, imatges.length - 1));
    elementRetorn = origenFocus || document.activeElement;

    renderitzaMiniatures();
    mostraImatge(indexActual, null);

    if (typeof dialeg.showModal === "function") {
      if (!dialeg.open) dialeg.showModal();
    } else {
      dialeg.setAttribute("open", "");
    }
  }

  function tancaGaleria() {
    if (!dialeg) return;
    if (typeof dialeg.close === "function" && dialeg.open) {
      dialeg.close();
    } else {
      dialeg.removeAttribute("open");
    }
    if (elementRetorn && typeof elementRetorn.focus === "function") {
      elementRetorn.focus();
    }
  }

  if (dialeg) {
    var botoTanca = dialeg.querySelector("[data-tanca]");
    if (botoTanca) botoTanca.addEventListener("click", tancaGaleria);

    botoAnt.addEventListener("click", function () {
      mostraImatge(indexActual - 1, "esq");
    });
    botoSeg.addEventListener("click", function () {
      mostraImatge(indexActual + 1, "dre");
    });

    dialeg.addEventListener("click", function (ev) {
      if (ev.target === dialeg || ev.target.classList.contains("galeria__figura")) {
        tancaGaleria();
      }
    });

    dialeg.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        mostraImatge(indexActual - 1, "esq");
      } else if (ev.key === "ArrowRight") {
        ev.preventDefault();
        mostraImatge(indexActual + 1, "dre");
      }
    });

    /* Lliscament tàctil lateral */
    dialeg.addEventListener("touchstart", function (ev) {
      if (ev.touches && ev.touches.length === 1) {
        iniciTouchX = ev.touches[0].clientX;
      }
    }, { passive: true });

    dialeg.addEventListener("touchend", function (ev) {
      if (iniciTouchX === null || !ev.changedTouches || !ev.changedTouches.length) return;
      var dx = ev.changedTouches[0].clientX - iniciTouchX;
      iniciTouchX = null;
      if (Math.abs(dx) > 45 && llistaActual.length > 1) {
        if (dx > 0) mostraImatge(indexActual - 1, "esq");
        else mostraImatge(indexActual + 1, "dre");
      }
    }, { passive: true });
  }

  window.PORRONET_GALERIA = {
    obre: obreGaleria,
    tanca: tancaGaleria
  };
})();
