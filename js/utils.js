/* =========================================================================
   EL PORRONET · UTILITATS COMUNES
   Funcions d'ajuda per al DOM, icones de xarxes socials i generador
   d'il·lustracions SVG provisionals amb la paleta corporativa i suport i18n.
   ========================================================================= */

(function () {
  "use strict";

  function tr(clau, vars, defecte) {
    if (window.PORRONET_I18N && typeof window.PORRONET_I18N.t === "function") {
      return window.PORRONET_I18N.t(clau, vars);
    }
    return defecte || "";
  }

  function escapa(text) {
    if (text === null || text === undefined) return "";
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapaXml(text) {
    return escapa(text);
  }

  function trunca(text, max) {
    var net = String(text || "").trim();
    if (net.length <= max) return net;
    return net.slice(0, max - 1).trimEnd() + "…";
  }

  function esPendentDoc(text) {
    if (!text) return true;
    var s = String(text).trim().toLowerCase();
    return (
      s === "pendent de documentar." ||
      s === "pendiente de documentar." ||
      s === "pending documentation."
    );
  }

  /* Divideix un text en línies curtes per incrustar-lo dins d'un SVG */
  function parteixLinies(text, maxCaracters, maxLinies) {
    var paraules = String(text || "").trim().split(/\s+/).filter(Boolean);
    if (!paraules.length) return [];
    var linies = [];
    var actual = "";
    for (var i = 0; i < paraules.length; i++) {
      var p = paraules[i];
      var candidat = actual ? actual + " " + p : p;
      if (candidat.length <= maxCaracters || !actual) {
        actual = candidat;
      } else {
        linies.push(actual);
        actual = p;
        if (linies.length === maxLinies - 1) {
          var resta = [actual].concat(paraules.slice(i + 1)).join(" ");
          linies.push(trunca(resta, maxCaracters));
          return linies;
        }
      }
    }
    if (actual && linies.length < maxLinies) linies.push(actual);
    return linies;
  }

  /* Llegeix els colors actuals de css/variables.css */
  function llegeixPaleta() {
    var estils = getComputedStyle(document.documentElement);
    function v(nom, defecte) {
      var val = estils.getPropertyValue(nom).trim();
      return val || defecte;
    }
    return {
      groc: v("--color-groc", "#ffc914"),
      taronja: v("--color-taronja", "#ff7518"),
      vermell: v("--color-vermell", "#d62828"),
      negre: v("--color-negre", "#111111"),
      blanc: v("--color-blanc", "#ffffff")
    };
  }

  function svgADataUri(svg) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  /* Genera una làmina SVG estilitzada (800x520) per a un any concret */
  function creaLaminaSvg(opcions) {
    var p = llegeixPaleta();
    var variant = opcions.variant || 0;
    var fons = variant === 0 ? p.negre : (variant === 1 ? p.vermell : p.taronja);
    var marc = variant === 0 ? p.groc : (variant === 1 ? p.groc : p.blanc);
    var accent = variant === 0 ? p.taronja : (variant === 1 ? p.taronja : p.vermell);
    var textClar = variant === 2 ? p.negre : p.blanc;

    var liniesTitol = parteixLinies(opcions.titol || "", 24, 2);
    var liniesDetall = parteixLinies(opcions.detall || "", 44, 3);

    var titolTspans = liniesTitol.map(function (l, idx) {
      return '<tspan x="400" dy="' + (idx === 0 ? "0" : "44") + '">' + escapaXml(l) + "</tspan>";
    }).join("");

    var detallTspans = liniesDetall.map(function (l, idx) {
      return '<tspan x="400" dy="' + (idx === 0 ? "0" : "28") + '">' + escapaXml(l) + "</tspan>";
    }).join("");

    var etiquetaSuperior = escapaXml(opcions.subtitol || tr("svgDefaultSubtitle", null, "CARNESTOLTES DE TERRASSA"));
    var icona = escapaXml(opcions.icona || "🎭");
    var any = escapaXml(opcions.any || "");
    var notaProvisional = escapaXml(tr("svgProvisionalNote", null, "Il·lustració provisional · El Porronet"));

    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520">' +
      '<defs>' +
      '<pattern id="ratlles" width="36" height="36" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">' +
      '<rect width="36" height="36" fill="' + fons + '"/>' +
      '<rect width="14" height="36" fill="' + accent + '" opacity="0.22"/>' +
      '</pattern>' +
      '</defs>' +
      '<rect width="800" height="520" fill="url(#ratlles)"/>' +
      '<rect x="20" y="20" width="760" height="480" rx="22" fill="' + fons + '" fill-opacity="0.88" stroke="' + marc + '" stroke-width="6"/>' +
      '<rect x="34" y="34" width="732" height="12" rx="6" fill="' + accent + '"/>' +
      '<circle cx="88" cy="96" r="10" fill="' + p.groc + '"/>' +
      '<circle cx="716" cy="108" r="12" fill="' + p.blanc + '" opacity="0.85"/>' +
      '<rect x="112" y="400" width="22" height="10" rx="3" transform="rotate(-25 123 405)" fill="' + p.taronja + '"/>' +
      '<rect x="676" y="392" width="22" height="10" rx="3" transform="rotate(28 687 397)" fill="' + p.groc + '"/>' +
      '<rect x="275" y="62" width="250" height="62" rx="31" fill="' + p.groc + '" stroke="' + p.negre + '" stroke-width="4"/>' +
      '<text x="400" y="105" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-size="38" fill="' + p.negre + '">' + icona + "  " + any + "</text>" +
      '<text x="400" y="158" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="16" letter-spacing="3" fill="' + marc + '">' + etiquetaSuperior + "</text>" +
      '<text x="400" y="218" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-size="40" fill="' + p.blanc + '" stroke="' + p.negre + '" stroke-width="1.5">' + titolTspans + "</text>" +
      '<rect x="90" y="292" width="620" height="132" rx="16" fill="' + p.blanc + '" fill-opacity="0.12" stroke="' + marc + '" stroke-width="2" stroke-dasharray="8 6"/>' +
      '<text x="400" y="338" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="21" fill="' + textClar + '">' + detallTspans + "</text>" +
      '<text x="400" y="472" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="14" fill="' + marc + '" opacity="0.85">' + notaProvisional + "</text>" +
      "</svg>";

    return svgADataUri(svg);
  }

  /* Obté la llista d'imatges d'un any (fotos reals o làmines provisionals traduïdes) */
  function obteGaleriaAny(item, usarProvisionals) {
    if (Array.isArray(item.galeria) && item.galeria.length > 0) {
      return item.galeria.map(function (f) {
        return {
          src: f.src,
          alt: f.alt || (item.titol + " (" + item.any + ")"),
          credit: f.credit || "",
          provisional: false
        };
      });
    }
    if (!usarProvisionals) return [];

    var vars = { titol: item.titol, any: item.any };
    var lamines = [
      {
        src: creaLaminaSvg({
          any: item.any,
          icona: item.icona || "🎭",
          subtitol: item.resultat ? item.resultat.toUpperCase() : tr("svgDefaultSubtitle", null, "CARNESTOLTES DE TERRASSA"),
          titol: item.titol,
          detall: item.resum || item.descripcio || "",
          variant: 0
        }),
        alt: tr("svgPlate1Alt", vars, "Làmina de «" + item.titol + "» (" + item.any + ")"),
        credit: tr("svgPlate1Credit", vars, "Il·lustració provisional"),
        provisional: true
      }
    ];

    if (item.tipus !== "fundacio" && item.tipus !== "sense-rua") {
      lamines.push({
        src: creaLaminaSvg({
          any: item.any,
          icona: "👗",
          subtitol: tr("svgCostumeHeader", vars, "LA DISFRESSA · " + item.any),
          titol: item.titol,
          detall: !esPendentDoc(item.disfressa) ? item.disfressa : tr("svgCostumeFallback", vars, ""),
          variant: 1
        }),
        alt: tr("svgCostumeAlt", vars, ""),
        credit: tr("svgCostumeCredit", vars, ""),
        provisional: true
      });
      lamines.push({
        src: creaLaminaSvg({
          any: item.any,
          icona: "🚛",
          subtitol: tr("svgFloatHeader", vars, "LA CARROSSA · " + item.any),
          titol: item.titol,
          detall: !esPendentDoc(item.carrossa) ? item.carrossa : tr("svgFloatFallback", vars, ""),
          variant: 2
        }),
        alt: tr("svgFloatAlt", vars, ""),
        credit: tr("svgFloatCredit", vars, ""),
        provisional: true
      });
    }

    return lamines;
  }

  /* Icones SVG netes per a xarxes socials */
  function iconaXarxa(tipus) {
    var clau = String(tipus || "").toLowerCase();
    var icones = {
      instagram:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>',
      facebook:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.3v3h2.8v8h3.4z"/></svg>',
      tiktok:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"/></svg>',
      youtube:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.92 4.8 12 4.8 12 4.8s-5.92 0-7.64.44A2.75 2.75 0 0 0 2.42 7.2C2 8.92 2 12 2 12s0 3.08.42 4.81a2.75 2.75 0 0 0 1.94 1.95c1.72.44 7.64.44 7.64.44s5.92 0 7.64-.44a2.75 2.75 0 0 0 1.94-1.95C22 15.08 22 12 22 12s0-3.08-.42-4.81zM10 15.15V8.85L15.5 12 10 15.15z"/></svg>',
      whatsapp:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.4 1.3-1.95 1.38-.5.08-1.14.11-1.84-.11-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.23-5.01-4.43-.15-.2-1.2-1.59-1.2-3.04 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.49.22.57.35.07.12.07.72-.17 1.4z"/></svg>',
      x:
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z"/></svg>'
    };
    return icones[clau] ||
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.93 9h-3.02a15.6 15.6 0 0 0-1.18-4.56A8.03 8.03 0 0 1 18.93 11zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2H4.26zm.81 2h2.95c.32 1.65.83 3.18 1.51 4.56A7.99 7.99 0 0 1 5.07 16zm2.95-8H5.07a7.99 7.99 0 0 1 4.46-4.56A15.6 15.6 0 0 0 8.02 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2zm.39 5.56c.68-1.38 1.19-2.91 1.51-4.56h2.95a8.03 8.03 0 0 1-4.46 4.56zM16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"/></svg>';
  }

  window.PORRONET_UTILS = {
    escapa: escapa,
    trunca: trunca,
    esPendentDoc: esPendentDoc,
    obteGaleriaAny: obteGaleriaAny,
    iconaXarxa: iconaXarxa
  };
})();
