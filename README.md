# Tili- ja Kiinteistö Avuxi Oy – verkkosivu

Yhden sivun verkkosivu isännöinti- ja taloushallintoalan yritykselle **Tili- ja Kiinteistö Avuxi Oy** (Y-tunnus 2629219-5). Sivu esittelee yrityksen palvelut, yhteystiedot ja usein kysytyt kysymykset sekä mahdollistaa tarjouspyynnön lähettämisen ilman palvelinta.

- **Yritys:** Tili- ja Kiinteistö Avuxi Oy
- **Y-tunnus:** 2629219-5
- **Osoite:** Rauhankatu 2 LH 1, 23500 Uusikaupunki
- **Puhelin:** 040 7578 500
- **Sähköposti:** toimisto@avuxi.fi
- **Toiminta-alue:** Uusikaupunki ja Vakka-Suomi
- **Julkaisu-osoite:** https://avuxi.ilmari-luukkainen.workers.dev/

## Teknologiat

- [React 19](https://react.dev/) + [Vite 7](https://vite.dev/) (JavaScript, ei TypeScriptiä)
- Ei backendiä, tietokantaa, palvelinriippuvuuksia eikä `.env`-tiedostoja
- Ei evästeitä, analytiikkaa, kolmannen osapuolen skriptejä, ulkoisia CDN-fontteja tai muita ulkoisia latauksia
- Tyylit omassa CSS-tiedostossa (`src/index.css`), järjestelmän fontit
- Julkaisu Cloudflare Pagesilla juuripolusta `/` (`wrangler.jsonc`: `assets.directory: "./dist"`)

## Sivun rakenne

| Komponentti | Sisältö |
| --- | --- |
| `Navbar.jsx` | Yläpalkki: logo, linkit Palvelut, Ilmoitukset, UKK, Yhteystiedot ja Pyydä tarjous -painike. Mobiilissa hamburger-valikko. |
| `Hero.jsx` | Pääotsikko, slogan ja "Avuxi lyhyesti" -tietokortti satamakuvan päällä (`public/images/uusikaupunki-satama.jpg`). Mobiilissa myös Pyydä tarjous- ja Tutustu palveluihin -painikkeet, jotka on piilotettu desktop-näkymässä. |
| `About.jsx` | Tietoa meistä / Isännöintipalvelut. |
| `Services.jsx` | Palvelukortit: Taloyhtiön kirjanpito, Avoimuus ja Tekninen isännöinti. |
| `Notices.jsx` | Ilmoitukset-osio: muutto-, vika-, häiriö-, osakasmuutostyöilmoitus sekä hallituksen/osakkaan ilmoitus tai tiedustelu. |
| `NoticeDialog.jsx` | Ilmoitusmodaali: ilmoitustyypin valinta ja siirtyminen lomakkeeseen. |
| `NoticeForm.jsx` | Ilmoituslomakkeen kentät ja `mailto:`-viestin muodostus. |
| `Faq.jsx` | Usein kysytyt kysymykset natiivilla `<details>`-elementillä. |
| `QuoteCta.jsx` | Tarjousnosto, jonka Pyydä tarjous -painike avaa tarjouslomakkeen. |
| `QuoteFormDialog.jsx` | Modaali-ikkuna: ensin valinta Isännöinti / Tilitoimisto, sitten aihekohtainen lomake. |
| `QuoteForm.jsx` | Lomakekentät ja `mailto:`-viestin muodostus. |
| `Contact.jsx` | Yhteystiedot ja yhteyshenkilö. |
| `Footer.jsx` | Copyright-rivi ja Tietosuoja-painike. |
| `BackToTop.jsx` | Mobiilin ja tabletin ”Takaisin sivun alkuun” -painike, joka näkyy vieritettäessä. |
| `PrivacyDialog.jsx` | Tietosuojaseloste modaali-ikkunassa. |

Sivun osioiden järjestys on: yläpalkki, hero, tietoa meistä, palvelut, ilmoitukset, UKK, pyydä tarjous, yhteystiedot ja footer. Modaalit avautuvat vasta käyttäjän toiminnosta, eivät osana sivun rakennetta.

## Evästeettömyys ja tietosuoja

Sivusto on **täysin evästevapaa**:

- ei evästeitä (`document.cookie`), ei `localStorage`- eikä `sessionStorage`-tallennusta
- ei analytiikkaa, seurantaa eikä mainosverkostoja
- ei ulkoisia CDN- tai fonttipalveluita; kaikki tiedostot tarjoillaan omasta `gh-pages`-haaraan viedystä käännöksestä
- ei palvelinlähetystä eikä tietojen tallennusta palvelimelle
- ei evästebanneria, koska evästeitä ei käytetä

Sivun footerissa on **Tietosuoja**-painike, joka avaa tietosuojaselosteen modaali-ikkunaan. Seloste ei ole näkyvillä sivulla muuten.

## Tarjouslomakkeet (`mailto:`)

"Pyydä tarjous" -painike (yläpalkissa, mobiilin hero-osiossa ja tarjousnostossa) avaa modaalin, jossa valitaan ensin aihe:

1. **Isännöinti** – taloyhtiön nimi, yhteyshenkilö, sähköposti, puhelin (valinnainen), huoneistojen lukumäärä (valinnainen), tämänhetkinen isännöitsijätilanne (valinnainen) ja viesti.
2. **Tilitoimisto** – yrityksen nimi, yhteyshenkilö, sähköposti, puhelin (valinnainen), kirjanpidon nykytila (valinnainen) ja viesti. Palvelu ei rajaudu taloyhtiöihin, vaan sopii mille tahansa yritykselle.

Lomakkeen lähettäminen ei tee verkkopyyntöä palvelimelle. Selain avaa käyttäjän oman sähköpostiohjelman esitäytetyllä viestillä osoitteeseen `toimisto@avuxi.fi`:

- aihe: `Tarjouspyyntö – Isännöinti: <taloyhtiö>` tai `Tarjouspyyntö – Tilitoimisto: <yritys>`
- runko: kaikki täytetyt kentät otsikoituina

Jos sähköpostiohjelma ei avaudu, lomake näyttää ilmoituksen ja linkin, jolla viestin voi avata uudelleen tai lähettää suoraan osoitteeseen `toimisto@avuxi.fi`. Lomakkeen tiedot säilyvät vain selaimen muistissa lomakkeen ollessa auki, eikä niitä tallenneta selaimen tallennustilaan.

## Ilmoitukset (`mailto:`)

**Ilmoitukset**-osio näyttää oletuksena vain esittelyn ja **Tee ilmoitus** -painikkeen. Painike avaa valintanäkymän, jossa ilmoitustyypit ovat piilossa, kunnes käyttäjä avaa sen. Ankkurilinkki `#ilmoitukset` on myös yläpalkissa ja mobiilivalikossa. Ilmoitustyyppejä on kuusi:

1. **Muuttoilmoitus** – ensin valinta sisään- tai ulosmuuton välillä, minkä jälkeen taloyhtiö, huoneistonumero ja muuttopäivä sekä valinnan mukaiset kentät: sisäänmuutossa uudet asukkaat ja saunavuoro-/pysäköintitoiveet, ulosmuutossa poistuvat asukkaat ja avaimen palautus / muut poistumistiedot.
2. **Vikailmoitus** – taloyhtiö, sijainti/huoneisto, kuvaus, kiireellisyys ja huolto- tai päivystyshuomiot. Kiireellisissä tilanteissa näytetään ohje soittaa numeroon 040 7578 500 tai hätänumeroon 112.
3. **Häiriöilmoitus** – taloyhtiö, ajankohta ja lyhyt kuvaus ilman henkilöiden nimiä tai syytöksiä.
4. **Osakasmuutostyöilmoitus** – taloyhtiö, huoneisto, työn tyyppi ja arvioitu aikataulu.
5. **Vesi- ja sähkömittarilukemat** – taloyhtiö, huoneisto, vesimittarin lukema, sähkömittarin lukema, lukeman päivämäärä ja huomiot. Sekä vesi- että sähkölukema ovat valinnaisia, mutta vähintään toinen on täytettävä; tyhjää kenttää ei sisällytetä sähköpostiin.
6. **Hallituksen / osakkaan ilmoitus tai tiedustelu** – esimerkiksi hallituksen kokous- tai yhteydenottopyyntö, isännöitsijäntodistuspyyntö tai muu tiedustelu.

Ilmoituksen lähetys ei tee verkkopyyntöä palvelimelle eikä tallenna tietoja selaimeen:

- **Lähetä**-linkki muodostaa esitäytetyn `mailto:`-viestin osoitteeseen `toimisto@avuxi.fi`.
- Ilmoitukset-osiossa ja vikailmoituksessa on suora puhelinlinkki `040 7578 500` (`tel:+358407578500`) kiireellisiä tilanteita varten.
- Lomakkeen lopussa on erillinen tietosuojahuomautus: viesti avautuu omaan sähköpostiohjelmaan, eikä tietoja tallenneta sivustolle.

## Saavutettavuus

- Modaalit on toteutettu natiivilla `<dialog>`-elementillä: Esc sulkee, taustaklikkaus sulkee, ja fokus palaa sulkiessa avaavaan painikkeeseen.
- Taustasivun vieritys lukitaan modaalin ollessa auki.
- Lomakkeilla on näkyvät otsikot ja nimetyt kentät; fokus siirtyy avattaessa ensimmäiseen valintaan tai kenttään.
- Sivulla on "Siirry sisältöön" -ohituslinkki, näkyvät fokustyylit ja `prefers-reduced-motion` -tuki.
- Mobiilissa ja tabletissa (enintään 960 px) näkyy vieritettäessä **Ylös**-painike, joka vie takaisin sivun alkuun ja huomioi `prefers-reduced-motion` -asetuksen.
- Hero-painikkeet näkyvät mobiilissa (enintään 860 px) ja piilotetaan desktopissa (vähintään 861 px), jolloin yläpalkin Pyydä tarjous -painike on ensisijainen toiminto.

## SEO ja jakaminen

- `index.html`: `lang="fi"`, kuvaava otsikko ja meta description, canonical, Open Graph -perustiedot sekä JSON-LD (`AccountingService` ja `FAQPage`).
- JSON-LD:n UKK-sisältö vastaa `src/components/Faq.jsx`-komponentin sisältöä.
- `public/robots.txt`, `public/sitemap.xml`, `public/favicon.svg` ja `public/.nojekyll` kopioituvat sellaisenaan tuotantokäännökseen.
- Kuvatiedostot voi laittaa kansioon `public/images/`. Ne kopioituvat sellaisenaan julkaisuun ja löytyvät osoitteesta `/images/<tiedostonimi>`. React-komponentissa kuvan voi viitata esimerkiksi `src={`${import.meta.env.BASE_URL}images/kuva.jpg`}`.
- Kaikki osoitteet (canonical, Open Graph, JSON-LD, robots.txt, sitemap.xml) viittaavat osoitteeseen `https://avuxi.ilmari-luukkainen.workers.dev/`.

## Projektin rakenne

```text
.
├── .github/workflows/deploy.yml   # Build + push gh-pages-haaraan
├── index.html                     # HTML-pohja, meta-tiedot ja JSON-LD
├── public/                        # robots.txt, sitemap.xml, favicon.svg, .nojekyll
│   └── images/                    # Valmis kansio sivuston kuville
├── scripts/
│   └── publish-gh-pages.mjs       # Manuaalinen npm run deploy -julkaisu
├── src/
│   ├── App.jsx                    # Sivun rakenne ja modaalien tila
│   ├── main.jsx                   # React-käynnistys
│   ├── index.css                  # Kaikki tyylit
│   └── components/                # Sivun osiot ja modaalit
├── package.json
├── package-lock.json
├── vite.config.js                 # base: '/'
└── wrangler.jsonc                 # Cloudflare staattinen julkaisu (./dist)
```

## Paikallinen kehitys

Vaatimukset: Node.js 20.19+ tai 22.12+ (suositus: Node 22, jota myös julkaisu-workflow käyttää) ja npm.

```bash
npm ci
npm run dev
```

Avaa selaimessa: **http://localhost:5173/**

Sivusto julkaistaan juuripolusta `/`, joten `vite.config.js`-tiedostossa on `base: '/'`.

## Tuotantokäännös ja esikatselu

```bash
npm run build
npm run preview
```

- `npm run build` kokoaa sivuston `dist/`-kansioon.
- `npm run preview` tarjoilee käännöksen paikallisesti osoitteessa **http://localhost:4173/**.
- `dist/` ja `node_modules/` on lisätty `.gitignore`-tiedostoon, eikä niitä committoida.

## Cloudflare Pages -julkaisu

Sivusto julkaistaan Cloudflare Workers & Pages -ympäristössä juuripolusta `/`. Paikallinen julkaisuasetus on `wrangler.jsonc` (`assets.directory: "./dist"`, `not_found_handling: "single-page-application"`), ja julkaisu-osoite on **https://avuxi.ilmari-luukkainen.workers.dev/**. Kun oma verkkotunnus `avuxi.fi` on kytketty ja Production-kytkin on päällä Domains-välilehdellä, päivitä osoitteet alla olevan listan mukaisesti.

## GitHub Pages -julkaisu (vanha, ei yhteensopiva juuripolun kanssa)

Alla oleva workflow olettaa `base: '/Avuxi/'`-alipolun. Koska nykyinen käännös käyttää `base: '/'`, GitHub Pagesin automaattijulkaisu ei lataa resursseja oikein `https://ilmari-luukkainen.github.io/Avuxi/`-osoitteesta eikä sitä tule pitää päällä.

Julkaisu tapahtui aiemmin GitHub Pagesin **Deploy from a branch** -tilassa `gh-pages`-haarasta:

- `main`-haara sisältää lähdekoodin.
- `.github/workflows/deploy.yml` (workflow **Publish to gh-pages**) rakentaa sivuston jokaisella `main`-haaran pushilla ja pushaa valmiin `dist/`-kansion `gh-pages`-haaran juureen. `main` pysyy puhtaana eikä `dist/`-kansiota committoida sinne.
- GitHub Pages julkaisee `gh-pages`-haaran juuren sellaisenaan. `.nojekyll`-tiedosto varmistaa, ettei Jekyll käsittele tiedostoja.

Workflow:

1. asentaa riippuvuudet komennolla `npm ci` (siksi `package-lock.json` on pidettävä mukana commitsa),
2. rakentaa sivuston komennolla `npm run build`,
3. committoi `dist/`-kansion sisällön ja force-pushaa sen `gh-pages`-haaraan.

### Ensimmäinen käyttöönotto

1. Pushaa `main`-haara (tai aja Actions-välilehdeltä **Publish to gh-pages → Run workflow**). Workflow luo `gh-pages`-haaran.
   Voit vaihtoehtoisesti ajaa paikallisesti `npm run deploy`, joka tekee buildin ja pushaa `gh-pages`-haaran.
2. GitHubissa: **Settings → Pages → Build and deployment**
   - **Source:** Deploy from a branch
   - **Branch:** `gh-pages`
   - **Folder:** `/ (root)`
   - Tallenna **Save**.
3. Tarkista **Actions**-välilehdeltä, että **Publish to gh-pages** onnistuu ja että **pages build and deployment** julkaisee `gh-pages`-haaran.

### Manuaalinen julkaisu

```bash
npm run deploy
```

Komento rakentaa sivuston ja pushaa `dist/`-kansion `gh-pages`-haaraan. Force-push korvaa haaran sisällön, joten haaraan ei pidä tehdä käsin muutoksia. Vaatii, että `origin`-remote ja git-tunnistautuminen ovat kunnossa.

### Julkaisun tarkistus

- **Actions → Publish to gh-pages** onnistuu jokaisella `main`-pushilla.
- **Actions → pages build and deployment** onnistuu ja julkaisee `gh-pages`-haaran.
- Julkaistu sivu (Cloudflare Pages): **https://avuxi.ilmari-luukkainen.workers.dev/**

Jos sivusto joskus siirretään omaan verkkotunnukseen tai eri repositorioon, päivitä samalla kertaa:

- `vite.config.js` (`base`)
- `index.html` (canonical, Open Graph -osoitteet, JSON-LD)
- `public/robots.txt` (Sitemap-osoite)
- `public/sitemap.xml` (`<loc>`)
- tämä README
