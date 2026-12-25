# Ousbarber — sito

Sito statico, niente build, niente dipendenze. Per vederlo apri `index.html` nel browser.

## Cosa manca ancora

- P. IVA: al momento è un segnaposto (`00000000000`) in `index.html` (footer) e `privacy.html`. Sostituiscila con quella reale, oppure togli la voce se non registrata.
- Privacy e cookie policy sono testi generici: falli rileggere da un consulente prima di pubblicare.

## Dati già inseriti

Nome Ousbarber, telefono/WhatsApp +39 328 823 1638, email rikawiousama73@gmail.com, TikTok @ousbarber20, Instagram @ousbarber, taglio 10 €, taglio e barba 15 €, solo su appuntamento via WhatsApp, nessuna sede fissa.

## Pubblicazione

Carica la cartella così com'è su un hosting statico (Netlify, Cloudflare Pages, GitHub Pages).
`_headers` imposta gli header di sicurezza su Netlify/Cloudflare Pages; `vercel.json` fa lo stesso su Vercel. Su altri hosting configurali dal pannello.

## Sicurezza e privacy

- Nessuna chiave API, nessun backend; l'unico script è `app.js` (scorrimento fluido del menu), locale e senza raccolta dati.
- Nessun cookie, nessun tracker, nessuna risorsa esterna: per questo niente banner cookie.
- CSP in ogni pagina + header in `_headers` (anti-clickjacking, nosniff, referrer).

## File extra

- `tools/yt-dlp.exe`, `tools/ffmpeg.exe`: servono solo per scaricare/ritagliare le foto, non vanno pubblicati con il sito.
- `foto/*.mp4`: video originali, non usati dal sito; puoi toglierli prima di pubblicare.
