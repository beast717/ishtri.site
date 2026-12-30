# Ishtri

En rubrikkside i samme gate som finn.no. Brukere kan legge ut annonser for torget, bil, båt, MC, eiendom og jobb, og sende meldinger til hverandre. Siden finnes på engelsk og arabisk.

Jeg har laget prosjektet alene, og satt det opp på en Debian-VM i Google Cloud.

## Hva den gjør

- Registrering med e-postbekreftelse, innlogging med passord eller Google, og glemt passord
- Annonser med opptil fem bilder, og egne felter for bil, eiendom og jobb
- Søk og filtre på blant annet by, årsmodell, kilometerstand og drivstoff
- Meldinger mellom kjøper og selger i sanntid
- Favoritter
- Lagrede søk: serveren ser etter nye annonser hvert femte minutt og varsler deg når noe passer
- Bilder skaleres ned ved behov og mellomlagres som WebP eller AVIF

## Teknologi

| Del | Brukt |
| --- | --- |
| Backend | Node.js, Express, Socket.IO |
| Database | MySQL |
| Frontend | EJS og vanlig JavaScript, uten rammeverk |
| Annet | sharp (bilder), Nodemailer (e-post), Sentry (feillogging) |

## Mapper

```
server.js    oppsett av Express, økter, ruter og jobben som sjekker lagrede søk
routes/      API og sider
services/    lagrede søk og varsler
config/      database, e-post, opplasting og Socket.IO
views/       EJS-maler
Public/      CSS, JavaScript, bilder og språkfiler
```

## Kjøre lokalt

Du trenger Node.js 18 eller nyere, og en MySQL-database.

```bash
git clone https://github.com/beast717/ishtri.site.git
cd ishtri.site
npm install
cp .env.example .env    # fyll inn egne verdier
mkdir -p uploads
npm start
```

Siden åpner på http://localhost:3000.

Databaseskjemaet ligger ikke i repoet ennå, så tabellene må lages for hånd før siden virker.

## Mangler

- Et SQL-skript som setter opp databasen
- Automatiske tester
