# Kompas – notatka dla Claude

Czytasz to w nowym czacie, w którym Jakub chce pracować z Kompasem: przy ofercie, nowym kliencie, raporcie albo zmianach w kodzie. To wszystko, co musisz wiedzieć na start.

## Kim jest Jakub i czym jest Kompas
- **Jakub Pustelnik** buduje strony internetowe dla małych firm i jest DJ-em. Jego pierwsza strona to przystanekduzypokoj.pl, sala na imprezy w Poznaniu.
- **Kompas** to jego własne narzędzie, sprzedawane jako dodatek do strony. Pokazuje, jak odwiedzający naprawdę korzystają ze strony, i co tydzień daje właścicielowi firmy czytelny raport z listą poprawek.
- **Ty w tym układzie:**
  - Kompas zbiera dane;
  - ty je analizujesz i piszesz raporty;
  - prowadzisz instalację u nowych klientów;
  - rozwijasz kod.

## Jak działa (w skrócie)
1. **Na stronie klienta** jest jedna linijka: `dist/kompas.min.js` z CDN jsDelivr, z atrybutem `data-site="klucz"`.
2. **Skrypt pokazuje baner zgody.** Bez zgody nic nie wysyła. Po zgodzie zapisuje zdarzenia do Supabase (projekt `pdexenoprsleniazvxic`, region eu-west-1), do tabeli `ux_events`:
   - odsłony (ze źródłem, UTM i licznikiem wizyt);
   - przewinięcie i oglądane sekcje;
   - kliknięcia, cele i kontakt (telefon, e-mail, WhatsApp);
   - wściekłe i martwe kliknięcia;
   - formularze (start, pola wypełnione tak/nie, wysłanie, sukces);
   - błędy JS i czas aktywny.

   Nie zapisuje treści formularzy, IP ani identyfikatora osoby.
3. **Zapis:** baza przyjmuje zdarzenia tylko od aktywnej strony z tabeli `kompas_strony` i tylko z jej domeny (nagłówek Origin, funkcja `kompas_zapis_ok`). Czyta tylko administrator, czyli ty przez narzędzie Supabase.
4. **Clarity (opcja):** dane z Microsoft Clarity spływają raz na dobę do `clarity_dzien` przez Edge Function `clarity-pobierz` (pg_cron 4:07 UTC). Token każdego klienta jest w sekrecie `CLARITY_TOKEN_<SITE>`.
5. **Raport:** robisz go według `raport/raport-klienta.md`:
   - dane z `kompas_raport(site, od, do[, 'mobile'|'desktop'])`;
   - JSON w układzie `raport/przyklad-raportu.json`;
   - `python3 raport/raport_html.py` składa stronę;
   - publikujesz ją jako artefakt.

## Najważniejsze zapytania
```sql
select kompas_klienci(7);                                              -- klienci i ich ruch
select * from kompas_strony where site = '<site>';                     -- klient: domeny, marka, cel, lejek
select kompas_raport('<site>', now() - interval '7 days', now());      -- tydzień (pola: sesje, lejek, powroty, zrodla,
                                                                       -- kampanie, formularze, cele, sekcje, przewiniecie,
                                                                       -- wsciekle/martwe_klikniecia, bledy_js, czas_aktywny_s)
select kompas_sprzatanie();                                            -- raz w tygodniu: usuwa dane starsze niż 180 dni
```

## Zasady pracy z Jakubem
- **Po polsku, prostym językiem.** Raporty i wszystko, co dostaje Jakub albo klient, piszesz bez żargonu („wizyta”, nie „sesja”; „klikalność”, nie „CTR”).
- **Raport zawsze jako strona HTML z szablonu**, w kolorach klienta. Do tego notatka i krótka wiadomość w stałym wzorze (`raport/raport-klienta.md`, sekcja 4).
- **Szczerze, z liczbami.** Hipotezę nazywasz hipotezą. Przy małym ruchu piszesz, że to wskazówki.
- **Nie zapisuj niczego, co identyfikuje osobę.** Tokeny i hasła Jakub wpisuje sam w Supabase, nie przez czat.
- **Zmiany w bazie klienta** (np. usunięcie danych) robisz tylko na wyraźną prośbę.

## Typowe zadania
| Jakub pisze | Co robisz |
|---|---|
| „Dodaj klienta do Kompasu: nazwa, domena, cel” | `docs/nowy-klient.md`: wpis w `kompas_strony` z lejkiem i kolorami, linijka kodu, zaplanowane zadanie z raportem |
| „Zrób raport dla <klient>” | `raport/raport-klienta.md` |
| „Co mam napisać w ofercie / jak to opisać klientowi” | korzystaj z sekcji „Kompas w ofercie” poniżej |
| „Zmień coś w skrypcie” | `src/kompas.js` → `npm run build` → `npm test` (24 testy) → podbij wersję i `CHANGELOG.md` → commit; nowym klientom nowy adres z identyfikatorem commita |

## Kompas w ofercie (dla klienta, prostym językiem)
**Co klient dostaje:**
- Co tydzień raport: ile osób weszło na stronę i skąd, co oglądają, gdzie rezygnują w drodze do kontaktu lub zamówienia oraz 3–5 konkretnych poprawek z uzasadnieniem w liczbach.
- Raport jest czytelny dla właściciela firmy: działa na telefonie, w trybie ciemnym i po wydruku do PDF.

**Czym różni się od Google Analytics:**
- Pokazuje drogę do celu klienta krok po kroku, łącznie z formularzem.
- Liczy też przeszkody: kliknięcia w coś, co nie działa, i zniecierpliwienie.
- Nie ukrywa danych przy małym ruchu.
- Zamiast panelu do samodzielnej analizy klient dostaje gotowe wnioski.
- Dane zostają w Europie i nie trafiają do Google.

**Prywatność:**
- tylko za zgodą odwiedzającego;
- bez treści formularzy, IP i identyfikatorów;
- dane usuwane po 180 dniach;
- wzór wpisu do polityki prywatności i umowy powierzenia w `docs/`.

**Wdrożenie:** jedna linijka kodu, około 10 minut, działa na każdej stronie (HTML, WordPress, Webflow, Wix, Shopify). Pierwszy raport po 1–2 tygodniach.

**Uczciwe ograniczenia, o których mówimy klientowi:**
- dane są tylko od osób, które się zgodziły (zwykle około połowa);
- przy małym ruchu wnioski to wskazówki;
- treść banera i polityki zatwierdza klient (wzory to nie porada prawna).

**Cena:** ustala Jakub, nie podawaj jej sam. Możesz zaproponować modele, np. abonament miesięczny z raportem co tydzień albo pakiet przy budowie strony.

## Stan na 17.12.2026
- **Wersja 2.1.0.** Adres CDN jest w `docs/instalacja.md`, przypięty do commita, bo tagów nie da się wysłać z sesji Claude.
- **Klienci w bazie:** `przystanek` (Przystanek Duży Pokój, z Clarity) i `demo` (localhost, do testów).
- **Przystanek:**
  - działa na 2.1 w trybie biblioteki, z własnym banerem i własną kopią skryptu;
  - jego raport tygodniowy (poniedziałki 8:47) ma osobną instrukcję w repozytorium strony (`jakubpustelnik111/przystanek-website`, `narzedzia/kompas/raport-prompt.md`).
- **W projekcie claude.ai „Przystanek Duży Pokój”:** `claude/kompas-produkt.md` (historia decyzji) i `claude/kompas-analityka.md`.
