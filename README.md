# Вычислитель отличий

[![hexlet-check](https://github.com/vxdbxn18/backend-project-46/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/vxdbxn18/backend-project-46/actions/workflows/hexlet-check.yml)
[![CI](https://github.com/vxdbxn18/backend-project-46/actions/workflows/ci.yml/badge.svg)](https://github.com/vxdbxn18/backend-project-46/actions/workflows/ci.yml)

`gendiff` сравнивает два файла конфигурации по ключам, в том числе внутри вложенных объектов. Можно сравнивать JSON с YAML. Знак `-` показывает прежнее значение, `+` показывает новое. Если значение сохранилось, строка выводится без знака.

## Установка

Для запуска подойдут Node.js 22.14+, 24 или 26 и npm. Для разработки удобнее использовать Node.js 24, как в GitHub Actions.

```sh
git clone https://github.com/vxdbxn18/backend-project-46.git
cd backend-project-46
npm ci
node bin/gendiff.js --help
```

Все примеры запускаются из папки проекта. Для короткой команды `gendiff` можно выполнить `npm link`, если имя `@hexlet/code` ещё не занято другим учебным проектом.

## Пример

```sh
node bin/gendiff.js examples/file1.json examples/file2.json
```

```text
{
  - follow: false
    host: hexlet.io
  - proxy: 123.234.53.22
  - timeout: 50
  + timeout: 20
  + verbose: true
}
```

Параметр `timeout` изменился с 50 на 20. Ключи `follow` и `proxy` удалены, а `verbose` добавлен.

## Форматы вывода

Исходный файл идёт первым, обновлённый вторым. Тип каждого файла определяется по расширению `.json`, `.yaml` или `.yml`. Поддерживаются абсолютные пути и пути от текущей папки. В корне каждого файла должен быть объект. Массивы сравниваются целиком.

| Опция | Результат |
| --- | --- |
| `-f stylish` | Дерево с отступами и знаками изменений. Используется по умолчанию. |
| `-f plain` | Только отличия. В каждой строке указан полный путь к свойству. |
| `-f json` | Массив узлов для обработки другими программами. |

```sh
node bin/gendiff.js __fixtures__/before.json __fixtures__/after.yaml
node bin/gendiff.js --format plain __fixtures__/before.yml __fixtures__/after.yaml
node bin/gendiff.js -f json examples/file1.json examples/file2.yaml
```

Пример изменения пустой строки внутри объекта в формате `plain`

```text
Property 'common.setting6.doge.wow' was updated. From '' to 'so much'
```

## Вызов из JavaScript

В ES-модуле внутри пакета можно импортировать `genDiff`. Функция возвращает строку, поэтому результат можно сохранить в файл или вывести в терминал.

```js
import genDiff from "@hexlet/code";

const diff = genDiff("__fixtures__/before.json", "__fixtures__/after.yaml", "plain");
console.log(diff);
```

Для обработки дерева передайте третьим аргументом `"json"` и вызовите `JSON.parse` для полученной строки. У каждого узла есть `key` и `type`. Узлы `added`, `removed` и `unchanged` содержат `value`, у `changed` есть `oldValue` и `newValue`, а у `nested` есть массив `children`.

## Демонстрации

[![Пример вывода plain](docs/gendiff-plain.svg)](https://asciinema.org/a/Xddc1iTdRxGWYK60)

| Сценарий | asciinema.org | Копии в репозитории |
| --- | --- | --- |
| Два файла JSON | [Смотреть](https://asciinema.org/a/zNgA5L07z0mnk2gE) | [Анимация](docs/gendiff-flat.svg) · [Запись](docs/gendiff-flat.cast) |
| Два файла YAML | [Смотреть](https://asciinema.org/a/5kuQZ9ksWxwAKfk2) | [Анимация](docs/gendiff-yaml.svg) · [Запись](docs/gendiff-yaml.cast) |
| Вложенные объекты в JSON и YAML | [Смотреть](https://asciinema.org/a/5Of0QO72xUOD1HkF) | [Анимация](docs/gendiff-nested.svg) · [Запись](docs/gendiff-nested.cast) |
| Текстовое описание изменений | [Смотреть](https://asciinema.org/a/Xddc1iTdRxGWYK60) | [Анимация](docs/gendiff-plain.svg) · [Запись](docs/gendiff-plain.cast) |
| Дерево изменений в JSON | [Смотреть](https://asciinema.org/a/PRe7QfJj04mVY2Mm) | [Анимация](docs/gendiff-json.svg) · [Запись](docs/gendiff-json.cast) |

Плоские файлы из [исходных демонстраций](https://github.com/vxdbxn18/backend-project-46/tree/11c26506d2397c7d7773b6d60582394c4a1bb804/__fixtures__) теперь лежат в `examples/`. Для повторения команд с `file1` и `file2` используйте пути из примеров выше.

Если внешняя ссылка недоступна, откройте анимацию в таблице или запустите запись локально командой `asciinema play docs/gendiff-plain.cast`.

## Проверки

| npm | Make | Назначение |
| --- | --- | --- |
| `npm install` | `make install` | Установить зависимости |
| `npm test` | `make test` | Запустить Vitest |
| `npm run test:coverage` | `make test-coverage` | Проверить покрытие модулей в `src` |
| `npm run lint` | `make lint` | Проверить код с помощью Oxlint и Oxfmt |

GitHub Actions запускает линтер и тесты при каждом push и pull request. Минимальное покрытие строк, инструкций и функций составляет 90%, ветвлений — 80%.

Учебный проект [Хекслета](https://ru.hexlet.io/programs/backend).
