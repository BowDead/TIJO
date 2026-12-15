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
| **Warunki początkowe**  | Otwarta strona główna; brak wgranego CV, przygotowany plik: "cv-pelne.pdf".                                                                                                                                                                                                                                       |
| **Kroki testowe**       | 1. Kliknij "Wybierz plik".<br>2. Wybierz plik "cv-pelne.pdf" i zatwierdź.                                                                                                                                                                                                                                         |
| **Oczekiwany rezultat** | Na chwile pojawia się: "Odczytywanie "cv-pelne.pdf"". Potem w panelu bocznym widać kartę z nazwą pliku i opisem "PDF · 1 str. · … słów" wraz z przyciskiem: "Zmień plik". W części głównej pojawia się panel: "Ocena ATS", "Podgląd CV" i "Tekst po anonimizacji". Przycisk "Oceń dopasowanie" staje się aktywny. |

| Pole                    | Wartość                                                                                                                                                                         |
| :---------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **ID**                  | TC002                                                                                                                                                                           |
| **Tytuł**               | Wgranie CV w nieobsługiwanym formacie                                                                                                                                           |
| **Warunki początkowe**  | Otwarta strona główna; brak wgranego CV, przygotowany plik: "notatka.txt".                                                                                                      |
| **Kroki testowe**       | 1. Kliknij "Wybierz plik".<br>2. Zmień filtr eksploratora na "wszystkie pliki"<br>3. Wybierz plik "notatka.txt"                                                                 |
| **Oczekiwany rezultat** | Pod polem pojawia się komunikat o treści: "Nieobsługiwany format pliku. Wybierz PDF lub DOCX." . CV nie zostaje wczytane, nadal widać "Nie wgrano jeszcze CV" w panelu bocznym. |

| Pole                    | Wartość                                                                                                                                                                                                              |
| :---------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                  | TC003                                                                                                                                                                                                                |
| **Tytuł**               | Ręczne ukrycie wybranego fragmentu                                                                                                                                                                                   |
| **Warunki początkowe**  | Przygotowany plik: "cv-pelne.docx".                                                                                                                                                                                  |
| **Kroki testowe**       | 1. Wciśnij przycisk: "Wybierz plik".<br>2. Wybierz z eksploratora plik: "cv-pelne.docx".<br>3. Przejdź do zakładki: "Anonimizacja".<br>4. Zaznacz fragment: "Firma XYZ"<br>5. Kliknij przycisk: "Ukryj zaznaczenie". |
| **Oczekiwany rezultat** | Napis "Firma XYZ" zastaje zamieniona na tekst: [UKRYTE], na górze sekcji pojawia się znacznik: "ukryte ręcznie 1", zaznaczenie zostaje odznaczone.                                                                   |

| Pole                    | Wartość                                                                                                                                                                                                                                                   |
| :---------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                  | TC004                                                                                                                                                                                                                                                     |
| **Tytuł**               | Ręczne ukrycie wszystkich wystąpień zaznaczonej frazy.                                                                                                                                                                                                    |
| **Warunki początkowe**  | Przygotowany plik: "cv-pelne.docx".                                                                                                                                                                                                                       |
| **Kroki testowe**       | 1. Wciśnij przycisk: "Wybierz plik".<br>2. Wybierz z eksploratora plik: "cv-pelne.docx".<br>3. Przejdź do zakładki: "Anonimizacja".<br>4. Zaznacz fragment: "Firma" w linii "Frontend Developer, Firma XYZ...".<br>5. Kliknij przycisk: "Ukryj wszędzie". |
| **Oczekiwany rezultat** | Wszystkie wystąpienia słowa: "Firma" (2) zastają zamienione przez tekst: [UKRYTE], na górze sekcji pojawia się znacznik: "ukryte ręcznie 2", zaznaczenie zostaje odznaczone.                                                                              |

| Pole                    | Wartość                                                                                                                                                                                                   |
| :---------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                  | TC005                                                                                                                                                                                                     |
| **Tytuł**               | Pobranie zanonimizowanego CV jako plik .md                                                                                                                                                                |
| **Warunki początkowe**  | Przygotowany plik: "cv-pelne.docx".                                                                                                                                                                       |
| **Kroki testowe**       | 1. Wciśnij przycisk: "Wybierz plik".<br>2. Wybierz z eksploratora plik: "cv-pelne.docx".<br>3. Przejdź do zakładki: "Anonimizacja".<br>4. Kliknij przycisk: "Pobierz .md" i zapisz plik na dysku.         |
| **Oczekiwany rezultat** | Plik markdown zostaje pobrany, a po otwarciu w środku pliku znajduje się ta sama treść ktora była widoczna w panelu: "Tekst do anonimizacji" włącznie z odpowiednimi etykietami zamiast danych osobowych. |

