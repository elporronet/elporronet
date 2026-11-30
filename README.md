# El Porronet · Web pública oficial

Web estàtica per a l'**Entitat Cultural El Porronet de Terrassa**, comparsa històrica sense ànim de lucre del Carnestoltes de Terrassa (fundada el 1995).

Dissenyada íntegrament en **català estàndard central (Barcelona)**, sense dependències externes de compilació (HTML5 + CSS3 amb variables + JavaScript pur), pensada perquè sigui molt fàcil de mantenir per l'entitat i es pugui publicar directament a **GitHub Pages** o a qualsevol allotjament estàtic futur.

---

## Estructura del projecte

```text
ElPorronet/
├── index.html             # Estructura semàntica de la pàgina única
├── .nojekyll              # Evita el processament Jekyll a GitHub Pages
├── config/
│   └── config.js          # Paràmetres de contingut, contacte, xarxes i comportament
├── data/
│   └── carnavals.js       # Històric d'anys, disfresses, carrosses, premis i galeries
├── css/
│   ├── variables.css      # ÚNIC fitxer de paràmetres visuals (colors, mides, fonts, marcs)
│   ├── base.css           # Estils base i accessibilitat
│   ├── components.css     # Menú, portada, carnaval actual, qui som, xarxes, contacte, modals
│   └── timeline.css       # Línia cronològica horitzontal i animacions laterals
├── js/
│   ├── utils.js           # Utilitats, icones i làmines SVG provisionals parametritzades
│   ├── galeria.js         # Galeria d'imatges a pantalla completa (lightbox)
│   ├── timeline.js        # Línia cronològica horitzontal, scroll, auto-moviment i diàlegs
│   └── main.js            # Càrrega de seccions i compte enrere de la rua
└── assets/
    └── img/               # Logotip, il·lustracions i carpeta per a les fotos reals
```

---

## Com personalitzar la web (tot és parametritzable)

### 1. Canviar colors, mides, tipografies o marcs (`css/variables.css`)
Tota l'aparença visual es controla des de `css/variables.css` mitjançant variables CSS (`:root`):
- **Paleta base:** `--color-groc`, `--color-taronja` (taronja carbassa), `--color-vermell`, `--color-negre` i `--color-blanc`.
- **Rols visuals:** fons de menús (`--menu-fons`), fons de seccions, gruix de marcs (`--gruix-vora`), arrodoniments (`--radi-m`), ombres d'estil còmic (`--ombra-cartoon`) i velocitats d'animació.
- **Mides de la línia cronològica:** `--timeline-amplada-targeta`, `--timeline-separacio`, `--timeline-gruix-linia`.

### 2. Actualitzar el Carnaval en curs, xarxes o contacte (`config/config.js`)
Editeu `config/config.js`:
- **`carnavalActual`**: any en curs, data i hora de la rua per al compte enrere automàtic (`dataRua`), estat de la comparsa (`"secret"` o `"revelada"`), títol/descripció i agenda de la setmana.
- **`xarxes.llista`**: afegiu l'URL de cada xarxa social (Instagram, Facebook, TikTok, YouTube, WhatsApp…). Mentre `url` estigui buida (`""`), la targeta es mostra automàticament com a *«Properament»*.
- **`historia`**: activeu o desactiveu el moviment lateral automàtic (`autoDesplacament`), la seva velocitat (`velocitatAuto`) o l'ordre cronològic (`"ascendent"` o `"descendent"`).
- **`contacte`**: correu electrònic, telèfon i adreça del local.

### 3. Afegir anys o fotografies reals a la cronologia (`data/carnavals.js`)
Cada any a `window.PORRONET_CARNAVALS` admet:
1. Deseu les fotografies dins de `assets/img/carnavals/<any>/` (per exemple `assets/img/carnavals/2022/01.jpg`).
2. Afegiu-les al camp `galeria` de l'any corresponent:
   ```js
   galeria: [
     { src: "assets/img/carnavals/2022/01.jpg", alt: "Carrossa del peix taronja a la Rambla d'Ègara", credit: "Arxiu El Porronet" },
     { src: "assets/img/carnavals/2022/02.jpg", alt: "Comparsa ballant davant del jurat", credit: "Arxiu El Porronet" }
   ]
   ```
Quan un any té fotos a `galeria`, substitueixen automàticament les làmines provisionals tant a la targeta com a la galeria a pantalla completa.

---

## Provar en local

Com que no cal cap pas de compilació, podeu obrir `index.html` directament al navegador o bé aixecar un servidor estàtic local:

```powershell
python -m http.server 8000
```
I obrir `http://localhost:8000` al navegador.

---

## Publicació a GitHub Pages

1. Inicialitzeu el repositori i pugeu els fitxers a GitHub:
   ```bash
   git init
   git add .
   git commit -m "Primera versió de la web d'El Porronet"
   git branch -M main
   git remote add origin https://github.com/<usuari-o-entitat>/<repositori>.git
   git push -u origin main
   ```
2. A GitHub, aneu a **Settings → Pages**.
3. A **Source**, seleccioneu **Deploy from a branch**, trieu la branca `main` i la carpeta `/ (root)`, i deseu (**Save**).
4. En pocs segons la web quedarà publicada a `https://<usuari-o-entitat>.github.io/<repositori>/` (i més endavant s'hi pot vincular un domini propi amb un fitxer `CNAME` o traslladar la carpeta sencera a qualsevol hosting web estàndard).
