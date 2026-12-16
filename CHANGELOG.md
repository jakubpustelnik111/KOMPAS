# Historia zmian

## 2.1.0 – 17.12.2026
- Nowa opcja `martwe`: dodatkowe elementy, w które kliknięcie bez reakcji liczy się jako martwe kliknięcie.
- Nowa opcja `hashPomin`: kotwice, które nie są osobną stroną, np. okna `#wydarzenie/…`.
- Przystanek Duży Pokój przeszedł na wersję 2.1 (tryb biblioteki, własny baner zgody).

## 2.0.0 – 17.12.2026
- **Jedna linijka kodu:** baner zgody (PL/EN, kolor marki, tryb ciemny), pomiar i opcjonalnie Microsoft Clarity w jednym pliku.
- **Wielu klientów w jednej bazie:**
  - tabela `kompas_strony`;
  - zapis tylko z zarejestrowanej domeny;
  - raport z lejkiem klienta, powrotami, kampaniami i formularzami.
- **Formularze:**
  - każdy `<form>` jest mierzony automatycznie;
  - start formularza liczy się przy pisaniu i zaznaczaniu;
  - sukces rozpoznawany na trzy sposoby: `data-kompas-sukces`, zniknięcie formularza, strona „dziękujemy”;
  - błędy walidacji.
- **Wizyty i źródła:**
  - powracające wizyty: licznik na urządzeniu, bez identyfikatora;
  - źródła z gclid/fbclid;
  - WhatsApp i SMS.
- **Dla właściciela strony:**
  - wykluczenie własnych wizyt przez `?kompas=pomin`;
  - współpraca z cudzym banerem zgody przez `data-baner="nie"` i `Kompas.zgoda()`.
- **Clarity:** pobieranie danych dla wielu stron, z osobnym tokenem dla każdej.

## 1.0 – 13.12.2026
- Pierwsza wersja na przystanekduzypokoj.pl:
  - pomiar po zgodzie;
  - raport HTML co tydzień;
  - Clarity.