| Pole                    | Wartość                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| :---------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                  | TC006                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| **Tytuł**               | Działanie oceny ATS dla dobrego CV                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Warunki początkowe**  | Przygotowany plik: "cv-pelne.pdf".                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Kroki testowe**       | 1. Wciśnij przycisk: "Wybierz plik"<br>2. Wybierz z eksploratora plik: "cv-pelne.pdf"<br>3. Przejdź do zakładki: "Ocena ATS".                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **Oczekiwany rezultat** | Wynik w kółku wynosi 93/100, nagłówek: "Bardzo dobre CV", pod nim: "Ogólna ocena zgodności CV z systemami ATS.". Kryteria powinny wynosić odpowiednio: Dane kontaktowe 15/15, Sekcje 25/25, Umiejętności 20/20, Mierzalne osiągnięcia 10/10, Czasowniki działania 10/10, Długość 3/10. W co poprawić znajduje się informacja między innymi: "CV jest krótkie - rozwiń opis doświadczenia i projektów.". W rozpoznanych umiejętnościach znajdują się: JavaScript, TypeScript, SQL, React, Node.js, Express, REST API, PostgreSQL, Git, Docker i Jest |

| Pole                    | Wartość                                                                                                                                                                                                                                                                                                                         |
| :---------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **ID**                  | TC007                                                                                                                                                                                                                                                                                                                           |
| **Tytuł**               | Dopasowanie CV do ogłoszenia                                                                                                                                                                                                                                                                                                    |
| **Warunki początkowe**  | Przygotowany plik: "cv-pelne.pdf".                                                                                                                                                                                                                                                                                              |
| **Kroki testowe**       | 1. Wciśnij przycisk: "Wybierz plik"<br>2. Wybierz z eksploratora plik: "cv-pelne.pdf"<br>3. W panelu bocznym w sekcji: "Ogłoszenie (opcjonalne)" wstaw tekst:<br>`Szukamy Frontend Developera: React, TypeScript, Docker, Kubernetes, AWS.`<br>4. Naciśnij przycik: "Oceń dopasowanie".<br>5. Przejdź do zakładki: "Ocena ATS". |
| **Oczekiwany rezultat** | Wynik w kółku spada do 83/100, nagłówek: "Bardzo dobre CV", Pojawia się pod oceną sekcja: "Dopasowanie do ogłoszenia". Pod frazą: "Masz w CV" znajdują się: React, TypeScript, Docker. Pod frazą: "Brakuje w CV" znajdują się: Kubernetes, AWS.                                                                                 |

| Pole                    | Wartość                                                                                                                                                                                                                                                                                      |
| :---------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                  | TC008                                                                                                                                                                                                                                                                                        |
| **Tytuł**               | Zmiana wgranego pliku                                                                                                                                                                                                                                                                        |
| **Warunki początkowe**  | Przygotowane pliki: "cv-pelne.docx" i "cv-slabe.docx".                                                                                                                                                                                                                                       |
| **Kroki testowe**       | 1. Wciśnij przycisk: "Wybierz plik".<br>2. Wybierz z eksploratora plik: "cv-pelne.docx"<br>3. Wciśnij przycisk "Zmień plik"<br>4. Ponownie wciśnij przycisk: "Wybierz plik"<br>5. Wybierz z eksploratora plik: "cv-slabe.docx"                                                               |
| **Oczekiwany rezultat** | Po kroku 3. wraca domyślny widok aplikacji wraz z przyciskiem: "Wybierz plik". Po prawej stronie widnieje napis: "Nie wgrano jeszcze CV", a przycisk "Oceń dopasowanie" ponownie jest nieaktywny. Po kroku 5. wszystkie panele pokazują dane nowego pliku, brak danych z poprzedniego pliku. |

| Pole                    | Wartość                                                                                                                                                                                                                                                                                        |
| :---------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                  | TC009                                                                                                                                                                                                                                                                                          |
| **Tytuł**               | Przywrócenie automatycznej anonimizacji                                                                                                                                                                                                                                                        |
| **Warunki początkowe**  | Przygotowany plik: "cv-pelne.pdf".                                                                                                                                                                                                                                                             |
| **Kroki testowe**       | 1. Wciśnij przycisk: "Wybierz plik".<br>2. Wybierz z eksploratora plik: "cv-pelne.pdf".<br>3. Przejdź do zakładki: "Anonimizacja".<br>4. Zaznacz literę: "W" w słowie wykształcenie.<br>5. Kliknij przycisk: "Ukryj wszędzie".<br>6. Kliknij przycisk: "Przywróć" w prawym górnym rogu panelu. |
| **Oczekiwany rezultat** | Ręcznie ukryte fragmenty o treści "[Ukryte]" zostają usunięte, w ich miejscu ponownie występuje poprawny tekst. Przycisk: "Przywróć" przestaje być widoczny. Znacznik: "Ukryte ręcznie" przestaje istnieć.                                                                                     |

| Pole                    | Wartość                                  |
| :---------------------- | :--------------------------------------- |
| **ID**                  | TC010                                    |
| **Tytuł**               |                                          |
| **Warunki początkowe**  |                                          |
| **Kroki testowe**       | 1. Wciśnij przycisk: "Wybierz plik".<br> |
| **Oczekiwany rezultat** |                                          |

## Technologie użyte w projekcie
