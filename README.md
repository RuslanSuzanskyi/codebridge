# Articles App

A modern React application for browsing and searching articles.
Built with React, TypeScript, Material UI, Zustand, and Feature-Sliced Design (FSD) architecture.

## Features

- 📄 Article list and article details page
- 🔍 Keyword-based article filtering
- Search by title and summary
- Priority-based sorting:
- Matches in titles are ranked higher than matches in summaries
- Articles with more title matches are ranked closer to each other
- 🟨 Highlighting matched keywords in titles and summaries
- 🧠 Global state management with Zustand
- ⏳ Skeleton loaders for better UX
- 🧩 Modular and scalable FSD architecture
- 🎨 Clean UI built with Material UI
- 📱 Responsive layout

## 🛠 Tech Stack

- React
- TypeScript
- Vite
- Material UI (MUI)
- Zustaяd
- React Router
- Feature-Sliced Design (FSD)

## 🔍 Article Filtering Logic

- User enters keywords separated by spaces or commas
- Articles are filtered if at least one keyword matches:
  - Title
  - Summary
- Sorting rules:
  - Articles with title matches come first
  - More title matches → higher position
  - Summary matches are considered only if no title matches exist

Filtering logic is implemented as a pure utility function, not inside the store.

## 🚀 Getting Started


```shell
1. Install dependencies
pnpm install
```

```shell
2. Run development server
pnpm run dev
```

```shell
3. Build for production
pnpm run build
```

## 🧪 Possible Improvements

- Unit tests
- Accessibility improvements
- Decompose articleStore.ts functions
- Add useMemo, memo, Callback for future devs
- Add skeletom for header component
- Add spiner for loading