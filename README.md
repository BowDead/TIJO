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

### Testy jednostkowe (Unit Tests)

1. [Zamiana numeru PESEL na etykietę `[PESEL]`](backend/tests/unit/anonymizer.test.js#L8-L20)

2. [Zamiana numeru telefonu z prefiksem `+48` na etykietę `[TELEFON]`](backend/tests/unit/anonymizer.test.js#L22-L34)

3. [Rozróżnianie i anonimizacja linków GitHub oraz LinkedIn](backend/tests/unit/anonymizer.test.js#L36-L57)

4. [Ocena długości CV przy zbyt małej liczbie słów (3 pkt)](backend/tests/unit/ats-criteria.test.js#L12-L21)

5. [Ocena długości CV w idealnym zakresie liczby słów (10 pkt)](backend/tests/unit/ats-criteria.test.js#L22-L31)

6. [Ocena długości CV przy zbyt dużej liczbie słów (3 pkt)](backend/tests/unit/ats-criteria.test.js#L32-L41)

7. [Zwrócenie wyniku ogólnego przy braku oceny dopasowania słów kluczowych](backend/tests/unit/ats-score.test.js#L13-L22)

8. [Błąd `INVALID_INPUT`, gdy opis ogłoszenia jest liczbą](backend/tests/unit/ats-score.test.js#L26-L36)

9. [Błąd `JOB_DESCRIPTION_TOO_LONG` dla ogłoszenia dłuższego niż 20 000 znaków](backend/tests/unit/ats-score.test.js#L38-L53)

10. [Rozpoznanie pliku `.PDF` z poprawną sygnaturą PDF](backend/tests/unit/file-type.test.js#L11-L20)

11. [Błąd `FILE_NOT_PDF` dla pliku `.pdf` bez sygnatury PDF](backend/tests/unit/file-type.test.js#L22-L32)

12. [Błąd `FILE_UNSUPPORTED` dla pliku `.txt`](backend/tests/unit/file-type.test.js#L34-L44)

13. [Wykrycie `JavaScript` bez osobnego wykrywania `Java`](backend/tests/unit/skills.test.js#L10-L19)

14. [Wykrycie umiejętności `TypeScript` z poprawną wielkością liter](backend/tests/unit/skills.test.js#L21-L30)

15. [Wykrywanie sekcji CV wyłącznie na podstawie nagłówków](backend/tests/unit/skills.test.js#L33-L48)

### Testy integracyjne

1. [`POST /api/cv/anonymize` – anonimizacja imienia, nazwiska i adresu e-mail (200)](backend/tests/integration/anonymize.test.js#L9-L23)

2. [`POST /api/cv/anonymize` – błąd 400 `CV_TEXT_MISSING` przy braku pola `text`](backend/tests/integration/anonymize.test.js#L25-L35)

3. [`POST /api/cv/anonymize` – błąd 413 `CV_TEXT_TOO_LONG` dla tekstu powyżej 50 000 znaków](backend/tests/integration/anonymize.test.js#L37-L47)

4. [`POST /api/cv/anonymize` – błąd 400 `INVALID_INPUT` dla niepoprawnego JSON](backend/tests/integration/anonymize.test.js#L49-L62)

5. [`POST /api/cv/anonymize` – błąd 413 `PAYLOAD_TOO_LARGE` dla żądania powyżej 1 MB](backend/tests/integration/anonymize.test.js#L64-L74)

6. [`POST /api/cv/ats-score` – obliczenie oceny ogólnej ATS dla 7 kryteriów bez ogłoszenia (200)](backend/tests/integration/ats-score.test.js#L9-L35)

7. [`POST /api/cv/ats-score` – połączenie oceny ogólnej i dopasowania słów kluczowych 70/30 (200)](backend/tests/integration/ats-score.test.js#L37-L56)

8. [`POST /api/cv/ats-score` – błąd 413 `JOB_DESCRIPTION_TOO_LONG` dla ogłoszenia powyżej 20 000 znaków](backend/tests/integration/ats-score.test.js#L58-L71)

9. [`POST /api/cv/ats-score` – pominięcie dopasowania słów kluczowych dla ogłoszenia z samymi spacjami (200)](backend/tests/integration/ats-score.test.js#L73-L84)

10. [`POST /api/cv/parse` – błąd 415 `FILE_UNSUPPORTED` dla pliku `.txt`](backend/tests/integration/parse.test.js#L22-L32)

11. [`POST /api/cv/parse` – błąd 400 `FILE_EMPTY` dla pustego pliku `.pdf`](backend/tests/integration/parse.test.js#L34-L44)

12. [`POST /api/cv/parse` – błąd 413 `FILE_TOO_LARGE` dla pliku większego niż 10 MB](backend/tests/integration/parse.test.js#L46-L59)

13. [`POST /api/cv/parse` – parsowanie poprawnego pliku PDF ze zwrotem tekstu i statystyk (200)](backend/tests/integration/parse.test.js#L61-L76)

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

| Pole                    | Wartość                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| :---------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ID**                  | TC010                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Tytuł**               | Wgranie CV w formacie DOCX przez przeciągnięcie                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **Warunki początkowe**  | Przygotowany plik: "cv-slabe.docx".                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **Kroki testowe**       | 1. Przeciągnij plik: "cv-slabe.docx" z eksploratora do bloku z napisem: "Przeciągnij tutaj plik CV".<br>2. Przejdź do podstrony: "Ocena ATS".                                                                                                                                                                                                                                                                                                                                                                                              |
| **Oczekiwany rezultat** | Wynik w kółku wynosi 8/100, nagłówek: "Słabe CV", pod nim: "Ogólna ocena zgodności CV z systemami ATS.". Kryteria powinny wynosić odpowiednio: Dane kontaktowe 0/15, Sekcje 0/25, Umiejętności 5/20, Mierzalne osiągnięcia 0/10, Czasowniki działania 0/10, Długość 0/10. W co poprawić znajdują się informacje między innymi o: dodaniu adresu e-mail, dodaniu sekcji doświadczenia, podsumowania zawodowego, używania punktorów, numeru telefonu, wykształcenia, języków. W rozpoznanych umiejętnościach znajdują się tylko: HTML i CSS. |

## Technologie użyte w projekcie
