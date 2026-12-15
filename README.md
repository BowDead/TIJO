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

| Pole                    | Wartość                                                                                                                                                                         |
| :---------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **ID**                  | TC002                                                                                                                                                                           |
| **Tytuł**               | Wgranie CV w nieobsługiwanym formacie                                                                                                                                           |
| **Warunki początkowe**  | Otwarta strona główna; brak wgranego CV                                                                                                                                         |
| **Kroki testowe**       | 1. Kliknij "Wybierz plik".<br>2. Zmień filtr eksploratora na "wszystkie pliki"<br>3. Wybierz plik "notatka.txt"                                                                 |
| **Oczekiwany rezultat** | Pod polem pojawia się komunikat o treści: "Nieobsługiwany format pliku. Wybierz PDF lub DOCX." . CV nie zostaje wczytane, nadal widać "Nie wgrano jeszcze CV" w panelu bocznym. |

| Pole                    | Wartość                                                                                                                                            |
| :---------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                  | TC003                                                                                                                                              |
| **Tytuł**               | Ręczne ukrycie wybranego fragmentu                                                                                                                 |
| **Warunki początkowe**  | Wgrane "cv-pelne.docx", Fokus na elemecie: "Tekst do anonimizacji"                                                                                 |
| **Kroki testowe**       | 1. Zaznacz fragment: "Firma XYZ"<br>2. Kliknij przycisk: "Ukryj zaznaczenie".                                                                      |
| **Oczekiwany rezultat** | Napis "Firma XYZ" zastaje zamieniona na tekst: [UKRYTE], na górze sekcji pojawia się znacznik: "ukryte ręcznie 1", zaznaczenie zostaje odznaczone. |

| Pole                    | Wartość                                                                                                                                                                      |
| :---------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                  | TC004                                                                                                                                                                        |
| **Tytuł**               | Ręczne ukrycie wszystkich wystąpień zaznaczonej frazy.                                                                                                                       |
| **Warunki początkowe**  | Wgrane "cv-pelne.docx", Fokus na elemecie: "Tekst do anonimizacji"                                                                                                           |
| **Kroki testowe**       | 1. Zaznacz fragment: "Firma" w linii "Frontend Developer, Firma XYZ...".<br>2. Kliknij przycisk: "Ukryj wszędzie".                                                           |
| **Oczekiwany rezultat** | Wszystkie wystąpienia słowa: "Firma" (2) zastają zamienione przez tekst: [UKRYTE], na górze sekcji pojawia się znacznik: "ukryte ręcznie 2", zaznaczenie zostaje odznaczone. |

| Pole                    | Wartość                                                                                                                                                                                                   |
| :---------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                  | TC005                                                                                                                                                                                                     |
| **Tytuł**               | Pobranie zanonimizowanego CV jako plik .md                                                                                                                                                                |
| **Warunki początkowe**  | Wgrane "cv-pelne.docx", Fokus na elemecie: "Tekst do anonimizacji"                                                                                                                                        |
| **Kroki testowe**       | 1. W panelu: "Tekst do anonimizacji" kliknij przycisk: "Pobierz .md". <br>2. Otwórz pobrany plik.                                                                                                         |
| **Oczekiwany rezultat** | Plik markdown zostaje pobrany, a po otwarciu w środku pliku znajduje się ta sama treść ktora była widoczna w panelu: "Tekst do anonimizacji" włącznie z odpowiednimi etykietami zamiast danych osobowych. |

| Pole                    | Wartość                                                                                                                                                                                                   |
| :---------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                  | TC005                                                                                                                                                                                                     |
| **Tytuł**               | Pobranie zanonimizowanego CV jako plik .md                                                                                                                                                                |
| **Warunki początkowe**  | Wgrane "cv-pelne.docx", Fokus na elemecie: "Tekst do anonimizacji"                                                                                                                                        |
| **Kroki testowe**       | 1. W panelu: "Tekst do anonimizacji" kliknij przycisk: "Pobierz .md". <br>2. Otwórz pobrany plik.                                                                                                         |
| **Oczekiwany rezultat** | Plik markdown zostaje pobrany, a po otwarciu w środku pliku znajduje się ta sama treść ktora była widoczna w panelu: "Tekst do anonimizacji" włącznie z odpowiednimi etykietami zamiast danych osobowych. |

| Pole                    | Wartość                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| :---------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                  | TC006                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| **Tytuł**               | Działanie oceny ATS dla dobrego CV                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Warunki początkowe**  | Przygotowany plik: "cv-pelne.docx".                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **Kroki testowe**       | 1. Wciśnij przycisk: "Wybierz plik"<br>2. Wybierz z eksploratora plik: "cv-pelne.docx"<br>3. Przejdź do zakładki: "Ocena ATS".                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Oczekiwany rezultat** | Wynik w kółku wynosi 93/100, nagłówek: "Bardzo dobre CV", pod nim: "Ogólna ocena zgodności CV z systemami ATS.". Kryteria powinny wynosić odpowiednio: Dane kontaktowe 15/15, Sekcje 25/25, Umiejętności 20/20, Mierzalne osiągnięcia 10/10, Czasowniki działania 10/10, Długość 3/10. W co poprawić znajduje się informacja między innymi: "CV jest krótkie - rozwiń opis doświadczenia i projektów.". W rozpoznanych umiejętnościach znajdują się: JavaScript, TypeScript, SQL, React, Node.js, Express, REST API, PostgreSQL, Git, Docker i Jest |

## Technologie użyte w projekcie
