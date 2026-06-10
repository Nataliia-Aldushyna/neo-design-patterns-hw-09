# 📤 User Statistics Export System (TypeScript)
### Домашнє завдання до Теми 9 — Template Method & Iterator Patterns

## 🎯 Мета роботи

Реалізувати систему експорту користувацької статистики з використанням поведінкового патерну **Template Method (Шаблонний метод)** та створити власні **Iterator (Ітератори)** для обходу експортованих даних у різних форматах.

Дані користувачів завантажуються з API:

```txt
https://jsonplaceholder.typicode.com/users
```

Система підтримує експорт у формати:

- CSV
- JSON
- XML

---

## 🏗️ Реалізована функціональність

✅ Завантаження користувачів із зовнішнього API

✅ Відбір лише необхідних полів:

- id
- name
- email
- phone

✅ Сортування користувачів за ім'ям

✅ Експорт у формати CSV, JSON та XML

✅ Реалізація hook-методів:

- beforeRender()
- afterRender()

✅ Перевизначення `afterRender()` у `XmlExporter`

✅ Додавання коментаря з датою генерації в XML

✅ Реалізація окремих ітераторів для CSV, JSON та XML

✅ Підтримка обходу через `for...of`

---

## 🧠 Застосовані патерни

### 📤 Template Method (Шаблонний метод)

Патерн **Template Method** реалізовано у базовому класі `DataExporter`.

Клас `DataExporter` інкапсулює загальний алгоритм експорту та визначає сталу послідовність кроків.

### ⚙️ Алгоритм export()

```txt
load()
↓
transform()
↓
beforeRender()
↓
render()
↓
afterRender()
↓
save()
```

Метод `export()` є шаблонним методом і викликає всі кроки у фіксованому порядку.

Конкретні класи:

- `CsvExporter`
- `JsonExporter`
- `XmlExporter`

наслідують `DataExporter` і реалізують тільки форматування та збереження у відповідний файл.

---

### 🪝 Hook methods

У базовому класі реалізовані hook-методи:

```ts
protected beforeRender(): void {
  // hook
}

protected afterRender(): void {
  // hook
}
```

За замовчуванням вони мають порожню реалізацію та можуть бути перевизначені у підкласах.

У цьому проєкті `afterRender()` перевизначено в `XmlExporter` для додавання коментаря з датою генерації:

```xml
<!-- Експорт згенеровано: 2026-06-10T14:31:59.863Z -->
```

---

### 🔁 Iterator (Ітератор)

Для кожного формату реалізовано окремий ітератор:

- `CsvIterator`
- `JsonIterator`
- `XmlIterator`

Кожен ітератор:

- самостійно відкриває та читає файл;
- парсить дані у масив `UserData`;
- реалізує `[Symbol.iterator]()`;
- повертає користувачів по одному;
- сумісний із конструкцією `for...of`.

---

## 🚀 Запуск експорту

Створення файлів експорту:

```bash
npx ts-node src/main.ts
```

Після виконання буде створено:

```txt
dist/
├── users.csv
├── users.json
└── users.xml
```

---

## 📄 Приклад CSV

```csv
id,name,email,phone
5,Chelsey Dietrich,Lucio_Hettinger@annie.ca,(254)954-1289
10,Clementina DuBuque,Rey.Padberg@karina.biz,024-648-3804
3,Clementine Bauch,Nathan@yesenia.net,1-463-123-4447
```

---

## 📄 Приклад JSON

```json
[
  {
    "id": 5,
    "name": "Chelsey Dietrich",
    "email": "Lucio_Hettinger@annie.ca",
    "phone": "(254)954-1289"
  },
  {
    "id": 10,
    "name": "Clementina DuBuque",
    "email": "Rey.Padberg@karina.biz",
    "phone": "024-648-3804"
  }
]
```

---

## 📄 Приклад XML

```xml
<?xml version="1.0" encoding="UTF-8"?>
<users>
  <user>
    <id>5</id>
    <name>Chelsey Dietrich</name>
    <email>Lucio_Hettinger@annie.ca</email>
    <phone>(254)954-1289</phone>
  </user>
</users>
<!-- Експорт згенеровано: 2026-06-10T14:31:59.863Z -->
```

---

## 🔁 Запуск ітераторів

Після генерації файлів можна запустити обхід даних:

```bash
npx ts-node src/main-iterate.ts
```

---

## 📋 Приклад роботи ітераторів

```txt
--- CSV ---
{
  id: 5,
  name: 'Chelsey Dietrich',
  email: 'Lucio_Hettinger@annie.ca',
  phone: '(254)954-1289'
}

--- JSON ---
{
  id: 5,
  name: 'Chelsey Dietrich',
  email: 'Lucio_Hettinger@annie.ca',
  phone: '(254)954-1289'
}

--- XML ---
{
  id: 5,
  name: 'Chelsey Dietrich',
  email: 'Lucio_Hettinger@annie.ca',
  phone: '(254)954-1289'
}
```

---

## ➕ Додавання нового формату експорту

Для підтримки нового формату потрібно:

1. Створити новий клас-експортер, який наслідує `DataExporter`.
2. Реалізувати методи:

```ts
protected render(): string;
protected save(): void;
```

3. За потреби перевизначити hook-методи:

```ts
protected beforeRender(): void;
protected afterRender(): void;
```

4. Створити окремий ітератор для нового формату.

Загальний алгоритм експорту змінювати не потрібно, оскільки він уже визначений у базовому класі `DataExporter`.

---

## 📁 Структура проєкту

```txt
src/
├── exporters/
│   ├── DataExporter.ts
│   ├── CsvExporter.ts
│   ├── JsonExporter.ts
│   └── XmlExporter.ts
│
├── iterators/
│   ├── CsvIterator.ts
│   ├── JsonIterator.ts
│   └── XmlIterator.ts
│
├── data/
│   └── UserData.ts
│
├── main.ts
└── main-iterate.ts
```