import { withBase } from '../paths';

interface ServiceItem {
  title: string;
  text: string;
  link?: string;
}

interface WorkItem {
  tag: string;
  name: string;
  text: string;
  /** Pusty adres = projekt jeszcze niegotowy, nie pokazuje się na stronie. */
  url: string;
  /** Kolor tła karty. */
  color: string;
  /** Zrzuty strony z katalogu public/work: komputer (1600×900) i telefon (620×979). Bez nich karta pokazuje szkic. */
  image?: string;
  phone?: string;
  /** Mniejszy zrzut z komputera (960×540) i drugi z telefonu (480×758), tylko dla realizacji w hero. */
  imageSmall?: string;
  phoneHero?: string;
}

export const pl = {
  lang: 'pl',
  locale: 'pl_PL',
  path: withBase('/pl/'),
  privacyPath: withBase('/pl/polityka-prywatnosci/'),
  meta: {
    title: 'GS Design – strony internetowe dla firm | Grzegorz Szwed',
    description:
      'Projektuję i buduję strony internetowe dla małych firm w całej Polsce. Wizytówki od 1500 zł, strony firmowe od 3500 zł. Darmowa wycena, płatność na fakturę.',
  },
  ids: {
    services: 'uslugi',
    hosting: 'hosting',
    process: 'proces',
    work: 'realizacje',
    pricing: 'cennik',
    faq: 'faq',
    contact: 'kontakt',
  },
  nav: {
    home: 'GS Design – strona główna',
    main: 'Główna nawigacja',
    links: [
      { id: 'uslugi', label: 'Usługi', main: true },
      { id: 'realizacje', label: 'Realizacje', main: true },
      { id: 'proces', label: 'Współpraca', main: false },
      { id: 'cennik', label: 'Cennik', main: true },
      { id: 'hosting', label: 'Hosting', main: false },
      { id: 'faq', label: 'FAQ', main: false },
      { id: 'kontakt', label: 'Kontakt', main: true },
    ],
    cta: 'Darmowa wycena',
    call: 'Zadzwoń',
    menu: 'Menu',
    close: 'Zamknij menu',
    language: 'Język',
    switchTo: 'English version',
    toLight: 'Włącz jasny motyw',
    toDark: 'Włącz ciemny motyw',
  },
  hero: {
    eyebrow: 'Strony internetowe dla firm · cała Polska',
    titleStart: 'Projekt i\u00a0budowa strony',
    titleAccent: 'w\u00a0jednych rękach.',
    lead: 'Od pierwszej rozmowy do publikacji masz kontakt bezpośrednio ze mną. Projektuję wygląd, buduję stronę i pomagam z domeną, hostingiem i firmową pocztą. Zwykle zajmuje to tydzień lub dwa.',
    primary: 'Darmowa wycena →',
    secondary: 'Zobacz realizację',
    facts: ['Od 1500 zł', 'Płatność na fakturę', 'Tydzień opieki po publikacji w cenie'],
  },
  services: {
    eyebrow: 'Usługi',
    title: 'Zakres prac',
    items: [
      { title: 'Strona wizytówka', text: 'Jedna strona z ofertą, mapą i kontaktem.' },
      { title: 'Strona firmowa', text: 'Kilka podstron, na przykład oferta, galeria i kontakt z formularzem.' },
      { title: 'Inne rodzaje stron', text: 'Sklep, rezerwacje albo panel klienta. Opisz, co ma robić strona, a powiem, czy się tego podejmę.' },
      { title: 'Odświeżenie starej strony', text: 'Buduję nową stronę na Twoich treściach i podmieniam starą bez przerwy w działaniu.' },
      { title: 'Widoczność w Google', text: 'Podstawy SEO i Profil Firmy w Google. Ustawiam stronę tak, żeby Google dobrze ją rozumiał.' },
      { title: 'Hosting na OVHcloud', text: 'Pomagam założyć konto, wybrać domenę i hosting. Uruchamiam stronę, certyfikat SSL i firmową pocztę.', link: 'Zobacz krok po kroku →' },
      { title: 'Utrzymanie i zmiany', text: 'Po pierwszym tygodniu utrzymujesz stronę samodzielnie, a ja pomagam na zlecenie.' },
    ] as ServiceItem[],
  },
  hosting: {
    eyebrow: 'Hosting',
    title: 'Domena i hosting na\u00a0Twoją firmę',
    lead: 'Nie musisz znać się na domenach i serwerach. Sam korzystam z OVHcloud i polecam: domena, hosting i e-mail są w jednym panelu, na jednej fakturze i z polską obsługą.',
    listTitle: 'Jak to wygląda krok po kroku',
    items: [
      'Umawiamy się na krótkie spotkanie online. Zakładasz konto OVHcloud na swoją firmę, a ja mówię, co kliknąć. Hasło i płatność zostają u Ciebie.',
      'Razem wybieramy domenę i hosting. Są Twoje, nie moje, a faktura przychodzi na Twoją firmę.',
      'Dajesz mi w panelu dostęp techniczny. Nie potrzebuję Twojego hasła, a dostęp możesz mi w każdej chwili odebrać.',
      'Resztę robię sam: wgrywam stronę, włączam certyfikat SSL (kłódkę przy adresie) i sprawdzam, czy wszystko działa. Przez pierwszy tydzień doglądam strony w ramach ceny, później pomagam na zlecenie, na fakturę.',
      'Zakładamy firmową skrzynkę, np. kontakt@twojafirma.pl, i ustawiamy ją na Twoim telefonie.',
    ],
    cta: 'Pomóż mi założyć hosting',
  },
  process: {
    eyebrow: 'Współpraca',
    title: 'Od rozmowy do publikacji',
    steps: [
      { title: 'Rozmowa', text: 'Rozmawiamy online albo przez telefon o tym, jakiej strony potrzebujesz. Wycenę i termin podaję po rozmowie. Bezpłatnie i bez zobowiązań.' },
      { title: 'Projekt', text: 'Akceptujesz wycenę i wpłacasz 30% zaliczki. Wtedy projektuję wygląd strony i pokazuję Ci go do poprawek.' },
      { title: 'Budowa', text: 'Buduję stronę i pokazuję Ci ją pod adresem testowym. Wprowadzam Twoje poprawki. Na cały projekt masz w cenie dwie rundy.' },
      { title: 'Publikacja', text: 'Po opłaceniu pozostałej kwoty publikuję stronę. Przez pierwszy tydzień sprawdzam, czy wszystko działa. Ta opieka jest w cenie.' },
    ],
    stats: [
      { value: '1–2 tygodnie', label: 'tyle zwykle trwa realizacja' },
      { value: '0 zł', label: 'wycena po rozmowie, bez zobowiązań' },
      { value: '1 osoba', label: 'prowadzi cały projekt, od rozmowy do publikacji' },
    ],
  },
  work: {
    eyebrow: 'Realizacje',
    title: 'Moje portfolio',
    link: 'Zobacz stronę →',
    prev: 'Poprzednie realizacje',
    next: 'Następne realizacje',
    items: [
      { tag: 'Salon fryzjerski', name: 'Strefa Włosów Brzostek', text: 'Strona salonu z ofertą, cennikiem i numerami do obu fryzjerek.', url: 'https://czesuaww.github.io/strefa-wlosow/', color: '#c9a468', image: '/work/strefa-wlosow-komputer.webp', imageSmall: '/work/strefa-wlosow-komputer-960.webp', phone: '/work/strefa-wlosow-telefon-oferta.webp', phoneHero: '/work/strefa-wlosow-telefon.webp' },
      { tag: 'Projekt koncepcyjny · Warsztat', name: '[Nazwa realizacji]', text: '[Jedno zdanie o efekcie dla klienta]', url: '', color: '#8ecbff' },
      { tag: 'Projekt koncepcyjny · Noclegi', name: '[Nazwa realizacji]', text: '[Jedno zdanie o efekcie dla klienta]', url: '', color: '#6fe6bf' },
      { tag: 'Projekt koncepcyjny · Restauracja', name: '[Nazwa realizacji]', text: '[Jedno zdanie o efekcie dla klienta]', url: '', color: '#ff9560' },
      { tag: 'Projekt koncepcyjny · Gabinet', name: '[Nazwa realizacji]', text: '[Jedno zdanie o efekcie dla klienta]', url: '', color: '#b9b2ff' },
      { tag: 'Projekt koncepcyjny · Fotograf', name: '[Nazwa realizacji]', text: '[Jedno zdanie o efekcie dla klienta]', url: '', color: '#ffd057' },
    ] as WorkItem[],
  },
  pricing: {
    eyebrow: 'Cennik',
    title: 'Ile to kosztuje',
    plans: [
      { title: 'Wizytówka', price: 'od 1500 zł', features: ['1 strona', 'Mapa i kontakt', 'Wersja mobilna', '2 rundy poprawek'], featured: false },
      { title: 'Strona firmowa', price: 'od 3500 zł', features: ['Kilka podstron', 'Galeria', 'Formularz kontaktowy', 'Podstawy SEO', '2 rundy poprawek'], featured: true },
      { title: 'Inne rodzaje stron', price: 'do ustalenia', features: ['Sklep', 'Rezerwacje', 'Panel klienta', 'Inne pomysły'], featured: false },
    ],
    careTitle: 'Utrzymanie',
    careText:
      'Tydzień opieki po publikacji jest w cenie. Później stroną zajmujesz się samodzielnie, a pomoc zlecasz wtedy, gdy jej potrzebujesz. Każde zlecenie rozliczam osobno.',
    highlight: 'Cenę ustalam indywidualnie',
    note: 'Kwoty poniżej to ceny wyjściowe. Każda strona jest inna, więc dokładną cenę podaję po rozmowie. VAT-u nie doliczam: kwota z wyceny to kwota na fakturze.',
    cta: 'Zapytaj o wycenę',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Częste pytania',
    items: [
      { q: 'Ile kosztuje strona?', a: 'Wizytówka od 1500 zł, strona firmowa od 3500 zł. Dokładna cena zależy od zakresu i funkcji, a po krótkiej rozmowie przygotowuję darmową wycenę.' },
      { q: 'Ile trwa realizacja?', a: 'Zwykle 1–2 tygodnie. Termin zależy od zakresu i podaję go razem z wyceną.' },
      { q: 'Ile poprawek jest w cenie?', a: 'Dwie rundy, łącznie na projekt i gotową stronę. Runda to jedna lista ze wszystkim, co chcesz zmienić: teksty, zdjęcia, kolory, układ. Nowe podstrony, dodatkowe funkcje i nowy wygląd po akceptacji projektu wyceniam osobno.' },
      { q: 'Jak wygląda płatność?', a: 'Na start wpłacasz 30% zaliczki. Resztę płacisz, gdy zaakceptujesz gotową stronę, przed jej publikacją.' },
      { q: 'Kto utrzymuje stronę po publikacji?', a: 'Przez pierwszy tydzień opiekuję się stroną w ramach ceny. Później utrzymujesz ją samodzielnie, a zmiany i pomoc możesz zlecić mnie. Płacisz tylko za konkretne zlecenie.' },
      { q: 'Czy potrzebuję wiedzy technicznej?', a: 'Nie. Projekt, budowa i uruchomienie strony są po mojej stronie, a przy zakładaniu konta OVHcloud prowadzę Cię krok po kroku.' },
      { q: 'Czy mogę sam zmieniać teksty i zdjęcia?', a: 'Tak. Masz dostęp do plików strony i możesz zmieniać je w kodzie. Jeśli wolisz tego nie robić, zmiany zlecasz mnie i płacisz za konkretne zlecenie.' },
      { q: 'Do kogo należą domena i hosting?', a: 'Do Twojej firmy. Pomagam je wybrać i uruchomić, faktury przychodzą do Ciebie, a hasło znasz tylko Ty.' },
      { q: 'Wystawiasz fakturę?', a: 'Tak, każda usługa jest na fakturę.' },
    ],
  },
  contact: {
    eyebrow: 'Kontakt',
    title: 'Napisz lub zadzwoń',
    lead: 'Wystarczy kilka zdań o firmie i o tym, jakiej strony potrzebujesz. Odpowiadam w ciągu 24 godzin.',
    phoneDisplay: '692 346 042',
    form: {
      name: 'Imię',
      contact: 'E-mail lub telefon',
      industry: 'Branża',
      message: 'Wiadomość',
      consentBefore: 'Wyrażam zgodę na przetwarzanie moich danych osobowych w celu odpowiedzi na zapytanie. Szczegóły w ',
      consentLink: 'polityce prywatności',
      consentAfter: '.',
      submit: 'Wyślij',
      sending: 'Wysyłam…',
      success: 'Dziękuję, odpiszę w ciągu 24 godzin.',
      error: 'Nie udało się wysłać wiadomości. Spróbuj ponownie albo zadzwoń.',
      preview: 'Formularz będzie działał, gdy strona trafi pod docelowy adres. Na razie zadzwoń albo napisz na WhatsApp.',
    },
  },
  footer: {
    privacy: 'Polityka prywatności',
    taxId: 'NIP',
  },
  privacy: {
    title: 'Polityka prywatności',
    description: 'Polityka prywatności strony GS Design: jakie dane zbieram przez formularz kontaktowy i w jakim celu.',
    back: '← Wróć na stronę główną',
    sections: [
      { h: 'Administrator danych', p: 'Administratorem danych osobowych jest [Imię i nazwisko / nazwa firmy], [adres], NIP [NIP]. Kontakt: kontakt@gsdesign.pl.' },
      { h: 'Jakie dane zbieram i po co', p: 'Przez formularz kontaktowy zbieram imię, adres e-mail lub numer telefonu, branżę i treść wiadomości. Dane służą wyłącznie do odpowiedzi na zapytanie i przygotowania wyceny (art. 6 ust. 1 lit. a i b RODO).' },
      { h: 'Komu przekazuję dane', p: 'Wiadomości z formularza trafiają na moją skrzynkę e-mail w OVHcloud (OVH Sp. z o.o.), gdzie hostowana jest też strona. [Uzupełnij, jeśli korzystasz z innych dostawców.]' },
      { h: 'Jak długo przechowuję dane', p: 'Dane przechowuję przez czas potrzebny do obsługi zapytania, a po nawiązaniu współpracy przez okres wymagany przepisami. [Uzupełnij okres.]' },
      { h: 'Twoje prawa', p: 'Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia oraz cofnięcia zgody w dowolnym momencie. Możesz też wnieść skargę do Prezesa Urzędu Ochrony Danych Osobowych.' },
      { h: 'Pliki cookies', p: 'Strona nie używa plików cookies do śledzenia. Wybór motywu (jasny lub ciemny) zapisuje się wyłącznie w Twojej przeglądarce. [Uzupełnij, jeśli dodasz analitykę.]' },
    ],
  },
};

export type Dict = typeof pl;
