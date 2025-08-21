<<<<<<< HEAD
# reactive-notifications
# React + TypeScript + Vite
=======
## Панель уведомлений — запуск проекта
>>>>>>> 107bff7 (added readme)

Проект: React + TypeScript + Vite + MUI + dnd-kit

### Требования
- Node.js 18+ (рекомендуется 20+)
- npm (или pnpm/yarn — команды ниже приведены для npm)

### Установка зависимостей
```bash
npm install
```

### Запуск в режиме разработки
```bash
npm run dev
```
После старта Vite выведет адрес, обычно `http://localhost:5173`.

### Сборка production-версии
```bash
npm run build
```
Собранные файлы будут в каталоге `dist/`.

### Предпросмотр production-сборки
```bash
npm run preview
```

### Проверка линтером
```bash
npm run lint
```

## Данные и кэш
- Начальные данные берутся из `public/initialData.json` и загружаются по пути `/initialData.json`.
- Пользовательские изменения уведомлений кэшируются в `localStorage` по ключу `notif_panel_v1`.

Сбросить состояние (очистить кэш) можно так:
```bash
# в консоли браузера на открытой странице
localStorage.removeItem('notif_panel_v1')
```
