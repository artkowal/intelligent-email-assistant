# Intelligent Email Assistant

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black&style=flat-square)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white&style=flat-square)](https://vite.dev)
[![MUI](https://img.shields.io/badge/MUI-v7-007FFF?logo=mui&logoColor=white&style=flat-square)](https://mui.com)

Prototyp aplikacji frontendowej symulującej system inteligentnej obsługi korespondencji przychodzącej. System automatycznie klasyfikuje e-maile, generuje propozycje odpowiedzi (drafty) z wykorzystaniem mechanizmu RAG oraz umożliwia użytkownikowi ich przegląd, edycję i zatwierdzenie przed wysłaniem.

---

## Dokumentacja projektu

- [Dokumentacja](./docs/documentation.pdf)
- [Prezentacja (Pitch Deck)](./docs/pitch-deck.pptx)

---

## Funkcje

- **Klasyfikacja wiadomości** — automatyczne przypisanie kategorii (zapytanie cenowe, reklamacja, pytanie techniczne, zamówienie, rezygnacja) i priorytetu
- **Generowanie draftów (RAG)** — propozycja odpowiedzi wraz ze wskaźnikiem pewności i cytowanymi źródłami wiedzy
- **Przegląd użytkownika** — zatwierdzenie, edycja lub odrzucenie draftu przed wysłaniem
- **Auto-ACK** — automatyczne potwierdzenie odbioru dla wiadomości pilnych lub złożonych
- **Dashboard** — statystyki: Draft Approval Rate, RAG Coverage, Avg. Handle Time, Uptime
- **Obsługa klientów VIP** — oznaczanie wiadomości od kluczowych klientów
- **Filtrowanie skrzynki** — widoki: wszystkie, draft gotowy, pilne, zakończone

---

## Struktura projektu

```
intelligent-email-assistant/
├── docs/
│   ├── documentation.pdf       # Dokumentacja projektu
│   └── pitch-deck.pptx         # Prezentacja
├── .github/
│   └── workflows/
│       └── deploy.yml              # GitHub Actions — automatyczny deploy
├── public/
│   ├── 404.html                    # Obsługa routingu SPA na GitHub Pages
│   └── icon.png
├── src/
│   ├── components/             # Komponenty UI
│   │   ├── CategoryChip.jsx
│   │   ├── PageWrapper.jsx
│   │   ├── PriorityChip.jsx
│   │   ├── Sidebar.jsx
│   │   └── StatusChip.jsx
│   ├── context/
│   │   └── EmailsContext.jsx   # Globalny stan wiadomości
│   ├── data/
│   │   └── emails.js           # Dane testowe (mock)
│   ├── fonts/
│   │   ├── fonts.scss
│   │   └── Montserrat-VariableFont_wght.woff2
│   ├── pages/
│   │   ├── DashboardPage.jsx
│   │   ├── EmailDetailPage.jsx
│   │   ├── InboxPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── theme/
│   │   └── theme.js            # Konfiguracja motywu MUI
│   ├── utils/
│   │   └── ScrollToTop.jsx
│   ├── App.jsx
│   ├── App.scss
│   ├── index.scss
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Uruchomienie lokalne

**Wymagania:** Node.js ≥ 18

```bash
# 1. Instalacja zależności
npm install

# 2. Uruchomienie serwera deweloperskiego
npm run dev
```

Aplikacja dostępna pod adresem: `http://localhost:5173`

```bash
# Opcjonalnie — build produkcyjny
npm run build
```
