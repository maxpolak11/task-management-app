## 2026-06-02

### Zrobione

- Modal Team'u z zaproszeniem
- Wysyłanie zaproszenia do Team'u
- Weryfikacja czy użytkownik o display_name albo email istnieje
- Poprawki w policy tablic workspace i memberships by można było wysyłać zaproszenia
- Usunąłem EmptyProjects

### Problemy

- Wciąż ten problem -> Po rejestracji wywala jakiś error w konsoli i nie ładuje danych

### Następny krok

- Filtrowanie memberships na członków i oczekujące zaproszenia
- Wyświetlanie zaproszeń / zespołu w danym workspace
- Stylowanie zakładki Team

---

## 2026-06-01

### Zrobione

- Przeniosłem wybór miesiąca i przycisk Today poniżej Headera w Kalendarzu
- Angielskie teksty w empty States
- Empty Dashboard przeniosłem do EmptyStates
- Usunąłem EmptyProjects z EmptyStates
- Dodałem blokadę usuwania ostatniego workspace i project
- Dodałem zakładkę /profile i usuwanie użytkownika
- Dodałem Edge Function która usuwa usera z poziomu Supabase
- Dodałem relacje i CASCADE DELETE do tablic

### Problemy

- Po rejestracji wywala jakiś error w konsoli i nie ładuje danych

### Następny krok

- Modal zaproszenia do współpracy
- Wyświetlanie zaproszeń / zespołu w danym workspace
