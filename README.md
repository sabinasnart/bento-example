# Bento Dashboard Board

Drag-and-drop dashboard с сохранением layout в localStorage.

## Как запустить

### 1. Установка зависимостей

```bash
npm install
```

### 2. Запуск 
```bash
npm start
```

Приложение автоматически откроется в браузере по адресу [http://localhost:3000](http://localhost:3000) с пересылкой на непосредственно дашборд [http://localhost:3000/board](http://localhost:3000/board)


## Используемый стек технологий

- **React** 
- **TypeScript**
- **react-grid-layout** 
- **react-router-dom** 

## Функциональность

- ✅ Drag & Drop только за handle (верхняя часть карточки)
- ✅ Автоматическое предотвращение наложений
- ✅ Сохранение layout в localStorage
- ✅ Восстановление layout при загрузке страницы
- ✅ Responsive дизайн (1 колонка на мобильных)

## Структура проекта

```
src/
  ├── App.tsx           # Роутинг
  ├── pages/
  │   ├── Board.tsx     # Главный компонент с сеткой
  │   └── Board.css     # Стили для карточек
```

## Требования

- Node.js 16+ 
- npm 7+