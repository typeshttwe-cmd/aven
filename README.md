# AVEN

Site de agenție digitală, cu două demonstrații funcționale: programări pentru o frizerie și precomenzi pentru o cafenea.

Next.js, TypeScript și Tailwind CSS. Fără bază de date, autentificare sau servicii plătite.

## Pornire

Ai nevoie de Node.js 22 sau mai nou.

```bash
npm install
npm run dev
```

Site-ul se deschide la http://localhost:3000.

| Comandă | Ce face |
| --- | --- |
| `npm run check` | Verificare de tipuri, lint și build |
| `npm run build` | Versiunea de producție |
| `npm run start` | Pornește versiunea de producție |

## Configurare

Copiază `.env.example` ca `.env.local` și completează:

| Variabilă | Rol |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Adresa publică, folosită pentru SEO |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Emailul afișat pe site |
| `NEXT_PUBLIC_CONTACT_PHONE` | Telefonul afișat pe site |
| `NEXT_PUBLIC_CONTACT_LOCATION` | Zona sau adresa afișată |
| `CONTACT_WEBHOOK_URL` | Adresa care primește mesajele din formular |

După orice schimbare rulează din nou build-ul.

### Formularul de contact

Fără `CONTACT_WEBHOOK_URL`, formularul doar pregătește mesajul și spune clar că nu l-a trimis. Cu variabila setată, serverul trimite un POST JSON cu `name`, `reply` și `message` către acea adresă. Merge cu orice serviciu care acceptă JSON și răspunde cu un cod 2xx.

Înainte de a primi mesaje reale, adaugă o limitare a cererilor către `/api/contact` la furnizorul de găzduire și o pagină cu politica de confidențialitate.

## Structură

- `src/content/ro.ts`: textele agenției
- `src/config/site.ts`: datele de contact și sloganul
- `src/views`: paginile agenției
- `src/components`: componente comune
- `src/demos`: logica și textele demonstrațiilor
- `src/app`: rutele

Programările și coșul din demonstrații se păstrează doar în browserul vizitatorului.

## Versiunea în engleză

1. Creează `src/content/en.ts` cu tipul `Dictionary`.
2. Adaugă `en` în `dictionaries` din `src/content/index.ts`.
3. Creează rutele în `src/app/en`, cu un layout care folosește `<SiteShell locale="en">` și aceleași componente din `src/views`.

Legăturile interne primesc automat prefixul `/en`. Demonstrațiile rămân în română.

## Publicare

Proiectul are nevoie de o găzduire care rulează Node.js sau suportă Next.js.

1. Pune codul într-un repository Git.
2. Importă-l la furnizorul ales sau rulează pe server `npm ci`, `npm run build` și `npm run start`.
3. Setează variabilele de mai sus înainte de build.
4. Leagă domeniul și verifică `/sitemap.xml` și formularul de contact.
