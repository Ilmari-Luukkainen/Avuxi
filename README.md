# Tili- ja Kiinteistö Avuxi Oy – verkkosivu

Yhden sivun verkkosivu isännöinti- ja taloushallintoalan yritykselle **Tili- ja Kiinteistö Avuxi Oy** (Y-tunnus 2629219-5). Sivu esittelee yrityksen palvelut, yhteystiedot ja usein kysytyt kysymykset sekä mahdollistaa tarjouspyynnön lähettämisen ilman palvelinta.

- **Yritys:** Tili- ja Kiinteistö Avuxi Oy
- **Y-tunnus:** 2629219-5
- **Osoite:** Rauhankatu 2 LH 1, 23500 Uusikaupunki
- **Puhelin:** 040 7578 500
- **Sähköposti:** toimisto@avuxi.fi
- **Toiminta-alue:** Uusikaupunki ja Vakka-Suomi
- **Julkaisu-osoite:** https://ilmari-luukkainen.github.io/Avuxi/

## Teknologiat

- [React 19](https://react.dev/) + [Vite 7](https://vite.dev/) (JavaScript, ei TypeScriptiä)
- Ei backendiä, tietokantaa, palvelinriippuvuuksia eikä `.env`-tiedostoja
- Ei evästeitä, analytiikkaa, kolmannen osapuolen skriptejä, ulkoisia CDN-fontteja tai muita ulkoisia latauksia
- Tyylit omassa CSS-tiedostossa (`src/index.css`), järjestelmän fontit
- Julkaisu GitHub Pagesiin GitHub Actions -workflow'lla

## Sivun rakenne

| Komponentti | Sisältö |
| --- | --- |
| `Navbar.jsx` | Yläpalkki: logo, linkit Palvelut, UKK, Yhteystiedot ja Pyydä tarjous -painike. Mobiilissa hamburger-valikko. |
| `Hero.jsx` | Pääotsikko, slogan ja "Avuxi lyhyesti" -tietokortti. Mobiilissa myös Pyydä tarjous- ja Tutustu palveluihin -painikkeet, jotka on piilotettu desktop-näkymässä. |
| `About.jsx` | Tietoa meistä / Isännöintipalvelut. |
| `Services.jsx` | Palvelukortit: Taloyhtiön kirjanpito, Avoimuus ja Tekninen isännöinti. |
| `Faq.jsx` | Usein kysytyt kysymykset natiivilla `<details>`-elementillä. |
| `QuoteCta.jsx` | Tarjousnosto, jonka Pyydä tarjous -painike avaa tarjouslomakkeen. |
| `QuoteFormDialog.jsx` | Modaali-ikkuna: ensin valinta Isännöinti / Tilitoimisto, sitten aihekohtainen lomake. |
| `QuoteForm.jsx` | Lomakekentät ja `mailto:`-viestin muodostus. |
| `Contact.jsx` | Yhteystiedot ja yhteyshenkilö. |
| `Footer.jsx` | Copyright-rivi ja Tietosuoja-painike. |
| `PrivacyDialog.jsx` | Tietosuojaseloste modaali-ikkunassa. |

Sivun osioiden järjestys on: yläpalkki, hero, tietoa meistä, palvelut, UKK, pyydä tarjous, yhteystiedot ja footer. Modaalit avautuvat vasta käyttäjän toiminnosta, eivät osana sivun rakennetta.

## Evästeettömyys ja tietosuoja

Sivusto on **täysin evästevapaa**:

- ei evästeitä (`document.cookie`), ei `localStorage`- eikä `sessionStorage`-tallennusta
- ei analytiikkaa, seurantaa eikä mainosverkostoja
- ei ulkoisia CDN- tai fonttipalveluita; kaikki tiedostot tarjoillaan omasta `dist`-kansiosta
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

## Saavutettavuus

- Modaalit on toteutettu natiivilla `<dialog>`-elementillä: Esc sulkee, taustaklikkaus sulkee, ja fokus palaa sulkiessa avaavaan painikkeeseen.
- Taustasivun vieritys lukitaan modaalin ollessa auki.
- Lomakkeilla on näkyvät otsikot ja nimetyt kentät; fokus siirtyy avattaessa ensimmäiseen valintaan tai kenttään.
- Sivulla on "Siirry sisältöön" -ohituslinkki, näkyvät fokustyylit ja `prefers-reduced-motion` -tuki.
- Hero-painikkeet näkyvät mobiilissa (enintään 860 px) ja piilotetaan desktopissa (vähintään 861 px), jolloin yläpalkin Pyydä tarjous -painike on ensisijainen toiminto.

## SEO ja jakaminen

- `index.html`: `lang="fi"`, kuvaava otsikko ja meta description, canonical, Open Graph -perustiedot sekä JSON-LD (`AccountingService` ja `FAQPage`).
- JSON-LD:n UKK-sisältö vastaa `src/components/Faq.jsx`-komponentin sisältöä.
- `public/robots.txt`, `public/sitemap.xml` ja `public/favicon.svg` kopioituvat sellaisenaan tuotantokäännökseen.
- Kaikki osoitteet (canonical, Open Graph, JSON-LD, robots.txt, sitemap.xml) viittaavat osoitteeseen `https://ilmari-luukkainen.github.io/Avuxi/`.

## Projektin rakenne

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages -julkaisu
├── index.html                     # HTML-pohja, meta-tiedot ja JSON-LD
├── public/                        # robots.txt, sitemap.xml, favicon.svg
├── src/
│   ├── App.jsx                    # Sivun rakenne ja modaalien tila
│   ├── main.jsx                   # React-käynnistys
│   ├── index.css                  # Kaikki tyylit
│   └── components/                # Sivun osiot ja modaalit
├── package.json
├── package-lock.json
└── vite.config.js                 # base: '/Avuxi/'
```

## Paikallinen kehitys

Vaatimukset: Node.js 20.19+ tai 22.12+ (suositus: Node 22, jota myös julkaisu-workflow käyttää) ja npm.

```bash
npm ci
npm run dev
```

Avaa selaimessa: **http://localhost:5173/Avuxi/**

Huom. polku sisältää `/Avuxi/`-etuliitteen, koska `vite.config.js`-tiedostossa on `base: '/Avuxi/'` GitHub Pages -julkaisua varten.

## Tuotantokäännös ja esikatselu

```bash
npm run build
npm run preview
```

- `npm run build` kokoaa sivuston `dist/`-kansioon.
- `npm run preview` tarjoilee käännöksen paikallisesti osoitteessa **http://localhost:4173/Avuxi/**.
- `dist/` ja `node_modules/` on lisätty `.gitignore`-tiedostoon, eikä niitä committoida.

## GitHub Pages -julkaisu

Julkaisu hoituu `.github/workflows/deploy.yml`-workflow'lla, joka käynnistyy jokaisella `main`-haaran pushilla (sekä tarvittaessa manuaalisesti Actions-välilehdeltä).

Workflow:

1. asentaa riippuvuudet komennolla `npm ci` (siksi `package-lock.json` on pidettävä mukana commitsa),
2. rakentaa sivuston komennolla `npm run build`,
3. lataa `dist/`-kansion Pages-artifactina,
4. julkaisee sen GitHub Pagesiin.

Ensimmäinen julkaisu:

```bash
git add .
git commit -m "Julkaise Avuxi-verkkosivu"
git push -u origin main
```

Ennen tai jälkeen pushin tarkista GitHubissa:

- **Settings → Pages → Build and deployment → Source: GitHub Actions**
- **Actions**-välilehdeltä, että workflow **Deploy to GitHub Pages** onnistuu sekä `build`- että `deploy`-vaiheen osalta
- **Settings → Environments → github-pages**, että `main`-haara on sallittu julkaisuympäristössä

Julkaistu sivu: **https://ilmari-luukkainen.github.io/Avuxi/**

Jos sivusto joskus siirretään omaan verkkotunnukseen tai eri repositorioon, päivitä samalla kertaa:

- `vite.config.js` (`base`)
- `index.html` (canonical, Open Graph -osoitteet, JSON-LD)
- `public/robots.txt` (Sitemap-osoite)
- `public/sitemap.xml` (`<loc>`)
- tämä README
