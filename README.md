# Kompas

**Kompas pokazuje, jak ludzie naprawdę korzystają ze strony, i co tydzień zamienia to w czytelny raport z listą poprawek.**

Narzędzie Jakuba Pustelnika, dodatek do stron, które robi dla klientów.

- **Instalacja:** jedna linijka kodu na stronie klienta.
- **Zgoda:** baner zgody jest w środku. Bez zgody nic nie jest wysyłane.
- **Dane:** trafiają do jednej, centralnej bazy (Supabase, UE – Irlandia).
- **Raport:** Claude przygotowuje go w kolorach klienta, prostym językiem.

Działa na: Przystanek Duży Pokój (przystanekduzypokoj.pl) od 13.12.2026.

## Co mierzy

| Obszar | Co widać w raporcie |
|---|---|
| Ruch | wizyty, telefon / tablet / komputer, nowe i powracające wizyty |
| Źródła | Google, Facebook, Instagram, kampanie z linków UTM, reklamy (gclid / fbclid) |
| Droga do celu | lejek ustawiony dla klienta, np. wejście → Kontakt → start formularza → wysłane |
| Formularze | kto zaczyna, kto wysyła, które pola wypełnia, a które pomija (bez treści) |
| Treść | jak daleko ludzie przewijają, które sekcje oglądają i jak długo |
| Przeszkody | wściekłe kliknięcia, klikanie w coś, co nie działa, błędy strony |
| Kontakt i cele | kliknięcia w telefon, e-mail, WhatsApp i przyciski oznaczone `data-kompas-cel` |
| Microsoft Clarity (opcja) | szybkie powroty, martwe kliknięcia, nagrania i mapy kliknięć w panelu Clarity |

**Prywatność:**
- nie zapisujemy treści wpisywanej w formularze, adresu IP ani identyfikatora osoby;
- losowy identyfikator wizyty żyje tylko do zamknięcia karty;
- dane są usuwane po 180 dniach.

## Instalacja u klienta

```html
<script src="https://cdn.jsdelivr.net/gh/jakubpustelnik111/KOMPAS@1c38600a6d02c6c1399a3a25b14c3fd0e6d14f9f/dist/kompas.min.js"
        data-site="klucz-klienta" data-polityka="/polityka-prywatnosci#analityka" defer></script>
```
Szczegóły: [`docs/instalacja.md`](docs/instalacja.md). Nowy klient krok po kroku: [`docs/nowy-klient.md`](docs/nowy-klient.md).

## Jak to działa

```
strona klienta ──(po zgodzie)──> dist/kompas.min.js ──POST──> Supabase: ux_events
                                                                 │ zapis tylko dla aktywnej strony z kompas_strony
                                                                 │ i tylko z jej domeny (nagłówek Origin)
Microsoft Clarity ──(raz na dobę, clarity/clarity-pobierz.ts)──> clarity_dzien
                                                                 │
Claude (co tydzień / na żądanie) ── kompas_raport() ──> raport HTML (raport/) w kolorach klienta
```

- **Zapis:** klucz publiczny w skrypcie pozwala tylko dopisywać zdarzenia, i tylko z domeny klienta.
- **Odczyt:** czyta wyłącznie administrator bazy.
- **Klienci:** tabela `kompas_strony` przechowuje klucz, domeny, kolory do raportu, cel i kroki lejka.

## Struktura

| Folder | Zawartość |
|---|---|
| `dist/` | `kompas.min.js` – plik, który ładują strony klientów (ok. 6,3 KB po kompresji) |
| `src/` | `kompas.js` – kod źródłowy z opisem wszystkich opcji |
| `baza/` | `01-zdarzenia.sql` (tabela zdarzeń, sprzątanie) i `02-wielu-klientow.sql` (klienci, blokada domen, raport) |
| `clarity/` | pobieranie danych z Microsoft Clarity dla wszystkich klientów (Edge Function + harmonogram) |
| `raport/` | szablon raportu HTML, skrypt składający, przykład danych, instrukcja raportu dla Claude |
| `docs/` | instalacja, nowy klient, wzór polityki prywatności, wzór umowy powierzenia |
| `demo/` | strona przykładowa „Pracownia Stolarska Demo” (zmyślona firma) |
| `test/` | test w Chrome (Playwright): baner, brak wysyłki bez zgody, pomiar, formularze, powroty |
| `CLAUDE.md` | jak Claude ma pracować z Kompasem w każdym czacie |

## Praca nad kodem

```bash
npm install          # terser
npm run build        # src/kompas.js → dist/kompas.min.js (wersja z package.json)
npm test             # wymaga: pip install playwright && playwright install chromium
```

**Nowa wersja:**
1. Podbij wersję w `package.json` i w `src/kompas.js` (`wersja:`).
2. `npm run build`, `npm test`.
3. Commit i push.
4. Nowym klientom podawaj adres z nowym identyfikatorem commita. Istniejący zostają na swojej wersji, dopóki jej nie zmienisz.

Tag (np. `v2.1.0` w GitHub Releases) daje czytelniejszy adres `@v2.1.0`.

Historia: [`CHANGELOG.md`](CHANGELOG.md).

---
© 2026 Jakub Pustelnik. Wszelkie prawa zastrzeżone. Kod jest publiczny tylko po to, żeby strony klientów mogły ładować skrypt; nie jest udostępniony na licencji open source.
