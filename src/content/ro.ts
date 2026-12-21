export const ro = {
  meta: {
    title: "AVEN, agenție digitală pentru afaceri locale din Moldova",
    description:
      "Site-uri și sisteme de programări pentru saloane, cafenele și alte afaceri locale din Republica Moldova.",
  },
  ui: {
    skipToContent: "Sari la conținut",
    openMenu: "Meniu",
    closeMenu: "Închide",
    mainNavigation: "Navigare principală",
    footerNavigation: "Navigare în subsol",
    demoLabel: "Demonstrație",
    homeLink: "AVEN, pagina principală",
  },
  nav: [
    { href: "/servicii", label: "Servicii" },
    { href: "/portofoliu", label: "Portofoliu" },
    { href: "/despre", label: "Despre noi" },
    { href: "/contact", label: "Contact" },
  ],
  footer: {
    line: "Site-uri și sisteme de programări pentru afaceri locale din Republica Moldova.",
    contactTitle: "Contact",
    contactFallback: "Scrie-ne din pagina de contact",
  },
  home: {
    titleLines: ["Tu închizi la 19:00.", "Site-\u2060ul tău, nu."],
    lead: "Construim site-uri și sisteme de programări pentru afaceri locale din Moldova. Clienții văd ce oferi, cât costă și când ești liber, la orice oră.",
    primaryAction: "Discută cu noi",
    secondaryAction: "Vezi demonstrațiile",
    day: {
      label: "Alege o oră din zi",
      openText: "Salonul e deschis",
      closedText: "Salonul e închis, site-ul lucrează",
      opens: "Deschide",
      closes: "Închide",
      caption:
        "Exemplu pentru un salon cu program 10:00–19:00. Mută cursorul prin zi.",
      moments: {
        night: "Cineva compară prețurile și își alege o oră pentru sâmbătă.",
        morning: "Un client se programează în drum spre serviciu.",
        open: "Ai un client pe scaun. Programarea nouă intră fără să răspunzi la telefon.",
        evening:
          "Ai plecat acasă. Site-ul arată orele libere de mâine și primește programări.",
      },
    },
    servicesTitle: "Ce facem pentru afacerea ta",
    servicesAction: "Toate detaliile despre servicii",
    projectsTitle: "Încearcă înainte să ne scrii",
    projectsLead:
      "Două demonstrații complete, pentru afaceri fictive. Fă o programare, trimite o comandă, vezi cum se simte din locul clientului.",
    processTitle: "Cum lucrăm",
    process: [
      {
        title: "Discuție",
        text: "Ne spui cum lucrezi acum, ce întreabă clienții cel mai des și unde pierzi timp.",
      },
      {
        title: "Propunere",
        text: "Primești în scris ce construim, cât costă și cât durează. Decizi după ce ai citit.",
      },
      {
        title: "Construcție",
        text: "Lucrăm pe o versiune pe care o deschizi de pe telefonul tău și o comentezi pe parcurs.",
      },
      {
        title: "Lansare",
        text: "Publicăm site-ul, îți arătăm cum îl folosești și stabilim cine se ocupă de el mai departe.",
      },
    ],
  },
  callToAction: {
    title: "Spune-ne ce te ține ocupat.",
    text: "Câteva rânduri despre afacerea ta sunt destule pentru început.",
    action: "Mergi la contact",
  },
  services: {
    title: "Servicii",
    lead: "Patru lucruri, făcute cu atenție. Le poți lua împreună sau doar pe cel de care ai nevoie acum.",
    includesTitle: "Ce include",
    fitTitle: "Când ți se potrivește",
    items: [
      {
        id: "site-uri",
        name: "Dezvoltare site-\u2060uri",
        summary:
          "Un site rapid, clar pe telefon, cu servicii, prețuri, program și drumul până la tine.",
        fit: "Clienții te caută pe Google sau pe Instagram și îți scriu ca să afle prețul, adresa sau programul.",
        includes: [
          "Design făcut pentru afacerea ta",
          "Texte structurate împreună cu tine",
          "Versiune gândită întâi pentru telefon",
          "Setările de bază pentru căutarea în Google",
        ],
        demo: { href: "/demo/cafenea", label: "Încearcă demo-ul cafenelei" },
      },
      {
        id: "programari",
        name: "Sisteme de programări",
        summary:
          "Clientul alege serviciul, persoana și ora liberă. Tu vezi ziua într-un singur loc.",
        fit: "Lucrezi pe bază de programare și răspunzi la telefon sau la mesaje în timp ce ai un client în față.",
        includes: [
          "Servicii cu durată și preț",
          "Program separat pentru fiecare angajat",
          "Ore ocupate blocate automat",
          "Agenda zilei pentru tine și echipă",
        ],
        demo: { href: "/demo/frizerie", label: "Încearcă demo-ul frizeriei" },
      },
      {
        id: "mentenanta",
        name: "Mentenanță",
        summary:
          "Site-ul rămâne actualizat și funcțional, iar tu nu trebuie să știi cum.",
        fit: "Ai deja un site, dar nimeni nu se mai ocupă de el sau orice schimbare durează prea mult.",
        includes: [
          "Actualizări tehnice și de securitate",
          "Schimbări de texte, prețuri și poze",
          "Copii de rezervă",
          "Verificarea formularelor și a paginilor importante",
        ],
        demo: null,
      },
      {
        id: "automatizari",
        name: "Automatizări simple",
        summary:
          "Pașii pe care îi repeți în fiecare zi se fac singuri, cu instrumente ușor de înțeles.",
        fit: "Copiezi de mână aceleași date dintr-un loc în altul sau trimiți același mesaj de zeci de ori.",
        includes: [
          "Confirmări trimise după programare",
          "Cereri din site adunate într-un tabel",
          "Notificări pentru tine la o comandă nouă",
          "Explicații scrise, ca să le poți controla",
        ],
        demo: null,
      },
    ],
  },
  portfolio: {
    title: "Portofoliu",
    lead: "Proiectele de aici sunt demonstrații construite de noi pentru afaceri fictive. Nu sunt lucrări pentru clienți. Le poți folosi exact cum le-ar folosi un vizitator.",
    viewProject: "Vezi proiectul",
    openDemo: "Deschide demo-ul",
    problemTitle: "Situația",
    solutionTitle: "Ce am construit",
    tryTitle: "Ce poți încerca",
    realTitle: "Ce s-ar adăuga pentru o afacere reală",
    nextProject: "Următorul proiect",
    notice:
      "Demonstrație. Afacerea, echipa și prețurile sunt fictive, iar datele introduse rămân în browserul tău.",
    projects: [
      {
        slug: "frizerie",
        name: "Frizeria Contur",
        kind: "Site cu programări online",
        summary:
          "Alegi serviciul, frizerul și ora, apoi treci în agenda proprietarului și vezi programarea acolo.",
        image: "/portofoliu/frizerie.png",
        imageAlt:
          "Prima pagină a demonstrației pentru Frizeria Contur, cu numele frizeriei scris mare și dungi roșii și albastre.",
        demoHref: "/demo/frizerie",
        problem:
          "Într-o frizerie mică, telefonul sună exact când mâinile sunt ocupate. Apelurile ratate se pierd, iar orele libere rămân goale fără să afle nimeni.",
        solution:
          "Un site cu o singură sarcină principală: programarea. Orele afișate țin cont de durata serviciului, de frizerul ales și de ce este deja ocupat. Proprietarul are o vedere separată, cu toată ziua pe coloane.",
        tryItems: [
          "Alege „Tuns și barbă” și observă cum dispar orele prea scurte pentru serviciu.",
          "Fă o programare cu orice nume și un număr de telefon în format valid.",
          "Treci la agenda proprietarului, găsește programarea și anuleaz-o.",
        ],
        realItems: [
          "Bază de date comună, ca toți clienții să vadă aceeași disponibilitate",
          "Autentificare pentru echipă",
          "Confirmare prin SMS sau email",
        ],
      },
      {
        slug: "cafenea",
        name: "Cafeneaua Zăbavă",
        kind: "Meniu și comenzi la pachet",
        summary:
          "Un meniu care arată ce e în ceașcă și o comandă pe care o ridici la ora aleasă.",
        image: "/portofoliu/cafenea.png",
        imageAlt:
          "Prima pagină a demonstrației pentru Cafeneaua Zăbavă, pe fond galben, cu cești desenate în secțiune.",
        demoHref: "/demo/cafenea",
        problem:
          "Meniul stă într-o poză veche pe rețelele sociale, iar dimineața se formează coadă pentru comenzi care puteau fi pregătite din timp.",
        solution:
          "Un meniu ușor de citit pe telefon, cu fiecare băutură desenată în secțiune, ca să vezi câtă cafea și cât lapte conține. Produsele se adaugă în coș, iar clientul alege ora ridicării și plătește la casă.",
        tryItems: [
          "Filtrează meniul după categorie sau doar după produsele vegane.",
          "Adaugă câteva produse și modifică numărul lor din coș.",
          "Alege ora ridicării și finalizează comanda demonstrativă.",
        ],
        realItems: [
          "Comenzile ajung la bar pe o tabletă sau prin mesaj",
          "Meniu pe care îl modifici singur",
          "Oprirea comenzilor când e prea aglomerat",
        ],
      },
    ],
  },
  about: {
    title: "O agenție mică, pentru afaceri de lângă casă.",
    lead: "AVEN face site-uri și sisteme de programări pentru afaceri locale din Republica Moldova: saloane, cafenele, ateliere, cabinete.",
    honestyTitle: "Unde suntem acum",
    honesty: [
      "Suntem la început. Nu îți arătăm logouri de clienți, cifre sau recenzii, pentru că nu avem încă unele pe care să le putem publica.",
      "În schimb, am construit două demonstrații complete. Poți verifica chiar tu cum arată, cât de repede se încarcă și cum funcționează pe telefonul tău.",
    ],
    valuesTitle: "Performance. Creativity. Results.",
    values: [
      {
        title: "Performance",
        text: "Pagini ușoare, care se deschid repede și pe un telefon mai vechi, cu internet mobil.",
      },
      {
        title: "Creativity",
        text: "Fiecare site pornește de la afacerea pentru care e făcut. Cele două demonstrații nu seamănă între ele, și e intenționat.",
      },
      {
        title: "Results",
        text: "Stabilim de la început ce trebuie să facă site-ul: programări, comenzi sau cereri. Restul se subordonează acestui scop.",
      },
    ],
    expectTitle: "La ce te poți aștepta",
    expect: [
      "Vorbim pe înțelesul tău, fără termeni tehnici inutili.",
      "Îți spunem și când nu ai nevoie de ceva.",
      "Prețul și termenul sunt scrise înainte să înceapă lucrul.",
      "Domeniul și conținutul site-ului îți aparțin.",
    ],
  },
  contact: {
    title: "Contact",
    lead: "Scrie-ne ce afacere ai și ce ai vrea să meargă mai ușor.",
    detailsTitle: "Date de contact",
    emailLabel: "Email",
    phoneLabel: "Telefon",
    locationLabel: "Zonă",
    detailsMissing:
      "Emailul și telefonul agenției nu sunt încă publicate aici.",
    form: {
      disabledNotice:
        "Trimiterea online nu este activată încă. Formularul îți pregătește mesajul, dar nu îl trimite.",
      name: "Nume",
      reply: "Email sau telefon",
      replyHint: "Folosim datele doar ca să îți răspundem.",
      message: "Mesaj",
      messageHint: "De exemplu: am un salon cu trei angajați și vreau programări online.",
      submit: "Trimite mesajul",
      submitting: "Se trimite…",
      prepare: "Pregătește mesajul",
      errorSummary: "Mai sunt câmpuri de corectat.",
      errors: {
        nameRequired: "Scrie numele tău.",
        replyRequired: "Scrie un email sau un număr de telefon.",
        replyInvalid:
          "Verifică adresa sau numărul. Exemple: nume@exemplu.md, 069 123 456.",
        messageRequired: "Scrie câteva cuvinte despre ce ai nevoie.",
        messageShort: "Adaugă puțin mai mult detaliu, cel puțin 10 caractere.",
        tooLong: "Textul este prea lung.",
      },
      sentTitle: "Mesajul a fost trimis",
      sentText: "Îți răspundem la datele de contact pe care le-ai lăsat.",
      failed:
        "Mesajul nu a fost trimis. Textul tău a rămas în formular, încearcă din nou peste câteva minute.",
      preparedTitle: "Mesajul e pregătit, dar nu a fost trimis",
      preparedText:
        "Copiază textul de mai jos și trimite-l pe canalul prin care vorbești cu noi.",
      preparedEmailText:
        "Deschide-l în aplicația ta de email sau copiază textul de mai jos.",
      preparedLabel: "Textul mesajului",
      copy: "Copiază textul",
      copied: "Text copiat",
      copyFailed: "Nu am putut copia. Selectează textul și copiază-l manual.",
      openEmail: "Deschide în email",
      again: "Scrie alt mesaj",
      edit: "Modifică mesajul",
      emailSubject: "Cerere de pe site-ul AVEN",
    },
  },
  notFound: {
    title: "Pagina asta nu există",
    text: "Poate a fost mutată sau adresa are o greșeală.",
    action: "Înapoi la prima pagină",
  },
};

export type Dictionary = typeof ro;
