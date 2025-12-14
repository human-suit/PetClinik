# Pet Clinic (Вет Паспорт) — гайд для фронтенд-команды

---

## 1) Что делаем и как проверять

- **Проект:** «Вет Паспорт» — учёт питомцев (вакцины, приёмы и т. п.), форум, отзывы о докторах, админка.
- **Макет:** Figma → [ссылка](https://www.figma.com/design/pxsoAs8E1BylqBhAKd8PLI/pet-clinic?node-id=10-3296&t=RYA7fPIMlFM6ZP0Q-0)
- **Swagger:** см. [ссылка](http://91.241.64.154:8080/swagger-ui/index.html?configUrl=%2Fv3%2Fapi-docs%2Fswagger-config&urls.primaryName=all%20controllers).
- **Тест-аккаунты:** `login: {role}{n}@email.com`, `password: {role}` (пример: `client1@email.com` / `client`).

### Команды проекта

```bash
npm run dev        # локальная разработка (Vite)
npm run build      # прод-сборка
npm run test       # юнит/RTL-тесты
npm run lint       # ESLint
npm run lint:fix   # ESLint с автофиксом
npm run format     # Prettier форматирование
npm run prepare    # установка хуков Husky (один раз после npm i)
```

Эти скрипты уже заведены в проекте и прогоняются у нас и локально, и в PR. Перед пушем Husky через lint-staged прогонит линтер/приттир только по изменённым файлам.

---

## 2) Архитектура и размещение кода (Feature-Sliced Design)

Держим FSD-слои и не «пробиваем» зависимости вверх:

```
src/
  app/                 # провайдеры, роутер, global styles
    providers/         # Chakra/Redux/Router providers
    routes/
    styles/
  pages/               # страницы (композиция из виджетов)
  widgets/             # крупные блоки страницы (Header, Sidebar, PetListPanel)
  features/            # функциональные «кусочки» с UX-сценарием (auth/login-form, pet/create-form)
  entities/            # бизнес-сущности (pet, user, doctor, vaccine)
  shared/
    api/               # baseApi (RTK Query), API-клиенты
    config/            # chakra system и т.д.
    lib/               # утилиты/хелперы (date, fetchErrorAdapter)
    ui/                # переиспользуемые атомы UI (кнопки, инпуты, таблицы)
    types/             # общие типы DTO
```

**Где хранить тему/систему Chakra v3:**

```
shared/config/chakra/
  system.ts      # createSystem/defineConfig + токены
  index.ts       # экспорт system и вспомогательных функций
```

## Тестирование (Jest + Testing Library)

- Тестовые файлы: `*.test.ts(x)` рядом с кодом.
- Для рендеров — оборачивать в провайдеры.

```tsx
// src/shared/test-utils/render.tsx
import { render } from '@testing-library/react';
import { UIProvider } from '@/app/providers/ui';
import { StoreProvider } from '@/app/providers/store';

export function renderWithProviders(ui: React.ReactElement) {
  return render(
    <StoreProvider>
      <UIProvider>{ui}</UIProvider>
    </StoreProvider>
  );
}
```

```ts
import { renderWithProviders } from "@/shared/test-utils/render";
import { PetCreateForm } from "./PetCreateForm";
import { screen } from "@testing-library/react";

test("renders form", () => {
  renderWithProviders(<PetCreateForm onSubmit={() => {}} />);
  expect(screen.getByText(/Имя питомца/i)).toBeInTheDocument();
});
```

Скрипт `npm run test` уже настроен, `jest-environment-jsdom` и RTL подключены.

---

## Кодстайл и pre-commit

- ESLint/Prettier/Stylelint подключены; Husky + lint-staged гоняют проверки перед коммитом.
- После `npm i` не забудьте `npm run prepare` для установки хуков.
- Форматите командой `npm run format`. Конфиги и списки файлов для lint-staged уже прописаны.

---

## Git-flow и работа с задачами

**Доска GitLab**

- **Open** — формируется, не берём.
- **To do** — можно брать самостоятельно (не более 1 одновременно).
- **In progress** — то, над чем вы сейчас работаете.
- **Need First Review** — задача готова, ждёт 2 peer-review (лайк/дизлайк). При дизлайке — обратно в **In progress**.
- **Need Review** — после 2 лайков, ждёт ревью ментора.
- **Paused** — временная пауза по объективным причинам.
- **Closed** — после ревью.

**Ветки и PR**

- Одна ветка = **одна** задача.
- Именование: `feature/<issue-id>-<slug>` или `fix/<issue-id>-<slug>`.
- **Один коммит — одно изменение. Один MR — одна задача.**
- Коммиты по **Conventional Commits**:
  - `feat: добавить форму создания питомца`
  - `fix: починить ошибку в Accordion`
  - `refactor: вынести baseApi`
  - `test: покрыть PetCreateForm`

**Порядок работы**

1. Берём задачу из **To do** → переводим в **In progress**.
2. Создаём ветку от `main`.
3. Реализуем по FSD, пишем тесты, гоняем `lint/test`.
4. Самопроверка в браузере + **консоль без ошибок**.
5. MR с описанием: цель, скриншоты, чек-лист (линт/тесты/перекрёстная проверка).
6. После 2 лайков от коллег — колонка **Need Review**.
7. Получили правки — быстро правим, не спорим с ESLint :–)

---

## Работа с бэкендом

- Если нужен новый эндпоинт/поле — пишем в чат бэкенда **кратко**:
  - «Что нужно от сервера»
  - «Как это будет вызвано на клиенте» (URL, метод, DTO).

- Держим типы DTO в `shared/types`, используем их в RTK Query эндпоинтах.

---

## Пошаговый чек-лист «с нуля до PR» для фичи

1. **Изучить макет Figma** (именно свой фрейм).
2. **Расписать интерфейсы DTO** или импортировать из общих.
3. **Добавить/расширить эндпоинты RTK Query** в соответствующем слое (`features`).
4. **Сверстать UI** в Chakra v3 (проверить, что используете `.Root/.Item`-паттерны где нужно).
   - Для `Accordion.Item` **не забыть `value`** — иначе TypeScript ругнётся (см. доки/пример выше). ([chakra-ui.com](https://www.chakra-ui.com/docs/components/accordion))

5. **Собрать форму** на `react-hook-form`, прикрутить валидацию.
6. **Состояние и эффекты** — через RTK Query + селекторы.
7. **Тесты** (минимум smoke на рендер и важную логику).
8. `npm run lint && npm run test` — локально зелёные.
9. Скриншоты UI → **MR** с понятным описанием, ссылками на макет/Swagger.
10. Ответить на вопросы ревьюеров, внести правки.

---

## Частые проблемы и быстрые решения

- **ChakraProvider: «value is missing»** — в v3 провайдер ждёт `value`, а не `theme`. Используйте `defaultSystem` или свою `system`. ([chakra-ui.com](https://www.chakra-ui.com/docs/get-started/migration?utm_source=chatgpt.com))
- **Accordion: «value is missing in AccordionItemProps»** — добавьте `value` на каждый `Accordion.Item` и задайте `defaultValue`/`value` на `Accordion.Root`. ([chakra-ui.com](https://www.chakra-ui.com/docs/components/accordion))
- **Стили не применяются** — проверьте, что приложение реально обёрнуто в `ChakraProvider` с корректным `value` (часто помогает `defaultSystem`). ([Answer Overflow](https://www.answeroverflow.com/m/1375843585714552962?utm_source=chatgpt.com), [Reddit](https://www.reddit.com/r/reactjs/comments/1h2krx6/chakra_ui_provider_not_working_and_console_is/?utm_source=chatgpt.com))

---

## 14) Что НЕ делаем

- Не правим чужой код «в обход» — пишем автору.
- Не добавляем дублирующие библиотеки.
- Не тащим `package-lock.json`/случайные файлы в MR — если попали, откатываем:
  `git checkout main 'путь_до_файла'`.

---

## Полезные ссылки по стеку

- Chakra v3: **Installation/Provider/Theme system/Accordion**. ([chakra-ui.com](https://chakra-ui.com/docs/get-started/installation?utm_source=chatgpt.com), [chakra-ui.com](https://www.chakra-ui.com/docs/components/accordion))
- Redux Toolkit / RTK Query — официальные доки.
- React Hook Form — гайд по контроллерам.
- Jest + React Testing Library — базовая документация.

---

## 17) Контрольный прогон перед «Need First Review»

- [ ] Ветка названа по шаблону `feature/<issue>-<slug>`.
- [ ] FSD-слой выбран верно: `pages/widgets/features/entities/shared`.
- [ ] UI совпадает с макетом (десктоп/мобилка).
- [ ] Нет ошибок в консоли.
- [ ] RTK Query: кеш-теги и инвалидации расставлены.
- [ ] Тесты/линт/приттир — зелёные. (`npm run test`, `npm run lint`, `npm run format`)
- [ ] В MR есть описание.

Удачи! 🚀
