### в JSX внутри { ... } мы можем использовать только выражения, а не «обычные» управляющие конструкции вроде if/else или for.  

### Но кроме тернарного оператора (условие ? значение1 : значение2), есть ещё несколько рабочих приёмов:

## 🔹 1. Логическое И (&&)
Показываем что-то только если условие истинно:
``` js
{film.isWatching && <CheckCircleIcon />}
```
Если `film.isWatching === true`, отрендерится `<CheckCircleIcon />`, иначе — ничего.

## 🔹 2. Логическое ИЛИ (||)
Можно задать «значение по умолчанию»:
``` js
{film.title || "Без названия"}
```
Если `film.title` пустой или `null`, покажет `"Без названия"`.

## 🔹 3. Nullish coalescing (??)
Похож на `||`, но учитывает только `null` и `undefined`, не трогает `""` или `0`:
``` js
{film.rating ?? "Нет рейтинга"}
```

## 🔹 4. Тернарный оператор (?:)
``` js
{film.isWatching 
  ? <CheckCircleIcon /> 
  : <CheckCircleOutlineIcon />}
```

## 🔹 5. Вынести логику в переменную
Иногда удобнее подготовить компонент заранее:
``` js
const Icon = film.isWatching ? CheckCircleIcon : CheckCircleOutlineIcon;
return <Icon />;
```

## 🔹 6. Функция-рендер
Если условия сложные — вынеси в функцию:
``` js
function renderStatus(film) {
  if (film.isWatching) return <CheckCircleIcon />;
  if (film.isPlanned) return <ClockIcon />;
  return <CheckCircleOutlineIcon />;
}
return (
  <div>{renderStatus(film)}</div>
);
```

👉 То есть в JSX можно использовать любое выражение, которое возвращает результат (JSX-элемент, строку, число, null, false).
А вот «чистый» if/else, for, switch — не получится напрямую, их нужно выносить за пределы return.