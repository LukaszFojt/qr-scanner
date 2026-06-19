## 4.6 Skaner kodów QR lub kodów kreskowych
```
Opis: Aplikacja uruchamia aparat i odczytuje kody pojawiające się w kadrze.

Dane z urządzenia: obraz z aparatu.

SDK Expo: expo-camera, opcjonalnie expo-sqlite do historii skanów.

Adresy URL:

SDK: https://docs.expo.dev/versions/latest/sdk/camera/
API / biblioteka: Expo Camera (wykrywanie kodów w podglądzie).

Zakres funkcjonalny:

- obsługa uprawnień do aparatu,
- podgląd z kamery,
- odczyt treści kodu,
- prezentacja wyniku i zabezpieczenie przed wielokrotnym odczytem tego samego kodu.
- Rozszerzenie: zapis historii zeskanowanych kodów.

Wskazówki:

warto użyć flagi stanu, np. scanned, aby po pierwszym odczycie zablokować kolejne,
po skanowaniu pokaż wynik i przycisk „skanuj ponownie”,
historię skanów można zapisywać lokalnie wraz z datą i typem kodu.
```

---

### Opis celu aplikacji:

Celem aplikacji było stworzenie mobilnego skanera kodów QR oraz kodów kreskowych w React Native Expo.
Jest to prosta apka do szybkiego odczytywania informacji z kodów, po czym otwieranie ich w przeglądarce do wglądu.

Aplikacja umożliwia:
- zapytanie o uprawnienia do użycia aparatu, po czym uruchomienie aparatu i skanowanie kodów
- wyświetlanie odczytanej zawartości na ekranie aplikacji
- kopiowanie kodu
- otwieranie kodu w przeglądarce internetowej google
- zapis historii zeskanowanych kodów
- usuwanie zapisanych kodów

---

### Opis wykorzystanych danych z urządzenia:

Aplikacja wykorzystuje aparat telefonu jako źródło danych, oczywiście po uprzedniejszym wyrażeniu zgody przez użytkownika.
Pobiera obraz z aparatu, wykrywa kody i odczytuje zapisane dane.
Obsługiwane formaty to:
- QR Code
- EAN-13
- Code 128

---

### Opis wykorzystanych bibliotek i API:

1. Wykorzystana została biblioteka Expo Camera do obsługi aparatu telefonu, wyświetlania podglądu kamery i wykrywania kodów.
Biblioteka odpowiada za komunikację z natywną funkcją aparatu telefonu.

2. Wykorzystana została też biblioteka Async Storage do lokalnego zapisu historii zeskanowanych kodów.
Przechowuje dane w formacie:
```
[
  {
    "id": "",
    "value": "",
    "date": ""
  }
]
```

3. Wykorzystano także bibliotekę Expo Clipboard, aby dodać funkcję kopiowania tekstu do schowka.

4. React Native Linking wykorzystano do otwierania strony w przeglądarce google, aby umożliwić użytkownikowi sprawdzenie kodu.

---

### Opis przepływu danych w aplikacji:

1. Uruchomienie aplikacji
2. Ekran startowy aplikacji
3. Przycisk "Rozpocznij skanowanie"
4. Sprawdzanie uprawnień dostępu do aparatu
5. Podgląd kamery
6. Wykrywanie kodu
7. Odczyt wartości kodu
8. Wyświetlenie kodu i zapis w historii
9. Przyciski akcji użytkownika (Kopiuj, Otwórz, Skanuj)

### Lista ograniczeń i problemów napotkanych podczas realizacji:

1. Ograniczenia:
- Aplikacja wymaga dostępu do aparatu. Bez wyrażenia zgody użytkownik dostanie informację o braku dostępu.
- Brak własnej bazy produktów po kodach. Wykorzystuje po prostu przeglądarkę do odczytu kodów.
- Obsługa tylko dodanych wcześniej formatów kodów, a nie wszystkich możliwych.

2. Napotkane problemy:
- Początkowo od razu po zeskanowaniu otwierało link, ograniczono to aby to użytkownik miał przyciski akcji i co dalej chce zrobić
- Zwykły stan React nie zapisywał na stałe historii, więc zastosowano Asyns Storage