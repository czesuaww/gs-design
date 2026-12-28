# GS Design · Grzegorz Szwed

Jednostronicowe portfolio w Astro + Tailwind CSS. Wersje `/pl/` (domyślna) i `/en/`, motyw ciemny i jasny. Formularz kontaktowy wysyła pocztę przez SMTP skrzynki w OVHcloud (PHP + PHPMailer), więc strona jest przeznaczona na hosting OVH z PHP.

## Uruchomienie lokalnie

Wymaga Node 22+.

```bash
npm install
npm run dev
```

Serwer deweloperski nie wykonuje PHP, więc formularz lokalnie pokaże komunikat o błędzie. Wysyłkę testuje się na hostingu.

Build produkcyjny trafia do `dist/`:

```bash
npm run build
```

## Gdzie co zmienić

| Co | Plik |
| --- | --- |
| Teksty PL / EN (także miejsca `[ ]`) | `src/i18n/pl.ts`, `src/i18n/en.ts` |
| Telefon, e-mail, social media, NIP | `src/config.ts` |
| Domena (canonical, sitemap, hreflang) | `astro.config.mjs` → `site`, oraz `public/robots.txt` |
| Kolory obu motywów | `src/styles/tokens.css` (`:root` i `:root[data-theme='light']`) |
| Wygląd przycisków, kart, menu | `src/styles/components.css` |
| Animacje | `src/styles/motion.css` (makieta na górze strony: `stage.css`, ilustracje usług: `vignettes.css`) |
| Układ sekcji | `src/components/` – jeden plik na sekcję, kolejność w `Home.astro` |
| Realizacje | `src/i18n/pl.ts` i `en.ts` → `work.items` (opis pól poniżej) |
| Obrazek do udostępnień (1200×630) | `public/og.png` |
| Logo na stronie | `src/components/Logo.astro`, ikona karty: `public/favicon.svg` |
| Pliki logo na Facebooka, Instagram i dokumenty | `logo/` (nie trafiają na serwer) |
| Wzory umów z klientem i instrukcja | `umowa/` (tylko na dysku, poza repozytorium i serwerem) |
| Dane SMTP formularza | `gs-private/config.php` (poza repozytorium) |

### Jak dodać realizację

W `work.items` każda pozycja ma pola:

- `url` – adres strony. **Dopóki jest pusty (`''`), realizacja nie pokazuje się na stronie.**
- `color` – kolor tła karty,
- `image` – zrzut z komputera w `public/work/` (1600×900, WebP). Bez tego pola karta pokazuje rysunek,
- `phone` – zrzut z telefonu (620×979, WebP).

Jedna gotowa realizacja zajmuje całą szerokość, od dwóch włącza się przewijana karuzela. Pierwsza pozycja z listy jest też w animacji na górze strony i dlatego ma dodatkowo `imageSmall` (960×540) i `phoneHero` (480×758).

Do uzupełnienia przed startem: teksty w `[ ]` w polityce prywatności, `[NIP]` i dane SMTP. Pięć pustych realizacji w `work.items` jest ukrytych, dopóki nie dostaną adresu.

## Formularz kontaktowy (SMTP w OVH)

Formularz wysyła dane do `public/contact.php`. Skrypt sprawdza pola, pułapkę na boty (ukryte pole `_gotcha`) i zgodę RODO, a potem wysyła wiadomość przez SMTP ze skrzynki `kontakt@gsdesign.pl`.

Hasło do skrzynki nie leży w katalogu publicznym. Skrypt szuka konfiguracji w katalogu `gs-private/` **obok** `www/`:

```
/ (katalog domowy FTP)
├── gs-private/
│   ├── config.php
│   └── vendor/          ← PHPMailer
└── www/                 ← zawartość dist/
    ├── contact.php
    ├── pl/  en/  _astro/ …
```

Jeśli hosting nie pozwala na katalog poza `www/`, wgraj `gs-private/` do środka `www/` – skrypt go tam znajdzie, a `.htaccess` blokuje dostęp z przeglądarki.

### Gdzie znaleźć dane SMTP w panelu OVH

1. Zaloguj się na <https://www.ovh.com/manager/> i wejdź w **Web Cloud → Emails → MX Plan**, a potem wybierz swoją usługę (domenę).
2. Zakładka **Konto e-mail** pokazuje listę skrzynek. Jeśli `kontakt@gsdesign.pl` jeszcze nie istnieje, załóż ją przyciskiem **Dodaj konto** – hasło ustawiasz właśnie tutaj.
3. Parametry serwera są stałe dla MX Plan ([dokumentacja OVHcloud](https://docs.ovhcloud.com/pl/guides/web-cloud/email-and-collaborative-solutions/mx-plan/email-generalities), sekcja „Parametry przesyłania SMTP”):

| Parametr | Wartość |
| --- | --- |
| Serwer SMTP | `smtp.mail.ovh.net` (zamiennie `ssl0.ovh.net`) |
| Port | `465` |
| Szyfrowanie | SSL/TLS |
| Login | pełny adres skrzynki, np. `kontakt@gsdesign.pl` |
| Hasło | hasło tej skrzynki |

### Gdzie je wpisać

```bash
cd gs-private
composer install
cp config.example.php config.php
```

W `gs-private/config.php` podmień `[SMTP_LOGIN]` na pełny adres skrzynki i `[SMTP_HASLO]` na jej hasło. Pole `to` to adres, na który mają przychodzić zapytania. Plik `config.php` jest w `.gitignore` – nie trafia do repozytorium.

## Podgląd na GitHub Pages

Każdy push na `main` buduje stronę i publikuje ją pod <https://czesuaww.github.io/gs-design/> (`.github/workflows/pages.yml`). Od wersji na OVH różni się tym, że:

- stoi w podkatalogu `/gs-design`, dlatego ścieżki do stron i plików w komponentach przechodzą przez `withBase()` z `src/paths.ts`,
- zamiast formularza pokazuje telefon i WhatsApp, bo Pages nie wykonuje PHP,
- ma `noindex`, żeby nie konkurowała w Google z właściwą stroną.

Ten sam build lokalnie: `GITHUB_PAGES=true npm run build`. Na OVH wgrywaj zawsze zwykły `npm run build`.

## Wdrożenie na hosting OVH

1. Zbuduj stronę: `npm run build`.
2. Połącz się z hostingiem przez FTP/SFTP (dane: panel OVH → **Web Cloud → Hosting → Twój hosting → FTP-SSH**).
3. Wgraj **zawartość** katalogu `dist/` do `www/` (razem z ukrytym plikiem `.htaccess`).
4. Wgraj katalog `gs-private/` (z `config.php` i `vendor/`) obok `www/`.
5. W panelu hostingu, w zakładce **Multisite**, włącz certyfikat SSL dla domeny.
6. Wejdź na stronę, wyślij testową wiadomość z formularza i sprawdź, czy doszła na skrzynkę.

Jeśli formularz pokazuje błąd, przyczynę znajdziesz w logach hostingu (panel OVH → Hosting → **Statystyki i logi**): skrypt zapisuje tam komunikat PHPMailera.

Wejście na `/` przekierowuje na `/pl/` (reguła w `public/.htaccess`).

### Po starcie

- Sprawdź wynik na <https://pagespeed.web.dev>.
- Dodaj `https://twoja-domena/sitemap-index.xml` w Google Search Console.
- Jeśli domena jest inna niż `gsdesign.pl`, popraw `site` w `astro.config.mjs` i adres sitemapy w `public/robots.txt`, zbuduj i wgraj ponownie.
