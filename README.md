# myApp

Expo-приложение на React Native: лента постов, детальный экран, обработка ошибок API.

## Требования

- [Node.js](https://nodejs.org/) (LTS)
- npm (идёт вместе с Node)
- Для запуска на телефоне: приложение [Expo Go](https://expo.dev/go) (iOS / Android)

## Установка

```bash
git clone <URL-репозитория>
cd myApp
npm install
```

Настройки API (базовый URL и токен для `Authorization`) заданы в `src/services/api.ts`. При необходимости отредактируйте константы там и перезапустите Metro.

## Запуск

```bash
npm start
```

Откроется dev-меню Expo. Дальше:

- **Телефон с Expo Go** — отсканируйте QR-код из терминала (Android в приложении «Camera» или Expo Go; iOS — камера или Expo Go).
- **Эмулятор Android** — в терминале нажмите `a` или выполните `npm run android` (нужен Android Studio / эмулятор).
- **Симулятор iOS** — `i` или `npm run ios` (только на macOS с Xcode).

Отдельные платформы:

```bash
npm run android
npm run ios
npm run web
```

## Стек (кратко)

React Native, Expo, React Navigation, TanStack Query, MobX, Axios.
