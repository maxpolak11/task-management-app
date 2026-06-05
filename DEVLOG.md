## 2026-06-05

### Do Zrobienia

- Team -> zaimplementować invited_by

### Zrobione

- Task Modal -> dodałem strzałki, ikonkę kalendarza i naprawiłem klikanie w kalendarz
- Team Modal -> Usunąłem, teraz QuickStartModal przenosi do zakładki Team#invite
- Team -> dodawanie użytkownika tylko po adresie email
- Team -> usunąłem invitation_display, pokazuje od razu display_name i email i avatar
- Team -> style do invitations i team dodane
- utils/formatters.ts -> dodane z funkcją formatowania czasu
- Dodałem funkcję skrolującą do # po załadowaniu strony
- Button.tsx -> usunąłem small:boolen, za to dodałem size: "big" | "normal" | "small" i ikonki resend i delete

### Do Zrobienia

- View all invitations / View all team member rozwijane

## 2026-06-03

### Zrobione

- Dodałem meta description do index.html
- ModalWrapper do wszystkich modali
- Modale są teraz responsywne
- Proste wyświetlanie zaproszeń
- Proste wyświetlanie użytkowników

### Problemy

- Wciąż ten problem -> Po rejestracji wywala jakiś error w konsoli i nie ładuje danych
- To samo też przy samym logowaniu

### Następny Krok

- Dodać getInvitations() w api i użyć w Team
- Poprawienie kodu zaproszeń
- Weryfikacja Email i czy użytkownik z tym email / display name już nie istnieje

## 2026-06-02

### Zrobione

- Modal Team'u z zaproszeniem
- Wysyłanie zaproszenia do Team'u
- Weryfikacja czy użytkownik o display_name albo email istnieje
- Poprawki w policy tablic workspace i memberships by można było wysyłać zaproszenia
- Usunąłem EmptyProjects

### Problemy

- Wciąż ten problem -> Po rejestracji wywala jakiś error w konsoli i nie ładuje danych
- To samo też przy samym logowaniu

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
