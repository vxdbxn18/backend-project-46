# Вычислитель отличий

[![hexlet-check](https://github.com/vxdbxn18/backend-project-46/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/vxdbxn18/backend-project-46/actions/workflows/hexlet-check.yml)
[![CI](https://github.com/vxdbxn18/backend-project-46/actions/workflows/ci.yml/badge.svg)](https://github.com/vxdbxn18/backend-project-46/actions/workflows/ci.yml)

`gendiff` сравнивает два файла конфигурации по ключам. Знак `-` показывает прежнее значение, `+` показывает новое. Если значение сохранилось, строка выводится без знака.

## Установка

Потребуются Node.js 22.14 или новее и npm.

```sh
git clone https://github.com/vxdbxn18/backend-project-46.git
cd backend-project-46
npm ci
node bin/gendiff.js --help
```

Команды ниже можно запускать без глобальной установки. Чтобы использовать короткую команду `gendiff`, выполните `npm link` в корне проекта.

## Пример

```sh
node bin/gendiff.js __fixtures__/file1.json __fixtures__/file2.json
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

## Демонстрация

[![Сравнение плоских JSON-файлов](docs/gendiff-flat.svg)](https://asciinema.org/a/zNgA5L07z0mnk2gE)

[Запись для asciinema](docs/gendiff-flat.cast) · `asciinema play docs/gendiff-flat.cast`

[Сравнение YAML-файлов](https://asciinema.org/a/5kuQZ9ksWxwAKfk2) · [Превью](docs/gendiff-yaml.svg) · [Запись](docs/gendiff-yaml.cast)

[Сравнение вложенных данных JSON и YAML](https://asciinema.org/a/5Of0QO72xUOD1HkF) · [Превью](docs/gendiff-nested.svg) · [Запись](docs/gendiff-nested.cast)

[Описание изменений в формате plain](https://asciinema.org/a/Xddc1iTdRxGWYK60) · [Превью](docs/gendiff-plain.svg) · [Запись](docs/gendiff-plain.cast)
