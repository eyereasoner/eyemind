// Answers: each instance of a query() that holds.
struct('le:answer', 'podstawy', 'wnioski próbne', 'wniosek-Ada', 'Ada', 'ponad-65', 'data-urodzenia')
struct('le:answer', 'podstawy', 'wnioski próbne', 'wniosek-Ada', 'Ada', 'dochód-poniżej-granicy', 'dane-o-dochodzie')
struct('le:answer', 'podstawy', 'wnioski próbne', 'wniosek-Bo', 'Bo', 'ponad-65', 'potwierdzenie-dowodu')
struct('le:answer', 'podstawy', 'wnioski próbne', 'wniosek-Bo', 'Bo', 'dochód-poniżej-granicy', 'potwierdzenie-dowodu')
struct('le:answer', 'karta zniżkowa', 'wnioski próbne', 'wniosek-Ada', 'Ada')
struct('le:answer', 'karta zniżkowa', 'wnioski próbne', 'wniosek-Bo', 'Bo')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'podstawy', A, B, C, D, E), [struct('le:answer', 'podstawy', 'wnioski próbne', 'wniosek-Ada', 'Ada', 'ponad-65', 'data-urodzenia'), struct('le:answer', 'podstawy', 'wnioski próbne', 'wniosek-Ada', 'Ada', 'dochód-poniżej-granicy', 'dane-o-dochodzie'), struct('le:answer', 'podstawy', 'wnioski próbne', 'wniosek-Bo', 'Bo', 'ponad-65', 'potwierdzenie-dowodu'), struct('le:answer', 'podstawy', 'wnioski próbne', 'wniosek-Bo', 'Bo', 'dochód-poniżej-granicy', 'potwierdzenie-dowodu')])
called(od_wykazuje_poprzez('wnioski próbne', F, G, H, I), [od_wykazuje_poprzez('wnioski próbne', 'wniosek-Ada', 'Ada', 'ponad-65', 'data-urodzenia'), od_wykazuje_poprzez('wnioski próbne', 'wniosek-Ada', 'Ada', 'dochód-poniżej-granicy', 'dane-o-dochodzie'), od_wykazuje_poprzez('wnioski próbne', 'wniosek-Bo', 'Bo', 'ponad-65', 'potwierdzenie-dowodu'), od_wykazuje_poprzez('wnioski próbne', 'wniosek-Bo', 'Bo', 'dochód-poniżej-granicy', 'potwierdzenie-dowodu')])
called(struct('le:answer', 'karta zniżkowa', J, K, L), [struct('le:answer', 'karta zniżkowa', 'wnioski próbne', 'wniosek-Ada', 'Ada'), struct('le:answer', 'karta zniżkowa', 'wnioski próbne', 'wniosek-Bo', 'Bo')])
called(struct('od_spełnia_warunki_karty_zniżkowej', 'wnioski próbne', M, N), [struct('od_spełnia_warunki_karty_zniżkowej', 'wnioski próbne', 'wniosek-Ada', 'Ada'), struct('od_spełnia_warunki_karty_zniżkowej', 'wnioski próbne', 'wniosek-Bo', 'Bo')])
called(od_wykazuje_poprzez('wnioski próbne', O, P, 'ponad-65', Q), [od_wykazuje_poprzez('wnioski próbne', 'wniosek-Ada', 'Ada', 'ponad-65', 'data-urodzenia'), od_wykazuje_poprzez('wnioski próbne', 'wniosek-Bo', 'Bo', 'ponad-65', 'potwierdzenie-dowodu')])
called(od_wykazuje_poprzez('wnioski próbne', 'wniosek-Ada', 'Ada', 'dochód-poniżej-granicy', R), [od_wykazuje_poprzez('wnioski próbne', 'wniosek-Ada', 'Ada', 'dochód-poniżej-granicy', 'dane-o-dochodzie')])
called(od_wykazuje_poprzez('wnioski próbne', 'wniosek-Bo', 'Bo', 'dochód-poniżej-granicy', R), [od_wykazuje_poprzez('wnioski próbne', 'wniosek-Bo', 'Bo', 'dochód-poniżej-granicy', 'potwierdzenie-dowodu')])
