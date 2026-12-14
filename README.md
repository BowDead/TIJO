# Testowanie i jakość oprogramowania Bartłomiej Gwóźdź

## Autor

Bartłomiej Gwóźdź

## Temat Projektu

Analizator CV: Upload, parsowanie, anonimizacja i ocena ATS

## Opis projektu

## Uruchomienie projektu

Frontend: http://localhost:5173
Backend: http://localhost:3001

## Adresy frontendu i backendu

## Testy

## Dokumentacja API

## Przypadki testowe dla testera manualnego

| Pole                    | Wartość                                                                                                                                                                                                                                                                                                           |
| :---------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                  | TC001                                                                                                                                                                                                                                                                                                             |
| **Tytuł**               | Wgranie CV w formacie PDF przez "Wybierz plik"                                                                                                                                                                                                                                                                    |
| **Warunki początkowe**  | Otwarta strona główna; brak wgranego CV                                                                                                                                                                                                                                                                           |
| **Kroki testowe**       | 1. Kliknij "Wybierz plik".<br>2. Wybierz plik "cv-pelne.pdf" i zatwierdź.                                                                                                                                                                                                                                         |
| **Oczekiwany rezultat** | Na chwile pojawia się: "Odczytywanie "cv-pelne.pdf"". Potem w panelu bocznym widać kartę z nazwą pliku i opisem "PDF · 1 str. · … słów" wraz z przyciskiem: "Zmień plik". W części głównej pojawia się panel: "Ocena ATS", "Podgląd CV" i "Tekst po anonimizacji". Przycisk "Oceń dopasowanie" staje się aktywny. |

| Pole                    | Wartość                                                                                                                                                                                         |
| :---------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                  | TC002                                                                                                                                                                                           |
| **Tytuł**               | Wgranie CV w nieobsługiwanym formacie                                                                                                                                                           |
| **Warunki początkowe**  | Otwarta strona główna; brak wgranego CV                                                                                                                                                         |
| **Kroki testowe**       | 1. Kliknij "Wybierz plik".<br>2. Zmień filtr eksploratora na "wszystkie pliki"<br>3. Wybierz plik "notatka.txt"                                                                                 |
| **Oczekiwany rezultat** | Za każdym razem pod polem pojawia się komunikat o treści: "Nieobsługiwany format pliku. Wybierz PDF lub DOCX." . CV nie zostaje wczytane, nadal widać "Nie wgrano jeszcze CV" w panelu bocznym. |

## Technologie użyte w projekcie
