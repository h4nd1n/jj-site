# React + Vite

Этот шаблон предоставляет минимальную настройку для работы React в Vite с HMR (горячей перезагрузкой модулей) и некоторыми правилами ESLint.

В настоящее время доступны два официальных плагина:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) использует [Babel](https://babeljs.io/) (или [oxc](https://oxc.rs) при использовании в [rolldown-vite](https://vite.dev/guide/rolldown)) для Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) использует [SWC](https://swc.rs/) для Fast Refresh

## React Compiler

React Compiler не включён в этом шаблоне из-за его влияния на производительность разработки и сборки. Чтобы добавить его, смотрите [эту документацию](https://react.dev/learn/react-compiler/installation).

## Расширение конфигурации ESLint

Если вы разрабатываете продакшен-приложение, мы рекомендуем использовать TypeScript с включёнными правилами линтинга с учётом типов. Ознакомьтесь с [TS-шаблоном](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) для получения информации о том, как интегрировать TypeScript и [`typescript-eslint`](https://typescript-eslint.io) в ваш проект.

## О проекте

**J-J Phuket** — веб-сайт агентства недвижимости премиум-класса на Пхукете. Сайт предлагает:

- Каталог вилл, кондоминиумов и земельных участков
- Фильтрация по типу, цене и режиму (покупка/аренда)
- Детальные страницы объектов с галереей
- Форма обратной связи с интеграцией Telegram
- Аналитика через Google Analytics 4

### Запуск проекта

```bash
# Установка зависимостей
npm install

# Запуск в режиме разработки
npm run dev

# Сборка для продакшена
npm run build
```
