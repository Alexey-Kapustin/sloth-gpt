# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Разработка

- `npm run format` форматирует исходники через Prettier, `npm run format:check` проверяет форматирование.
- `npm run lint` проверяет TypeScript, React Hooks и выбранные правила [Airbnb JavaScript Style Guide](https://github.com/airbnb/javascript).
- Для импортов и реэкспортов внутри `src` используйте `@/` от корня `src`, в том числе для стилей и ленивых импортов.
- Используйте компоненты из `@/shared/ui`. Каждый компонент находится в `src/shared/ui/ИмяКомпонента/index.tsx`, его стили лежат в той же папке. Нативные JSX-теги разрешены в базовых компонентах-обёртках.

## Коммиты

В отдельном клоне проекта `npm ci` устанавливает Git-хуки через Husky. Перед коммитом lint-staged запускает ESLint и Prettier для подготовленных файлов.

Заголовок имеет формат `feat(<текущая ветка>): <описание>`. Указывайте полное имя локальной ветки. Например, для ветки `feature/chat-ui`:

```text
feat(feature/chat-ui): добавить поиск по истории
```
