/* premium-patterns.js — bilingual premium documentation for 15 LIM patterns */
(function (global) {
  var PREMIUM = {
  "header": {
    "premium": true,
    "definition": {
      "en": "Site-wide top bar with brand, primary navigation, and one dominant action.",
      "ru": "Глобальная верхняя панель с брендом, основной навигацией и одним доминирующим действием."
    },
    "anatomy": {
      "en": [
        "Brand",
        "Primary navigation",
        "Utility navigation",
        "Primary action",
        "Mobile trigger",
        "Active state",
        "Container",
        "Safe spacing"
      ],
      "ru": [
        "Бренд",
        "Основная навигация",
        "Вспомогательная навигация",
        "Основное действие",
        "Мобильный триггер",
        "Активное состояние",
        "Контейнер",
        "Безопасные отступы"
      ]
    },
    "variants": {
      "en": [
        "Default marketing header",
        "App header with utilities",
        "Compact sticky header"
      ],
      "ru": [
        "Маркетинговая шапка",
        "Шапка приложения со служебными действиями",
        "Компактная липкая шапка"
      ]
    },
    "states": {
      "en": [
        "Default",
        "Hover / focus",
        "Active page",
        "Drawer open",
        "Scrolled"
      ],
      "ru": [
        "По умолчанию",
        "Наведение / focus",
        "Активная страница",
        "Ящик открыт",
        "После скролла"
      ]
    },
    "useWhen": {
      "en": [
        "Global destinations must stay reachable",
        "Brand needs a stable anchor",
        "One primary CTA exists"
      ],
      "ru": [
        "Глобальные разделы должны быть доступны везде",
        "Бренду нужна стабильная точка",
        "Есть один главный призыв"
      ]
    },
    "avoidWhen": {
      "en": [
        "Focused flows without global chrome",
        "Too many equal-weight actions",
        "Deep IA without grouping"
      ],
      "ru": [
        "Сфокусированные сценарии без глобального chrome",
        "Слишком много равновесных действий",
        "Глубокая IA без группировки"
      ]
    },
    "rules": {
      "en": [
        "4–7 primary items",
        "One dominant action",
        "64–80px height",
        "44×44 touch targets",
        "Active state beyond color"
      ],
      "ru": [
        "4–7 основных пунктов",
        "Одно доминирующее действие",
        "Высота 64–80px",
        "Touch target 44×44",
        "Активное состояние не только цветом"
      ]
    },
    "responsive": {
      "en": [
        "Desktop shows full nav + CTA",
        "Tablet collapses links first",
        "Mobile uses accessible drawer"
      ],
      "ru": [
        "Компьютер — полная навигация и призыв",
        "Планшет — сначала сворачиваются ссылки",
        "Мобильный — доступный drawer"
      ]
    },
    "a11y": {
      "en": [
        "Semantic header/nav",
        "aria-expanded / aria-controls",
        "Escape closes drawer",
        "Focus return",
        "aria-current=page"
      ],
      "ru": [
        "Семантические header/nav",
        "aria-expanded / aria-controls",
        "Escape закрывает drawer",
        "Возврат фокуса",
        "aria-current=page"
      ]
    },
    "motion": {
      "en": [
        "Drawer 200–320ms",
        "Subtle hover only",
        "Respect reduced motion"
      ],
      "ru": [
        "Ящик 200–320ms",
        "Только спокойный hover",
        "Учитывать reduced motion"
      ]
    },
    "audit": [
      {
        "bad": {
          "en": "Five competing CTAs in the header.",
          "ru": "Пять конкурирующих призыв в header."
        },
        "whyBad": {
          "en": "Equal weight destroys hierarchy and slows decisions.",
          "ru": "Равный вес разрушает иерархию и замедляет решение."
        },
        "good": {
          "en": "One primary CTA, secondary links stay quiet.",
          "ru": "Один primary призыв, вторичные ссылки остаются спокойными."
        },
        "whyGood": {
          "en": "Users instantly see the next best action.",
          "ru": "Пользователь сразу видит лучшее следующее действие."
        }
      },
      {
        "bad": {
          "en": "Active page marked only by color.",
          "ru": "Активная страница обозначена только цветом."
        },
        "whyBad": {
          "en": "Fails for color-vision deficiencies and low contrast themes.",
          "ru": "Не работает при нарушениях цветовосприятия и низком контрасте."
        },
        "good": {
          "en": "Active page uses underline/indicator plus aria-current.",
          "ru": "Активная страница использует индикатор и aria-current."
        },
        "whyGood": {
          "en": "State is conveyed by structure and semantics.",
          "ru": "Состояние передаётся структурой и семантикой."
        }
      }
    ],
    "usedIn": {
      "en": [
        "Landing",
        "Dashboard",
        "Documentation",
        "Marketing site",
        "Knowledge Base",
        "Blog"
      ],
      "ru": [
        "Лендинг",
        "Dashboard",
        "Документация",
        "Маркетинговый сайт",
        "База знаний",
        "Блог"
      ]
    },
    "uses": {
      "en": [
        "Logo / Brand",
        "Navigation",
        "Buttons",
        "Search",
        "Theme Switch",
        "Language Switch"
      ],
      "ru": [
        "Логотип / бренд",
        "Навигация",
        "Кнопки",
        "Поиск",
        "Theme Switch",
        "Language Switch"
      ]
    },
    "commonMistakes": [
      {
        "title": {
          "en": "Too many top-level links",
          "ru": "Слишком много пунктов верхнего уровня"
        },
        "bad": {
          "en": "12 ungrouped destinations in one row.",
          "ru": "12 несгруппированных пунктов в одном ряду."
        },
        "good": {
          "en": "4–7 items, deeper destinations in menus or sidebar.",
          "ru": "4–7 пунктов, глубина — в меню или sidebar."
        }
      },
      {
        "title": {
          "en": "Hover-only mobile menus",
          "ru": "Мобильное меню только через hover"
        },
        "bad": {
          "en": "Submenus appear only on hover.",
          "ru": "Подменю появляется только при hover."
        },
        "good": {
          "en": "Tap/keyboard open with aria-expanded.",
          "ru": "Открытие по tap/keyboard с aria-expanded."
        }
      },
      {
        "title": {
          "en": "Sticky without purpose",
          "ru": "Липкий без причины"
        },
        "bad": {
          "en": "Always sticky, covering content on small screens.",
          "ru": "Всегда sticky и перекрывает контент на маленьких экранах."
        },
        "good": {
          "en": "Sticky only when orientation benefit is proven.",
          "ru": "Липкий только когда доказана польза для ориентации."
        }
      },
      {
        "title": {
          "en": "Weak brand presence",
          "ru": "Слабое присутствие бренда"
        },
        "bad": {
          "en": "Tiny logo drowned by utility icons.",
          "ru": "Крошечный логотип теряется среди иконок."
        },
        "good": {
          "en": "Brand remains a stable, readable anchor.",
          "ru": "Бренд остаётся стабильным и читаемым якорем."
        }
      },
      {
        "title": {
          "en": "Inaccessible drawer",
          "ru": "Недоступный drawer"
        },
        "bad": {
          "en": "No Escape, no focus return, scroll still moves.",
          "ru": "Нет Escape, нет возврата фокуса, скролл не блокируется."
        },
        "good": {
          "en": "Escape, focus restore, background scroll lock.",
          "ru": "Escape, возврат фокуса, блокировка фонового скролла."
        }
      }
    ],
    "aiPrompt": {
      "en": "Create a responsive website header following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- one dominant primary action;\n- 4–7 primary navigation items;\n- semantic header and nav landmarks;\n- accessible mobile drawer;\n- visible keyboard focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript.",
      "ru": "Создай адаптивный website header по Layered Interface Method (LIM).\n\nТребования:\n- спокойная визуальная иерархия;\n- одно доминирующее primary-действие;\n- 4–7 пунктов основной навигации;\n- семантические header и nav;\n- доступный mobile drawer;\n- видимый keyboard focus;\n- светлая и тёмная темы;\n- touch target минимум 44px;\n- сдержанные переходы состояний;\n- HTML, CSS и vanilla JavaScript."
    }
  },
  "hero": {
    "premium": true,
    "definition": {
      "en": "Dominant first viewport with message and one CTA.",
      "ru": "Доминирующий первый экран с сообщением и одним призыв."
    },
    "anatomy": {
      "en": [
        "Headline",
        "Support text",
        "Primary CTA",
        "Atmosphere media",
        "Spacing rhythm",
        "State feedback"
      ],
      "ru": [
        "Заголовок",
        "Поддержка",
        "Primary призыв",
        "Атмосферное медиа",
        "Ритм отступов",
        "Обратная связь состояний"
      ]
    },
    "variants": {
      "en": [
        "Default Hero",
        "Compact Hero"
      ],
      "ru": [
        "Базовый Hero",
        "Компактный Hero"
      ]
    },
    "states": {
      "en": [
        "Default",
        "Hover / focus",
        "Active / selected",
        "Disabled / empty"
      ],
      "ru": [
        "По умолчанию",
        "Наведение / focus",
        "Активно / выбрано",
        "Disabled / empty"
      ]
    },
    "useWhen": {
      "en": [
        "Dominant first viewport with message and one CTA.",
        "The pattern matches user expectations for the task"
      ],
      "ru": [
        "Доминирующий первый экран с сообщением и одним призыв.",
        "Паттерн соответствует ожиданиям пользователя"
      ]
    },
    "avoidWhen": {
      "en": [
        "A simpler control already solves the need",
        "The pattern adds chrome without clarity"
      ],
      "ru": [
        "Более простой контроль уже решает задачу",
        "Паттерн добавляет chrome без ясности"
      ]
    },
    "rules": {
      "en": [
        "Keep one job per section",
        "Prefer one accent action",
        "Support keyboard and visible focus",
        "Work in light and dark themes"
      ],
      "ru": [
        "Одна задача на секцию",
        "Один акцентный action",
        "Клавиатура и видимый focus",
        "Светлая и тёмная темы"
      ]
    },
    "responsive": {
      "en": [
        "Adapt density before inventing a new pattern",
        "Preserve 44px touch targets"
      ],
      "ru": [
        "Сначала адаптируйте плотность",
        "Сохраняйте touch target 44px"
      ]
    },
    "a11y": {
      "en": [
        "Use semantic elements",
        "Name interactive controls",
        "Do not rely on color alone",
        "Support reduced motion"
      ],
      "ru": [
        "Семантические элементы",
        "Именование контролов",
        "Не полагаться только на цвет",
        "Поддержка reduced motion"
      ]
    },
    "motion": {
      "en": [
        "Short opacity/transform transitions",
        "No decorative loops"
      ],
      "ru": [
        "Короткие opacity/transform",
        "Без декоративных циклов"
      ]
    },
    "audit": [
      {
        "bad": {
          "en": "Oversized hero with multiple CTAs and decorative motion.",
          "ru": "Oversized hero with multiple CTAs and decorative motion."
        },
        "whyBad": {
          "en": "It weakens hierarchy and increases cognitive load.",
          "ru": "Ослабляет иерархию и повышает когнитивную нагрузку."
        },
        "good": {
          "en": "One headline, one support line, one CTA, calm atmosphere.",
          "ru": "One headline, one support line, one призыв, calm atmosphere."
        },
        "whyGood": {
          "en": "It preserves calm hierarchy and clear next steps.",
          "ru": "Сохраняет спокойную иерархию и ясный следующий шаг."
        }
      }
    ],
    "usedIn": {
      "en": [
        "Landing",
        "Product page",
        "Campaign"
      ],
      "ru": [
        "Лендинг",
        "Страница продукта",
        "Кампания"
      ]
    },
    "uses": {
      "en": [
        "Headline",
        "Support text",
        "Primary CTA",
        "Atmosphere media"
      ],
      "ru": [
        "Заголовок",
        "Поддержка",
        "Primary призыв",
        "Атмосферное медиа"
      ]
    },
    "commonMistakes": [
      {
        "title": {
          "en": "Hierarchy noise",
          "ru": "Шум иерархии"
        },
        "bad": {
          "en": "Oversized hero with multiple CTAs and decorative motion.",
          "ru": "Oversized hero with multiple CTAs and decorative motion."
        },
        "good": {
          "en": "One headline, one support line, one CTA, calm atmosphere.",
          "ru": "One headline, one support line, one призыв, calm atmosphere."
        }
      },
      {
        "title": {
          "en": "Missing semantics",
          "ru": "Нет семантики"
        },
        "bad": {
          "en": "Div-only interactive elements.",
          "ru": "Интерактив только на div."
        },
        "good": {
          "en": "Buttons, links, and landmarks.",
          "ru": "Buttons, links и landmarks."
        }
      },
      {
        "title": {
          "en": "Hover dependence",
          "ru": "Зависимость от hover"
        },
        "bad": {
          "en": "Critical action appears only on hover.",
          "ru": "Критичное действие только при hover."
        },
        "good": {
          "en": "Action available to touch and keyboard.",
          "ru": "Действие доступно touch и keyboard."
        }
      },
      {
        "title": {
          "en": "Color-only state",
          "ru": "Состояние только цветом"
        },
        "bad": {
          "en": "Error/active shown only by hue.",
          "ru": "Ошибка/active только оттенком."
        },
        "good": {
          "en": "Text, icon, or structural cue included.",
          "ru": "Есть текст, иконка или структурный признак."
        }
      },
      {
        "title": {
          "en": "Motion without meaning",
          "ru": "Движение без смысла"
        },
        "bad": {
          "en": "Decorative animation on every mount.",
          "ru": "Декоративная анимация при каждом появлении."
        },
        "good": {
          "en": "Motion only explains state change.",
          "ru": "Движение только объясняет смену состояния."
        }
      }
    ],
    "aiPrompt": {
      "en": "Create a Hero interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript.",
      "ru": "Создай интерфейс «Hero» по Layered Interface Method (LIM).\n\nТребования:\n- спокойная визуальная иерархия;\n- семантический HTML;\n- доступная клавиатурная навигация;\n- видимый focus;\n- светлая и тёмная темы;\n- touch target минимум 44px;\n- сдержанные переходы;\n- HTML, CSS и vanilla JavaScript."
    }
  },
  "feature-grid": {
    "premium": true,
    "definition": {
      "en": "Modular grid of product capabilities.",
      "ru": "Модульная сетка возможностей продукта."
    },
    "anatomy": {
      "en": [
        "Feature title",
        "Short description",
        "Optional icon",
        "Spacing rhythm",
        "State feedback"
      ],
      "ru": [
        "Заголовок фичи",
        "Короткое описание",
        "Опциональная иконка",
        "Ритм отступов",
        "Обратная связь состояний"
      ]
    },
    "variants": {
      "en": [
        "Default Feature Grid",
        "Compact Feature Grid"
      ],
      "ru": [
        "Базовый Feature Grid",
        "Компактный Feature Grid"
      ]
    },
    "states": {
      "en": [
        "Default",
        "Hover / focus",
        "Active / selected",
        "Disabled / empty"
      ],
      "ru": [
        "По умолчанию",
        "Наведение / focus",
        "Активно / выбрано",
        "Disabled / empty"
      ]
    },
    "useWhen": {
      "en": [
        "Modular grid of product capabilities.",
        "The pattern matches user expectations for the task"
      ],
      "ru": [
        "Модульная сетка возможностей продукта.",
        "Паттерн соответствует ожиданиям пользователя"
      ]
    },
    "avoidWhen": {
      "en": [
        "A simpler control already solves the need",
        "The pattern adds chrome without clarity"
      ],
      "ru": [
        "Более простой контроль уже решает задачу",
        "Паттерн добавляет chrome без ясности"
      ]
    },
    "rules": {
      "en": [
        "Keep one job per section",
        "Prefer one accent action",
        "Support keyboard and visible focus",
        "Work in light and dark themes"
      ],
      "ru": [
        "Одна задача на секцию",
        "Один акцентный action",
        "Клавиатура и видимый focus",
        "Светлая и тёмная темы"
      ]
    },
    "responsive": {
      "en": [
        "Adapt density before inventing a new pattern",
        "Preserve 44px touch targets"
      ],
      "ru": [
        "Сначала адаптируйте плотность",
        "Сохраняйте touch target 44px"
      ]
    },
    "a11y": {
      "en": [
        "Use semantic elements",
        "Name interactive controls",
        "Do not rely on color alone",
        "Support reduced motion"
      ],
      "ru": [
        "Семантические элементы",
        "Именование контролов",
        "Не полагаться только на цвет",
        "Поддержка reduced motion"
      ]
    },
    "motion": {
      "en": [
        "Short opacity/transform transitions",
        "No decorative loops"
      ],
      "ru": [
        "Короткие opacity/transform",
        "Без декоративных циклов"
      ]
    },
    "audit": [
      {
        "bad": {
          "en": "Dense paragraphs in every cell.",
          "ru": "Dense paragraphs in every cell."
        },
        "whyBad": {
          "en": "It weakens hierarchy and increases cognitive load.",
          "ru": "Ослабляет иерархию и повышает когнитивную нагрузку."
        },
        "good": {
          "en": "Equal weight cards with scannable one-liners.",
          "ru": "Equal weight cards with scannable one-liners."
        },
        "whyGood": {
          "en": "It preserves calm hierarchy and clear next steps.",
          "ru": "Сохраняет спокойную иерархию и ясный следующий шаг."
        }
      }
    ],
    "usedIn": {
      "en": [
        "Marketing",
        "Product",
        "Pricing adjacent"
      ],
      "ru": [
        "Маркетинг",
        "Продукт",
        "Рядом с pricing"
      ]
    },
    "uses": {
      "en": [
        "Feature title",
        "Short description",
        "Optional icon"
      ],
      "ru": [
        "Заголовок фичи",
        "Короткое описание",
        "Опциональная иконка"
      ]
    },
    "commonMistakes": [
      {
        "title": {
          "en": "Hierarchy noise",
          "ru": "Шум иерархии"
        },
        "bad": {
          "en": "Dense paragraphs in every cell.",
          "ru": "Dense paragraphs in every cell."
        },
        "good": {
          "en": "Equal weight cards with scannable one-liners.",
          "ru": "Equal weight cards with scannable one-liners."
        }
      },
      {
        "title": {
          "en": "Missing semantics",
          "ru": "Нет семантики"
        },
        "bad": {
          "en": "Div-only interactive elements.",
          "ru": "Интерактив только на div."
        },
        "good": {
          "en": "Buttons, links, and landmarks.",
          "ru": "Buttons, links и landmarks."
        }
      },
      {
        "title": {
          "en": "Hover dependence",
          "ru": "Зависимость от hover"
        },
        "bad": {
          "en": "Critical action appears only on hover.",
          "ru": "Критичное действие только при hover."
        },
        "good": {
          "en": "Action available to touch and keyboard.",
          "ru": "Действие доступно touch и keyboard."
        }
      },
      {
        "title": {
          "en": "Color-only state",
          "ru": "Состояние только цветом"
        },
        "bad": {
          "en": "Error/active shown only by hue.",
          "ru": "Ошибка/active только оттенком."
        },
        "good": {
          "en": "Text, icon, or structural cue included.",
          "ru": "Есть текст, иконка или структурный признак."
        }
      },
      {
        "title": {
          "en": "Motion without meaning",
          "ru": "Движение без смысла"
        },
        "bad": {
          "en": "Decorative animation on every mount.",
          "ru": "Декоративная анимация при каждом появлении."
        },
        "good": {
          "en": "Motion only explains state change.",
          "ru": "Движение только объясняет смену состояния."
        }
      }
    ],
    "aiPrompt": {
      "en": "Create a Feature Grid interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript.",
      "ru": "Создай интерфейс «Feature Grid» по Layered Interface Method (LIM).\n\nТребования:\n- спокойная визуальная иерархия;\n- семантический HTML;\n- доступная клавиатурная навигация;\n- видимый focus;\n- светлая и тёмная темы;\n- touch target минимум 44px;\n- сдержанные переходы;\n- HTML, CSS и vanilla JavaScript."
    }
  },
  "pricing": {
    "premium": true,
    "definition": {
      "en": "Plan comparison oriented to conversion.",
      "ru": "Сравнение тарифов, ориентированное на конверсию."
    },
    "anatomy": {
      "en": [
        "Plan name",
        "Price",
        "Features",
        "CTA",
        "Spacing rhythm",
        "State feedback"
      ],
      "ru": [
        "Название плана",
        "Цена",
        "Возможности",
        "призыв",
        "Ритм отступов",
        "Обратная связь состояний"
      ]
    },
    "variants": {
      "en": [
        "Default Pricing",
        "Compact Pricing"
      ],
      "ru": [
        "Базовый Pricing",
        "Компактный Pricing"
      ]
    },
    "states": {
      "en": [
        "Default",
        "Hover / focus",
        "Active / selected",
        "Disabled / empty"
      ],
      "ru": [
        "По умолчанию",
        "Наведение / focus",
        "Активно / выбрано",
        "Disabled / empty"
      ]
    },
    "useWhen": {
      "en": [
        "Plan comparison oriented to conversion.",
        "The pattern matches user expectations for the task"
      ],
      "ru": [
        "Сравнение тарифов, ориентированное на конверсию.",
        "Паттерн соответствует ожиданиям пользователя"
      ]
    },
    "avoidWhen": {
      "en": [
        "A simpler control already solves the need",
        "The pattern adds chrome without clarity"
      ],
      "ru": [
        "Более простой контроль уже решает задачу",
        "Паттерн добавляет chrome без ясности"
      ]
    },
    "rules": {
      "en": [
        "Keep one job per section",
        "Prefer one accent action",
        "Support keyboard and visible focus",
        "Work in light and dark themes"
      ],
      "ru": [
        "Одна задача на секцию",
        "Один акцентный action",
        "Клавиатура и видимый focus",
        "Светлая и тёмная темы"
      ]
    },
    "responsive": {
      "en": [
        "Adapt density before inventing a new pattern",
        "Preserve 44px touch targets"
      ],
      "ru": [
        "Сначала адаптируйте плотность",
        "Сохраняйте touch target 44px"
      ]
    },
    "a11y": {
      "en": [
        "Use semantic elements",
        "Name interactive controls",
        "Do not rely on color alone",
        "Support reduced motion"
      ],
      "ru": [
        "Семантические элементы",
        "Именование контролов",
        "Не полагаться только на цвет",
        "Поддержка reduced motion"
      ]
    },
    "motion": {
      "en": [
        "Short opacity/transform transitions",
        "No decorative loops"
      ],
      "ru": [
        "Короткие opacity/transform",
        "Без декоративных циклов"
      ]
    },
    "audit": [
      {
        "bad": {
          "en": "Every plan visually screams equally.",
          "ru": "Every plan visually screams equally."
        },
        "whyBad": {
          "en": "It weakens hierarchy and increases cognitive load.",
          "ru": "Ослабляет иерархию и повышает когнитивную нагрузку."
        },
        "good": {
          "en": "One recommended plan with quiet alternatives.",
          "ru": "One recommended plan with quiet alternatives."
        },
        "whyGood": {
          "en": "It preserves calm hierarchy and clear next steps.",
          "ru": "Сохраняет спокойную иерархию и ясный следующий шаг."
        }
      }
    ],
    "usedIn": {
      "en": [
        "SaaS",
        "Subscriptions",
        "Commerce"
      ],
      "ru": [
        "SaaS",
        "Подписки",
        "Коммерция"
      ]
    },
    "uses": {
      "en": [
        "Plan name",
        "Price",
        "Features",
        "CTA"
      ],
      "ru": [
        "Название плана",
        "Цена",
        "Возможности",
        "призыв"
      ]
    },
    "commonMistakes": [
      {
        "title": {
          "en": "Hierarchy noise",
          "ru": "Шум иерархии"
        },
        "bad": {
          "en": "Every plan visually screams equally.",
          "ru": "Every plan visually screams equally."
        },
        "good": {
          "en": "One recommended plan with quiet alternatives.",
          "ru": "One recommended plan with quiet alternatives."
        }
      },
      {
        "title": {
          "en": "Missing semantics",
          "ru": "Нет семантики"
        },
        "bad": {
          "en": "Div-only interactive elements.",
          "ru": "Интерактив только на div."
        },
        "good": {
          "en": "Buttons, links, and landmarks.",
          "ru": "Buttons, links и landmarks."
        }
      },
      {
        "title": {
          "en": "Hover dependence",
          "ru": "Зависимость от hover"
        },
        "bad": {
          "en": "Critical action appears only on hover.",
          "ru": "Критичное действие только при hover."
        },
        "good": {
          "en": "Action available to touch and keyboard.",
          "ru": "Действие доступно touch и keyboard."
        }
      },
      {
        "title": {
          "en": "Color-only state",
          "ru": "Состояние только цветом"
        },
        "bad": {
          "en": "Error/active shown only by hue.",
          "ru": "Ошибка/active только оттенком."
        },
        "good": {
          "en": "Text, icon, or structural cue included.",
          "ru": "Есть текст, иконка или структурный признак."
        }
      },
      {
        "title": {
          "en": "Motion without meaning",
          "ru": "Движение без смысла"
        },
        "bad": {
          "en": "Decorative animation on every mount.",
          "ru": "Декоративная анимация при каждом появлении."
        },
        "good": {
          "en": "Motion only explains state change.",
          "ru": "Движение только объясняет смену состояния."
        }
      }
    ],
    "aiPrompt": {
      "en": "Create a Pricing interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript.",
      "ru": "Создай интерфейс «Pricing» по Layered Interface Method (LIM).\n\nТребования:\n- спокойная визуальная иерархия;\n- семантический HTML;\n- доступная клавиатурная навигация;\n- видимый focus;\n- светлая и тёмная темы;\n- touch target минимум 44px;\n- сдержанные переходы;\n- HTML, CSS и vanilla JavaScript."
    }
  },
  "faq": {
    "premium": true,
    "definition": {
      "en": "Expandable answers to common questions.",
      "ru": "Раскрывающиеся ответы на частые вопросы."
    },
    "anatomy": {
      "en": [
        "Question",
        "Answer panel",
        "Expand control",
        "Spacing rhythm",
        "State feedback"
      ],
      "ru": [
        "Вопрос",
        "Панель ответа",
        "Контрол раскрытия",
        "Ритм отступов",
        "Обратная связь состояний"
      ]
    },
    "variants": {
      "en": [
        "Default FAQ",
        "Compact FAQ"
      ],
      "ru": [
        "Базовый FAQ",
        "Компактный FAQ"
      ]
    },
    "states": {
      "en": [
        "Default",
        "Hover / focus",
        "Active / selected",
        "Disabled / empty"
      ],
      "ru": [
        "По умолчанию",
        "Наведение / focus",
        "Активно / выбрано",
        "Disabled / empty"
      ]
    },
    "useWhen": {
      "en": [
        "Expandable answers to common questions.",
        "The pattern matches user expectations for the task"
      ],
      "ru": [
        "Раскрывающиеся ответы на частые вопросы.",
        "Паттерн соответствует ожиданиям пользователя"
      ]
    },
    "avoidWhen": {
      "en": [
        "A simpler control already solves the need",
        "The pattern adds chrome without clarity"
      ],
      "ru": [
        "Более простой контроль уже решает задачу",
        "Паттерн добавляет chrome без ясности"
      ]
    },
    "rules": {
      "en": [
        "Keep one job per section",
        "Prefer one accent action",
        "Support keyboard and visible focus",
        "Work in light and dark themes"
      ],
      "ru": [
        "Одна задача на секцию",
        "Один акцентный action",
        "Клавиатура и видимый focus",
        "Светлая и тёмная темы"
      ]
    },
    "responsive": {
      "en": [
        "Adapt density before inventing a new pattern",
        "Preserve 44px touch targets"
      ],
      "ru": [
        "Сначала адаптируйте плотность",
        "Сохраняйте touch target 44px"
      ]
    },
    "a11y": {
      "en": [
        "Use semantic elements",
        "Name interactive controls",
        "Do not rely on color alone",
        "Support reduced motion"
      ],
      "ru": [
        "Семантические элементы",
        "Именование контролов",
        "Не полагаться только на цвет",
        "Поддержка reduced motion"
      ]
    },
    "motion": {
      "en": [
        "Short opacity/transform transitions",
        "No decorative loops"
      ],
      "ru": [
        "Короткие opacity/transform",
        "Без декоративных циклов"
      ]
    },
    "audit": [
      {
        "bad": {
          "en": "All panels open at once with no semantics.",
          "ru": "All panels open at once with no semantics."
        },
        "whyBad": {
          "en": "It weakens hierarchy and increases cognitive load.",
          "ru": "Ослабляет иерархию и повышает когнитивную нагрузку."
        },
        "good": {
          "en": "Native disclosure or buttons with aria-expanded.",
          "ru": "Native disclosure or buttons with aria-expanded."
        },
        "whyGood": {
          "en": "It preserves calm hierarchy and clear next steps.",
          "ru": "Сохраняет спокойную иерархию и ясный следующий шаг."
        }
      }
    ],
    "usedIn": {
      "en": [
        "Marketing",
        "Support",
        "Checkout assist"
      ],
      "ru": [
        "Маркетинг",
        "Поддержка",
        "Помощь в checkout"
      ]
    },
    "uses": {
      "en": [
        "Question",
        "Answer panel",
        "Expand control"
      ],
      "ru": [
        "Вопрос",
        "Панель ответа",
        "Контрол раскрытия"
      ]
    },
    "commonMistakes": [
      {
        "title": {
          "en": "Hierarchy noise",
          "ru": "Шум иерархии"
        },
        "bad": {
          "en": "All panels open at once with no semantics.",
          "ru": "All panels open at once with no semantics."
        },
        "good": {
          "en": "Native disclosure or buttons with aria-expanded.",
          "ru": "Native disclosure or buttons with aria-expanded."
        }
      },
      {
        "title": {
          "en": "Missing semantics",
          "ru": "Нет семантики"
        },
        "bad": {
          "en": "Div-only interactive elements.",
          "ru": "Интерактив только на div."
        },
        "good": {
          "en": "Buttons, links, and landmarks.",
          "ru": "Buttons, links и landmarks."
        }
      },
      {
        "title": {
          "en": "Hover dependence",
          "ru": "Зависимость от hover"
        },
        "bad": {
          "en": "Critical action appears only on hover.",
          "ru": "Критичное действие только при hover."
        },
        "good": {
          "en": "Action available to touch and keyboard.",
          "ru": "Действие доступно touch и keyboard."
        }
      },
      {
        "title": {
          "en": "Color-only state",
          "ru": "Состояние только цветом"
        },
        "bad": {
          "en": "Error/active shown only by hue.",
          "ru": "Ошибка/active только оттенком."
        },
        "good": {
          "en": "Text, icon, or structural cue included.",
          "ru": "Есть текст, иконка или структурный признак."
        }
      },
      {
        "title": {
          "en": "Motion without meaning",
          "ru": "Движение без смысла"
        },
        "bad": {
          "en": "Decorative animation on every mount.",
          "ru": "Декоративная анимация при каждом появлении."
        },
        "good": {
          "en": "Motion only explains state change.",
          "ru": "Движение только объясняет смену состояния."
        }
      }
    ],
    "aiPrompt": {
      "en": "Create a FAQ interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript.",
      "ru": "Создай интерфейс «FAQ» по Layered Interface Method (LIM).\n\nТребования:\n- спокойная визуальная иерархия;\n- семантический HTML;\n- доступная клавиатурная навигация;\n- видимый focus;\n- светлая и тёмная темы;\n- touch target минимум 44px;\n- сдержанные переходы;\n- HTML, CSS и vanilla JavaScript."
    }
  },
  "cta": {
    "premium": true,
    "definition": {
      "en": "Focused conversion block with one next step.",
      "ru": "Сфокусированный блок конверсии с одним следующим шагом."
    },
    "anatomy": {
      "en": [
        "Message",
        "Support",
        "Primary action",
        "Spacing rhythm",
        "State feedback"
      ],
      "ru": [
        "Сообщение",
        "Поддержка",
        "Основное действие",
        "Ритм отступов",
        "Обратная связь состояний"
      ]
    },
    "variants": {
      "en": [
        "Default CTA",
        "Compact CTA"
      ],
      "ru": [
        "Базовый призыв",
        "Компактный призыв"
      ]
    },
    "states": {
      "en": [
        "Default",
        "Hover / focus",
        "Active / selected",
        "Disabled / empty"
      ],
      "ru": [
        "По умолчанию",
        "Наведение / focus",
        "Активно / выбрано",
        "Disabled / empty"
      ]
    },
    "useWhen": {
      "en": [
        "Focused conversion block with one next step.",
        "The pattern matches user expectations for the task"
      ],
      "ru": [
        "Сфокусированный блок конверсии с одним следующим шагом.",
        "Паттерн соответствует ожиданиям пользователя"
      ]
    },
    "avoidWhen": {
      "en": [
        "A simpler control already solves the need",
        "The pattern adds chrome without clarity"
      ],
      "ru": [
        "Более простой контроль уже решает задачу",
        "Паттерн добавляет chrome без ясности"
      ]
    },
    "rules": {
      "en": [
        "Keep one job per section",
        "Prefer one accent action",
        "Support keyboard and visible focus",
        "Work in light and dark themes"
      ],
      "ru": [
        "Одна задача на секцию",
        "Один акцентный action",
        "Клавиатура и видимый focus",
        "Светлая и тёмная темы"
      ]
    },
    "responsive": {
      "en": [
        "Adapt density before inventing a new pattern",
        "Preserve 44px touch targets"
      ],
      "ru": [
        "Сначала адаптируйте плотность",
        "Сохраняйте touch target 44px"
      ]
    },
    "a11y": {
      "en": [
        "Use semantic elements",
        "Name interactive controls",
        "Do not rely on color alone",
        "Support reduced motion"
      ],
      "ru": [
        "Семантические элементы",
        "Именование контролов",
        "Не полагаться только на цвет",
        "Поддержка reduced motion"
      ]
    },
    "motion": {
      "en": [
        "Short opacity/transform transitions",
        "No decorative loops"
      ],
      "ru": [
        "Короткие opacity/transform",
        "Без декоративных циклов"
      ]
    },
    "audit": [
      {
        "bad": {
          "en": "Two primary buttons of equal weight.",
          "ru": "Two primary buttons of equal weight."
        },
        "whyBad": {
          "en": "It weakens hierarchy and increases cognitive load.",
          "ru": "Ослабляет иерархию и повышает когнитивную нагрузку."
        },
        "good": {
          "en": "One dominant action, optional quiet secondary.",
          "ru": "One dominant action, optional quiet secondary."
        },
        "whyGood": {
          "en": "It preserves calm hierarchy and clear next steps.",
          "ru": "Сохраняет спокойную иерархию и ясный следующий шаг."
        }
      }
    ],
    "usedIn": {
      "en": [
        "Landing",
        "Footer",
        "Empty states"
      ],
      "ru": [
        "Лендинг",
        "Footer",
        "Empty states"
      ]
    },
    "uses": {
      "en": [
        "Message",
        "Support",
        "Primary action"
      ],
      "ru": [
        "Сообщение",
        "Поддержка",
        "Основное действие"
      ]
    },
    "commonMistakes": [
      {
        "title": {
          "en": "Hierarchy noise",
          "ru": "Шум иерархии"
        },
        "bad": {
          "en": "Two primary buttons of equal weight.",
          "ru": "Two primary buttons of equal weight."
        },
        "good": {
          "en": "One dominant action, optional quiet secondary.",
          "ru": "One dominant action, optional quiet secondary."
        }
      },
      {
        "title": {
          "en": "Missing semantics",
          "ru": "Нет семантики"
        },
        "bad": {
          "en": "Div-only interactive elements.",
          "ru": "Интерактив только на div."
        },
        "good": {
          "en": "Buttons, links, and landmarks.",
          "ru": "Buttons, links и landmarks."
        }
      },
      {
        "title": {
          "en": "Hover dependence",
          "ru": "Зависимость от hover"
        },
        "bad": {
          "en": "Critical action appears only on hover.",
          "ru": "Критичное действие только при hover."
        },
        "good": {
          "en": "Action available to touch and keyboard.",
          "ru": "Действие доступно touch и keyboard."
        }
      },
      {
        "title": {
          "en": "Color-only state",
          "ru": "Состояние только цветом"
        },
        "bad": {
          "en": "Error/active shown only by hue.",
          "ru": "Ошибка/active только оттенком."
        },
        "good": {
          "en": "Text, icon, or structural cue included.",
          "ru": "Есть текст, иконка или структурный признак."
        }
      },
      {
        "title": {
          "en": "Motion without meaning",
          "ru": "Движение без смысла"
        },
        "bad": {
          "en": "Decorative animation on every mount.",
          "ru": "Декоративная анимация при каждом появлении."
        },
        "good": {
          "en": "Motion only explains state change.",
          "ru": "Движение только объясняет смену состояния."
        }
      }
    ],
    "aiPrompt": {
      "en": "Create a CTA interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript.",
      "ru": "Создай интерфейс «призыв» по Layered Interface Method (LIM).\n\nТребования:\n- спокойная визуальная иерархия;\n- семантический HTML;\n- доступная клавиатурная навигация;\n- видимый focus;\n- светлая и тёмная темы;\n- touch target минимум 44px;\n- сдержанные переходы;\n- HTML, CSS и vanilla JavaScript."
    }
  },
  "sidebar": {
    "premium": true,
    "definition": {
      "en": "Persistent vertical navigation for apps and docs.",
      "ru": "Постоянная вертикальная навигация для приложений и документации."
    },
    "anatomy": {
      "en": [
        "Section groups",
        "Current item",
        "Collapse control",
        "Spacing rhythm",
        "State feedback"
      ],
      "ru": [
        "Группы разделов",
        "Текущий пункт",
        "Сворачивание",
        "Ритм отступов",
        "Обратная связь состояний"
      ]
    },
    "variants": {
      "en": [
        "Default Sidebar",
        "Compact Sidebar"
      ],
      "ru": [
        "Базовый Sidebar",
        "Компактный Sidebar"
      ]
    },
    "states": {
      "en": [
        "Default",
        "Hover / focus",
        "Active / selected",
        "Disabled / empty"
      ],
      "ru": [
        "По умолчанию",
        "Наведение / focus",
        "Активно / выбрано",
        "Disabled / empty"
      ]
    },
    "useWhen": {
      "en": [
        "Persistent vertical navigation for apps and docs.",
        "The pattern matches user expectations for the task"
      ],
      "ru": [
        "Постоянная вертикальная навигация для приложений и документации.",
        "Паттерн соответствует ожиданиям пользователя"
      ]
    },
    "avoidWhen": {
      "en": [
        "A simpler control already solves the need",
        "The pattern adds chrome without clarity"
      ],
      "ru": [
        "Более простой контроль уже решает задачу",
        "Паттерн добавляет chrome без ясности"
      ]
    },
    "rules": {
      "en": [
        "Keep one job per section",
        "Prefer one accent action",
        "Support keyboard and visible focus",
        "Work in light and dark themes"
      ],
      "ru": [
        "Одна задача на секцию",
        "Один акцентный action",
        "Клавиатура и видимый focus",
        "Светлая и тёмная темы"
      ]
    },
    "responsive": {
      "en": [
        "Adapt density before inventing a new pattern",
        "Preserve 44px touch targets"
      ],
      "ru": [
        "Сначала адаптируйте плотность",
        "Сохраняйте touch target 44px"
      ]
    },
    "a11y": {
      "en": [
        "Use semantic elements",
        "Name interactive controls",
        "Do not rely on color alone",
        "Support reduced motion"
      ],
      "ru": [
        "Семантические элементы",
        "Именование контролов",
        "Не полагаться только на цвет",
        "Поддержка reduced motion"
      ]
    },
    "motion": {
      "en": [
        "Short opacity/transform transitions",
        "No decorative loops"
      ],
      "ru": [
        "Короткие opacity/transform",
        "Без декоративных циклов"
      ]
    },
    "audit": [
      {
        "bad": {
          "en": "Deep trees without current marking.",
          "ru": "Deep trees without current marking."
        },
        "whyBad": {
          "en": "It weakens hierarchy and increases cognitive load.",
          "ru": "Ослабляет иерархию и повышает когнитивную нагрузку."
        },
        "good": {
          "en": "Clear groups and aria-current on the active item.",
          "ru": "Clear groups and aria-current on the active item."
        },
        "whyGood": {
          "en": "It preserves calm hierarchy and clear next steps.",
          "ru": "Сохраняет спокойную иерархию и ясный следующий шаг."
        }
      }
    ],
    "usedIn": {
      "en": [
        "Documentation",
        "Dashboard",
        "Settings"
      ],
      "ru": [
        "Документация",
        "Dashboard",
        "Настройки"
      ]
    },
    "uses": {
      "en": [
        "Section groups",
        "Current item",
        "Collapse control"
      ],
      "ru": [
        "Группы разделов",
        "Текущий пункт",
        "Сворачивание"
      ]
    },
    "commonMistakes": [
      {
        "title": {
          "en": "Hierarchy noise",
          "ru": "Шум иерархии"
        },
        "bad": {
          "en": "Deep trees without current marking.",
          "ru": "Deep trees without current marking."
        },
        "good": {
          "en": "Clear groups and aria-current on the active item.",
          "ru": "Clear groups and aria-current on the active item."
        }
      },
      {
        "title": {
          "en": "Missing semantics",
          "ru": "Нет семантики"
        },
        "bad": {
          "en": "Div-only interactive elements.",
          "ru": "Интерактив только на div."
        },
        "good": {
          "en": "Buttons, links, and landmarks.",
          "ru": "Buttons, links и landmarks."
        }
      },
      {
        "title": {
          "en": "Hover dependence",
          "ru": "Зависимость от hover"
        },
        "bad": {
          "en": "Critical action appears only on hover.",
          "ru": "Критичное действие только при hover."
        },
        "good": {
          "en": "Action available to touch and keyboard.",
          "ru": "Действие доступно touch и keyboard."
        }
      },
      {
        "title": {
          "en": "Color-only state",
          "ru": "Состояние только цветом"
        },
        "bad": {
          "en": "Error/active shown only by hue.",
          "ru": "Ошибка/active только оттенком."
        },
        "good": {
          "en": "Text, icon, or structural cue included.",
          "ru": "Есть текст, иконка или структурный признак."
        }
      },
      {
        "title": {
          "en": "Motion without meaning",
          "ru": "Движение без смысла"
        },
        "bad": {
          "en": "Decorative animation on every mount.",
          "ru": "Декоративная анимация при каждом появлении."
        },
        "good": {
          "en": "Motion only explains state change.",
          "ru": "Движение только объясняет смену состояния."
        }
      }
    ],
    "aiPrompt": {
      "en": "Create a Sidebar interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript.",
      "ru": "Создай интерфейс «Sidebar» по Layered Interface Method (LIM).\n\nТребования:\n- спокойная визуальная иерархия;\n- семантический HTML;\n- доступная клавиатурная навигация;\n- видимый focus;\n- светлая и тёмная темы;\n- touch target минимум 44px;\n- сдержанные переходы;\n- HTML, CSS и vanilla JavaScript."
    }
  },
  "search-bar": {
    "premium": true,
    "definition": {
      "en": "Primary query field for discovery.",
      "ru": "Основное поле запроса для поиска."
    },
    "anatomy": {
      "en": [
        "Input",
        "Submit/clear",
        "Optional shortcut hint",
        "Spacing rhythm",
        "State feedback"
      ],
      "ru": [
        "Input",
        "Submit/clear",
        "Подсказка шортката",
        "Ритм отступов",
        "Обратная связь состояний"
      ]
    },
    "variants": {
      "en": [
        "Default Search Bar",
        "Compact Search Bar"
      ],
      "ru": [
        "Базовый Search Bar",
        "Компактный Search Bar"
      ]
    },
    "states": {
      "en": [
        "Default",
        "Hover / focus",
        "Active / selected",
        "Disabled / empty"
      ],
      "ru": [
        "По умолчанию",
        "Наведение / focus",
        "Активно / выбрано",
        "Disabled / empty"
      ]
    },
    "useWhen": {
      "en": [
        "Primary query field for discovery.",
        "The pattern matches user expectations for the task"
      ],
      "ru": [
        "Основное поле запроса для поиска.",
        "Паттерн соответствует ожиданиям пользователя"
      ]
    },
    "avoidWhen": {
      "en": [
        "A simpler control already solves the need",
        "The pattern adds chrome without clarity"
      ],
      "ru": [
        "Более простой контроль уже решает задачу",
        "Паттерн добавляет chrome без ясности"
      ]
    },
    "rules": {
      "en": [
        "Keep one job per section",
        "Prefer one accent action",
        "Support keyboard and visible focus",
        "Work in light and dark themes"
      ],
      "ru": [
        "Одна задача на секцию",
        "Один акцентный action",
        "Клавиатура и видимый focus",
        "Светлая и тёмная темы"
      ]
    },
    "responsive": {
      "en": [
        "Adapt density before inventing a new pattern",
        "Preserve 44px touch targets"
      ],
      "ru": [
        "Сначала адаптируйте плотность",
        "Сохраняйте touch target 44px"
      ]
    },
    "a11y": {
      "en": [
        "Use semantic elements",
        "Name interactive controls",
        "Do not rely on color alone",
        "Support reduced motion"
      ],
      "ru": [
        "Семантические элементы",
        "Именование контролов",
        "Не полагаться только на цвет",
        "Поддержка reduced motion"
      ]
    },
    "motion": {
      "en": [
        "Short opacity/transform transitions",
        "No decorative loops"
      ],
      "ru": [
        "Короткие opacity/transform",
        "Без декоративных циклов"
      ]
    },
    "audit": [
      {
        "bad": {
          "en": "Placeholder-only labeling.",
          "ru": "Placeholder-only labeling."
        },
        "whyBad": {
          "en": "It weakens hierarchy and increases cognitive load.",
          "ru": "Ослабляет иерархию и повышает когнитивную нагрузку."
        },
        "good": {
          "en": "Visible label or aria-label plus keyboard submit.",
          "ru": "Visible label or aria-label plus keyboard submit."
        },
        "whyGood": {
          "en": "It preserves calm hierarchy and clear next steps.",
          "ru": "Сохраняет спокойную иерархию и ясный следующий шаг."
        }
      }
    ],
    "usedIn": {
      "en": [
        "Header",
        "Library",
        "Docs",
        "Commerce"
      ],
      "ru": [
        "Шапка",
        "Библиотека",
        "Docs",
        "Коммерция"
      ]
    },
    "uses": {
      "en": [
        "Input",
        "Submit/clear",
        "Optional shortcut hint"
      ],
      "ru": [
        "Input",
        "Submit/clear",
        "Подсказка шортката"
      ]
    },
    "commonMistakes": [
      {
        "title": {
          "en": "Hierarchy noise",
          "ru": "Шум иерархии"
        },
        "bad": {
          "en": "Placeholder-only labeling.",
          "ru": "Placeholder-only labeling."
        },
        "good": {
          "en": "Visible label or aria-label plus keyboard submit.",
          "ru": "Visible label or aria-label plus keyboard submit."
        }
      },
      {
        "title": {
          "en": "Missing semantics",
          "ru": "Нет семантики"
        },
        "bad": {
          "en": "Div-only interactive elements.",
          "ru": "Интерактив только на div."
        },
        "good": {
          "en": "Buttons, links, and landmarks.",
          "ru": "Buttons, links и landmarks."
        }
      },
      {
        "title": {
          "en": "Hover dependence",
          "ru": "Зависимость от hover"
        },
        "bad": {
          "en": "Critical action appears only on hover.",
          "ru": "Критичное действие только при hover."
        },
        "good": {
          "en": "Action available to touch and keyboard.",
          "ru": "Действие доступно touch и keyboard."
        }
      },
      {
        "title": {
          "en": "Color-only state",
          "ru": "Состояние только цветом"
        },
        "bad": {
          "en": "Error/active shown only by hue.",
          "ru": "Ошибка/active только оттенком."
        },
        "good": {
          "en": "Text, icon, or structural cue included.",
          "ru": "Есть текст, иконка или структурный признак."
        }
      },
      {
        "title": {
          "en": "Motion without meaning",
          "ru": "Движение без смысла"
        },
        "bad": {
          "en": "Decorative animation on every mount.",
          "ru": "Декоративная анимация при каждом появлении."
        },
        "good": {
          "en": "Motion only explains state change.",
          "ru": "Движение только объясняет смену состояния."
        }
      }
    ],
    "aiPrompt": {
      "en": "Create a Search Bar interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript.",
      "ru": "Создай интерфейс «Search Bar» по Layered Interface Method (LIM).\n\nТребования:\n- спокойная визуальная иерархия;\n- семантический HTML;\n- доступная клавиатурная навигация;\n- видимый focus;\n- светлая и тёмная темы;\n- touch target минимум 44px;\n- сдержанные переходы;\n- HTML, CSS и vanilla JavaScript."
    }
  },
  "input": {
    "premium": true,
    "definition": {
      "en": "Labeled single-line field with helper and error states.",
      "ru": "Поле ввода с label, подсказкой и ошибками."
    },
    "anatomy": {
      "en": [
        "Label",
        "Control",
        "Helper",
        "Error",
        "Spacing rhythm",
        "State feedback"
      ],
      "ru": [
        "Label",
        "Control",
        "Подсказка",
        "Ошибка",
        "Ритм отступов",
        "Обратная связь состояний"
      ]
    },
    "variants": {
      "en": [
        "Default Input",
        "Compact Input"
      ],
      "ru": [
        "Базовый Input",
        "Компактный Input"
      ]
    },
    "states": {
      "en": [
        "Default",
        "Hover / focus",
        "Active / selected",
        "Disabled / empty"
      ],
      "ru": [
        "По умолчанию",
        "Наведение / focus",
        "Активно / выбрано",
        "Disabled / empty"
      ]
    },
    "useWhen": {
      "en": [
        "Labeled single-line field with helper and error states.",
        "The pattern matches user expectations for the task"
      ],
      "ru": [
        "Поле ввода с label, подсказкой и ошибками.",
        "Паттерн соответствует ожиданиям пользователя"
      ]
    },
    "avoidWhen": {
      "en": [
        "A simpler control already solves the need",
        "The pattern adds chrome without clarity"
      ],
      "ru": [
        "Более простой контроль уже решает задачу",
        "Паттерн добавляет chrome без ясности"
      ]
    },
    "rules": {
      "en": [
        "Keep one job per section",
        "Prefer one accent action",
        "Support keyboard and visible focus",
        "Work in light and dark themes"
      ],
      "ru": [
        "Одна задача на секцию",
        "Один акцентный action",
        "Клавиатура и видимый focus",
        "Светлая и тёмная темы"
      ]
    },
    "responsive": {
      "en": [
        "Adapt density before inventing a new pattern",
        "Preserve 44px touch targets"
      ],
      "ru": [
        "Сначала адаптируйте плотность",
        "Сохраняйте touch target 44px"
      ]
    },
    "a11y": {
      "en": [
        "Use semantic elements",
        "Name interactive controls",
        "Do not rely on color alone",
        "Support reduced motion"
      ],
      "ru": [
        "Семантические элементы",
        "Именование контролов",
        "Не полагаться только на цвет",
        "Поддержка reduced motion"
      ]
    },
    "motion": {
      "en": [
        "Short opacity/transform transitions",
        "No decorative loops"
      ],
      "ru": [
        "Короткие opacity/transform",
        "Без декоративных циклов"
      ]
    },
    "audit": [
      {
        "bad": {
          "en": "Error shown only by red border.",
          "ru": "Error shown only by red border."
        },
        "whyBad": {
          "en": "It weakens hierarchy and increases cognitive load.",
          "ru": "Ослабляет иерархию и повышает когнитивную нагрузку."
        },
        "good": {
          "en": "Text error linked with aria-describedby.",
          "ru": "Text error linked with aria-describedby."
        },
        "whyGood": {
          "en": "It preserves calm hierarchy and clear next steps.",
          "ru": "Сохраняет спокойную иерархию и ясный следующий шаг."
        }
      }
    ],
    "usedIn": {
      "en": [
        "Forms",
        "Checkout",
        "Settings",
        "Auth"
      ],
      "ru": [
        "Формы",
        "Checkout",
        "Настройки",
        "Auth"
      ]
    },
    "uses": {
      "en": [
        "Label",
        "Control",
        "Helper",
        "Error"
      ],
      "ru": [
        "Label",
        "Control",
        "Подсказка",
        "Ошибка"
      ]
    },
    "commonMistakes": [
      {
        "title": {
          "en": "Hierarchy noise",
          "ru": "Шум иерархии"
        },
        "bad": {
          "en": "Error shown only by red border.",
          "ru": "Error shown only by red border."
        },
        "good": {
          "en": "Text error linked with aria-describedby.",
          "ru": "Text error linked with aria-describedby."
        }
      },
      {
        "title": {
          "en": "Missing semantics",
          "ru": "Нет семантики"
        },
        "bad": {
          "en": "Div-only interactive elements.",
          "ru": "Интерактив только на div."
        },
        "good": {
          "en": "Buttons, links, and landmarks.",
          "ru": "Buttons, links и landmarks."
        }
      },
      {
        "title": {
          "en": "Hover dependence",
          "ru": "Зависимость от hover"
        },
        "bad": {
          "en": "Critical action appears only on hover.",
          "ru": "Критичное действие только при hover."
        },
        "good": {
          "en": "Action available to touch and keyboard.",
          "ru": "Действие доступно touch и keyboard."
        }
      },
      {
        "title": {
          "en": "Color-only state",
          "ru": "Состояние только цветом"
        },
        "bad": {
          "en": "Error/active shown only by hue.",
          "ru": "Ошибка/active только оттенком."
        },
        "good": {
          "en": "Text, icon, or structural cue included.",
          "ru": "Есть текст, иконка или структурный признак."
        }
      },
      {
        "title": {
          "en": "Motion without meaning",
          "ru": "Движение без смысла"
        },
        "bad": {
          "en": "Decorative animation on every mount.",
          "ru": "Декоративная анимация при каждом появлении."
        },
        "good": {
          "en": "Motion only explains state change.",
          "ru": "Движение только объясняет смену состояния."
        }
      }
    ],
    "aiPrompt": {
      "en": "Create a Input interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript.",
      "ru": "Создай интерфейс «Input» по Layered Interface Method (LIM).\n\nТребования:\n- спокойная визуальная иерархия;\n- семантический HTML;\n- доступная клавиатурная навигация;\n- видимый focus;\n- светлая и тёмная темы;\n- touch target минимум 44px;\n- сдержанные переходы;\n- HTML, CSS и vanilla JavaScript."
    }
  },
  "modal": {
    "premium": true,
    "definition": {
      "en": "Blocking overlay for critical tasks.",
      "ru": "Блокирующий overlay для критичных задач."
    },
    "anatomy": {
      "en": [
        "Backdrop",
        "Dialog",
        "Title",
        "Actions",
        "Spacing rhythm",
        "State feedback"
      ],
      "ru": [
        "Backdrop",
        "Dialog",
        "Заголовок",
        "Действия",
        "Ритм отступов",
        "Обратная связь состояний"
      ]
    },
    "variants": {
      "en": [
        "Default Modal",
        "Compact Modal"
      ],
      "ru": [
        "Базовый Modal",
        "Компактный Modal"
      ]
    },
    "states": {
      "en": [
        "Default",
        "Hover / focus",
        "Active / selected",
        "Disabled / empty"
      ],
      "ru": [
        "По умолчанию",
        "Наведение / focus",
        "Активно / выбрано",
        "Disabled / empty"
      ]
    },
    "useWhen": {
      "en": [
        "Blocking overlay for critical tasks.",
        "The pattern matches user expectations for the task"
      ],
      "ru": [
        "Блокирующий overlay для критичных задач.",
        "Паттерн соответствует ожиданиям пользователя"
      ]
    },
    "avoidWhen": {
      "en": [
        "A simpler control already solves the need",
        "The pattern adds chrome without clarity"
      ],
      "ru": [
        "Более простой контроль уже решает задачу",
        "Паттерн добавляет chrome без ясности"
      ]
    },
    "rules": {
      "en": [
        "Keep one job per section",
        "Prefer one accent action",
        "Support keyboard and visible focus",
        "Work in light and dark themes"
      ],
      "ru": [
        "Одна задача на секцию",
        "Один акцентный action",
        "Клавиатура и видимый focus",
        "Светлая и тёмная темы"
      ]
    },
    "responsive": {
      "en": [
        "Adapt density before inventing a new pattern",
        "Preserve 44px touch targets"
      ],
      "ru": [
        "Сначала адаптируйте плотность",
        "Сохраняйте touch target 44px"
      ]
    },
    "a11y": {
      "en": [
        "Use semantic elements",
        "Name interactive controls",
        "Do not rely on color alone",
        "Support reduced motion"
      ],
      "ru": [
        "Семантические элементы",
        "Именование контролов",
        "Не полагаться только на цвет",
        "Поддержка reduced motion"
      ]
    },
    "motion": {
      "en": [
        "Short opacity/transform transitions",
        "No decorative loops"
      ],
      "ru": [
        "Короткие opacity/transform",
        "Без декоративных циклов"
      ]
    },
    "audit": [
      {
        "bad": {
          "en": "Content behind remains tabbable.",
          "ru": "Content behind remains tabbable."
        },
        "whyBad": {
          "en": "It weakens hierarchy and increases cognitive load.",
          "ru": "Ослабляет иерархию и повышает когнитивную нагрузку."
        },
        "good": {
          "en": "Focus trap while open, restore on close.",
          "ru": "Фокус trap while open, restore on close."
        },
        "whyGood": {
          "en": "It preserves calm hierarchy and clear next steps.",
          "ru": "Сохраняет спокойную иерархию и ясный следующий шаг."
        }
      }
    ],
    "usedIn": {
      "en": [
        "Confirmations",
        "Forms",
        "Details"
      ],
      "ru": [
        "Подтверждения",
        "Формы",
        "Детали"
      ]
    },
    "uses": {
      "en": [
        "Backdrop",
        "Dialog",
        "Title",
        "Actions"
      ],
      "ru": [
        "Backdrop",
        "Dialog",
        "Заголовок",
        "Действия"
      ]
    },
    "commonMistakes": [
      {
        "title": {
          "en": "Hierarchy noise",
          "ru": "Шум иерархии"
        },
        "bad": {
          "en": "Content behind remains tabbable.",
          "ru": "Content behind remains tabbable."
        },
        "good": {
          "en": "Focus trap while open, restore on close.",
          "ru": "Фокус trap while open, restore on close."
        }
      },
      {
        "title": {
          "en": "Missing semantics",
          "ru": "Нет семантики"
        },
        "bad": {
          "en": "Div-only interactive elements.",
          "ru": "Интерактив только на div."
        },
        "good": {
          "en": "Buttons, links, and landmarks.",
          "ru": "Buttons, links и landmarks."
        }
      },
      {
        "title": {
          "en": "Hover dependence",
          "ru": "Зависимость от hover"
        },
        "bad": {
          "en": "Critical action appears only on hover.",
          "ru": "Критичное действие только при hover."
        },
        "good": {
          "en": "Action available to touch and keyboard.",
          "ru": "Действие доступно touch и keyboard."
        }
      },
      {
        "title": {
          "en": "Color-only state",
          "ru": "Состояние только цветом"
        },
        "bad": {
          "en": "Error/active shown only by hue.",
          "ru": "Ошибка/active только оттенком."
        },
        "good": {
          "en": "Text, icon, or structural cue included.",
          "ru": "Есть текст, иконка или структурный признак."
        }
      },
      {
        "title": {
          "en": "Motion without meaning",
          "ru": "Движение без смысла"
        },
        "bad": {
          "en": "Decorative animation on every mount.",
          "ru": "Декоративная анимация при каждом появлении."
        },
        "good": {
          "en": "Motion only explains state change.",
          "ru": "Движение только объясняет смену состояния."
        }
      }
    ],
    "aiPrompt": {
      "en": "Create a Modal interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript.",
      "ru": "Создай интерфейс «Modal» по Layered Interface Method (LIM).\n\nТребования:\n- спокойная визуальная иерархия;\n- семантический HTML;\n- доступная клавиатурная навигация;\n- видимый focus;\n- светлая и тёмная темы;\n- touch target минимум 44px;\n- сдержанные переходы;\n- HTML, CSS и vanilla JavaScript."
    }
  },
  "toast": {
    "premium": true,
    "definition": {
      "en": "Brief ephemeral confirmation at the edge.",
      "ru": "Короткое подтверждение у края viewport."
    },
    "anatomy": {
      "en": [
        "Message",
        "Optional action",
        "Dismiss",
        "Spacing rhythm",
        "State feedback"
      ],
      "ru": [
        "Сообщение",
        "Опциональное действие",
        "Закрытие",
        "Ритм отступов",
        "Обратная связь состояний"
      ]
    },
    "variants": {
      "en": [
        "Default Toast",
        "Compact Toast"
      ],
      "ru": [
        "Базовый Toast",
        "Компактный Toast"
      ]
    },
    "states": {
      "en": [
        "Default",
        "Hover / focus",
        "Active / selected",
        "Disabled / empty"
      ],
      "ru": [
        "По умолчанию",
        "Наведение / focus",
        "Активно / выбрано",
        "Disabled / empty"
      ]
    },
    "useWhen": {
      "en": [
        "Brief ephemeral confirmation at the edge.",
        "The pattern matches user expectations for the task"
      ],
      "ru": [
        "Короткое подтверждение у края viewport.",
        "Паттерн соответствует ожиданиям пользователя"
      ]
    },
    "avoidWhen": {
      "en": [
        "A simpler control already solves the need",
        "The pattern adds chrome without clarity"
      ],
      "ru": [
        "Более простой контроль уже решает задачу",
        "Паттерн добавляет chrome без ясности"
      ]
    },
    "rules": {
      "en": [
        "Keep one job per section",
        "Prefer one accent action",
        "Support keyboard and visible focus",
        "Work in light and dark themes"
      ],
      "ru": [
        "Одна задача на секцию",
        "Один акцентный action",
        "Клавиатура и видимый focus",
        "Светлая и тёмная темы"
      ]
    },
    "responsive": {
      "en": [
        "Adapt density before inventing a new pattern",
        "Preserve 44px touch targets"
      ],
      "ru": [
        "Сначала адаптируйте плотность",
        "Сохраняйте touch target 44px"
      ]
    },
    "a11y": {
      "en": [
        "Use semantic elements",
        "Name interactive controls",
        "Do not rely on color alone",
        "Support reduced motion"
      ],
      "ru": [
        "Семантические элементы",
        "Именование контролов",
        "Не полагаться только на цвет",
        "Поддержка reduced motion"
      ]
    },
    "motion": {
      "en": [
        "Short opacity/transform transitions",
        "No decorative loops"
      ],
      "ru": [
        "Короткие opacity/transform",
        "Без декоративных циклов"
      ]
    },
    "audit": [
      {
        "bad": {
          "en": "Critical errors only in toasts.",
          "ru": "Critical errors only in toasts."
        },
        "whyBad": {
          "en": "It weakens hierarchy and increases cognitive load.",
          "ru": "Ослабляет иерархию и повышает когнитивную нагрузку."
        },
        "good": {
          "en": "Toasts for confirmations; errors also inline.",
          "ru": "Toasts for confirmations; errors also inline."
        },
        "whyGood": {
          "en": "It preserves calm hierarchy and clear next steps.",
          "ru": "Сохраняет спокойную иерархию и ясный следующий шаг."
        }
      }
    ],
    "usedIn": {
      "en": [
        "Forms",
        "Settings",
        "Async actions"
      ],
      "ru": [
        "Формы",
        "Настройки",
        "Асинхронные действия"
      ]
    },
    "uses": {
      "en": [
        "Message",
        "Optional action",
        "Dismiss"
      ],
      "ru": [
        "Сообщение",
        "Опциональное действие",
        "Закрытие"
      ]
    },
    "commonMistakes": [
      {
        "title": {
          "en": "Hierarchy noise",
          "ru": "Шум иерархии"
        },
        "bad": {
          "en": "Critical errors only in toasts.",
          "ru": "Critical errors only in toasts."
        },
        "good": {
          "en": "Toasts for confirmations; errors also inline.",
          "ru": "Toasts for confirmations; errors also inline."
        }
      },
      {
        "title": {
          "en": "Missing semantics",
          "ru": "Нет семантики"
        },
        "bad": {
          "en": "Div-only interactive elements.",
          "ru": "Интерактив только на div."
        },
        "good": {
          "en": "Buttons, links, and landmarks.",
          "ru": "Buttons, links и landmarks."
        }
      },
      {
        "title": {
          "en": "Hover dependence",
          "ru": "Зависимость от hover"
        },
        "bad": {
          "en": "Critical action appears only on hover.",
          "ru": "Критичное действие только при hover."
        },
        "good": {
          "en": "Action available to touch and keyboard.",
          "ru": "Действие доступно touch и keyboard."
        }
      },
      {
        "title": {
          "en": "Color-only state",
          "ru": "Состояние только цветом"
        },
        "bad": {
          "en": "Error/active shown only by hue.",
          "ru": "Ошибка/active только оттенком."
        },
        "good": {
          "en": "Text, icon, or structural cue included.",
          "ru": "Есть текст, иконка или структурный признак."
        }
      },
      {
        "title": {
          "en": "Motion without meaning",
          "ru": "Движение без смысла"
        },
        "bad": {
          "en": "Decorative animation on every mount.",
          "ru": "Декоративная анимация при каждом появлении."
        },
        "good": {
          "en": "Motion only explains state change.",
          "ru": "Движение только объясняет смену состояния."
        }
      }
    ],
    "aiPrompt": {
      "en": "Create a Toast interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript.",
      "ru": "Создай интерфейс «Toast» по Layered Interface Method (LIM).\n\nТребования:\n- спокойная визуальная иерархия;\n- семантический HTML;\n- доступная клавиатурная навигация;\n- видимый focus;\n- светлая и тёмная темы;\n- touch target минимум 44px;\n- сдержанные переходы;\n- HTML, CSS и vanilla JavaScript."
    }
  },
  "article": {
    "premium": true,
    "definition": {
      "en": "Long-form editorial layout with reading rhythm.",
      "ru": "Редакторская вёрстка длинного текста."
    },
    "anatomy": {
      "en": [
        "Title",
        "Lead",
        "Body",
        "Meta",
        "Spacing rhythm",
        "State feedback"
      ],
      "ru": [
        "Заголовок",
        "Лид",
        "Текст",
        "Мета",
        "Ритм отступов",
        "Обратная связь состояний"
      ]
    },
    "variants": {
      "en": [
        "Default Article",
        "Compact Article"
      ],
      "ru": [
        "Базовый Article",
        "Компактный Article"
      ]
    },
    "states": {
      "en": [
        "Default",
        "Hover / focus",
        "Active / selected",
        "Disabled / empty"
      ],
      "ru": [
        "По умолчанию",
        "Наведение / focus",
        "Активно / выбрано",
        "Disabled / empty"
      ]
    },
    "useWhen": {
      "en": [
        "Long-form editorial layout with reading rhythm.",
        "The pattern matches user expectations for the task"
      ],
      "ru": [
        "Редакторская вёрстка длинного текста.",
        "Паттерн соответствует ожиданиям пользователя"
      ]
    },
    "avoidWhen": {
      "en": [
        "A simpler control already solves the need",
        "The pattern adds chrome without clarity"
      ],
      "ru": [
        "Более простой контроль уже решает задачу",
        "Паттерн добавляет chrome без ясности"
      ]
    },
    "rules": {
      "en": [
        "Keep one job per section",
        "Prefer one accent action",
        "Support keyboard and visible focus",
        "Work in light and dark themes"
      ],
      "ru": [
        "Одна задача на секцию",
        "Один акцентный action",
        "Клавиатура и видимый focus",
        "Светлая и тёмная темы"
      ]
    },
    "responsive": {
      "en": [
        "Adapt density before inventing a new pattern",
        "Preserve 44px touch targets"
      ],
      "ru": [
        "Сначала адаптируйте плотность",
        "Сохраняйте touch target 44px"
      ]
    },
    "a11y": {
      "en": [
        "Use semantic elements",
        "Name interactive controls",
        "Do not rely on color alone",
        "Support reduced motion"
      ],
      "ru": [
        "Семантические элементы",
        "Именование контролов",
        "Не полагаться только на цвет",
        "Поддержка reduced motion"
      ]
    },
    "motion": {
      "en": [
        "Short opacity/transform transitions",
        "No decorative loops"
      ],
      "ru": [
        "Короткие opacity/transform",
        "Без декоративных циклов"
      ]
    },
    "audit": [
      {
        "bad": {
          "en": "Narrow measure ignored, noisy chrome.",
          "ru": "Narrow measure ignored, noisy chrome."
        },
        "whyBad": {
          "en": "It weakens hierarchy and increases cognitive load.",
          "ru": "Ослабляет иерархию и повышает когнитивную нагрузку."
        },
        "good": {
          "en": "Comfortable measure and quiet surrounding UI.",
          "ru": "Comfortable measure and quiet surrounding UI."
        },
        "whyGood": {
          "en": "It preserves calm hierarchy and clear next steps.",
          "ru": "Сохраняет спокойную иерархию и ясный следующий шаг."
        }
      }
    ],
    "usedIn": {
      "en": [
        "Blog",
        "Essays",
        "Knowledge base"
      ],
      "ru": [
        "Блог",
        "Эссе",
        "База знаний"
      ]
    },
    "uses": {
      "en": [
        "Title",
        "Lead",
        "Body",
        "Meta"
      ],
      "ru": [
        "Заголовок",
        "Лид",
        "Текст",
        "Мета"
      ]
    },
    "commonMistakes": [
      {
        "title": {
          "en": "Hierarchy noise",
          "ru": "Шум иерархии"
        },
        "bad": {
          "en": "Narrow measure ignored, noisy chrome.",
          "ru": "Narrow measure ignored, noisy chrome."
        },
        "good": {
          "en": "Comfortable measure and quiet surrounding UI.",
          "ru": "Comfortable measure and quiet surrounding UI."
        }
      },
      {
        "title": {
          "en": "Missing semantics",
          "ru": "Нет семантики"
        },
        "bad": {
          "en": "Div-only interactive elements.",
          "ru": "Интерактив только на div."
        },
        "good": {
          "en": "Buttons, links, and landmarks.",
          "ru": "Buttons, links и landmarks."
        }
      },
      {
        "title": {
          "en": "Hover dependence",
          "ru": "Зависимость от hover"
        },
        "bad": {
          "en": "Critical action appears only on hover.",
          "ru": "Критичное действие только при hover."
        },
        "good": {
          "en": "Action available to touch and keyboard.",
          "ru": "Действие доступно touch и keyboard."
        }
      },
      {
        "title": {
          "en": "Color-only state",
          "ru": "Состояние только цветом"
        },
        "bad": {
          "en": "Error/active shown only by hue.",
          "ru": "Ошибка/active только оттенком."
        },
        "good": {
          "en": "Text, icon, or structural cue included.",
          "ru": "Есть текст, иконка или структурный признак."
        }
      },
      {
        "title": {
          "en": "Motion without meaning",
          "ru": "Движение без смысла"
        },
        "bad": {
          "en": "Decorative animation on every mount.",
          "ru": "Декоративная анимация при каждом появлении."
        },
        "good": {
          "en": "Motion only explains state change.",
          "ru": "Движение только объясняет смену состояния."
        }
      }
    ],
    "aiPrompt": {
      "en": "Create a Article interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript.",
      "ru": "Создай интерфейс «Article» по Layered Interface Method (LIM).\n\nТребования:\n- спокойная визуальная иерархия;\n- семантический HTML;\n- доступная клавиатурная навигация;\n- видимый focus;\n- светлая и тёмная темы;\n- touch target минимум 44px;\n- сдержанные переходы;\n- HTML, CSS и vanilla JavaScript."
    }
  },
  "documentation": {
    "premium": true,
    "definition": {
      "en": "Structured reference with nav and sections.",
      "ru": "Структурированный справочник с навигацией."
    },
    "anatomy": {
      "en": [
        "Sidebar",
        "TOC",
        "Sections",
        "Spacing rhythm",
        "State feedback"
      ],
      "ru": [
        "Sidebar",
        "TOC",
        "Секции",
        "Ритм отступов",
        "Обратная связь состояний"
      ]
    },
    "variants": {
      "en": [
        "Default Documentation",
        "Compact Documentation"
      ],
      "ru": [
        "Базовый Documentation",
        "Компактный Documentation"
      ]
    },
    "states": {
      "en": [
        "Default",
        "Hover / focus",
        "Active / selected",
        "Disabled / empty"
      ],
      "ru": [
        "По умолчанию",
        "Наведение / focus",
        "Активно / выбрано",
        "Disabled / empty"
      ]
    },
    "useWhen": {
      "en": [
        "Structured reference with nav and sections.",
        "The pattern matches user expectations for the task"
      ],
      "ru": [
        "Структурированный справочник с навигацией.",
        "Паттерн соответствует ожиданиям пользователя"
      ]
    },
    "avoidWhen": {
      "en": [
        "A simpler control already solves the need",
        "The pattern adds chrome without clarity"
      ],
      "ru": [
        "Более простой контроль уже решает задачу",
        "Паттерн добавляет chrome без ясности"
      ]
    },
    "rules": {
      "en": [
        "Keep one job per section",
        "Prefer one accent action",
        "Support keyboard and visible focus",
        "Work in light and dark themes"
      ],
      "ru": [
        "Одна задача на секцию",
        "Один акцентный action",
        "Клавиатура и видимый focus",
        "Светлая и тёмная темы"
      ]
    },
    "responsive": {
      "en": [
        "Adapt density before inventing a new pattern",
        "Preserve 44px touch targets"
      ],
      "ru": [
        "Сначала адаптируйте плотность",
        "Сохраняйте touch target 44px"
      ]
    },
    "a11y": {
      "en": [
        "Use semantic elements",
        "Name interactive controls",
        "Do not rely on color alone",
        "Support reduced motion"
      ],
      "ru": [
        "Семантические элементы",
        "Именование контролов",
        "Не полагаться только на цвет",
        "Поддержка reduced motion"
      ]
    },
    "motion": {
      "en": [
        "Short opacity/transform transitions",
        "No decorative loops"
      ],
      "ru": [
        "Короткие opacity/transform",
        "Без декоративных циклов"
      ]
    },
    "audit": [
      {
        "bad": {
          "en": "No wayfinding on long pages.",
          "ru": "No wayfinding on long pages."
        },
        "whyBad": {
          "en": "It weakens hierarchy and increases cognitive load.",
          "ru": "Ослабляет иерархию и повышает когнитивную нагрузку."
        },
        "good": {
          "en": "Sidebar + on-this-page orientation.",
          "ru": "Sidebar + on-this-page orientation."
        },
        "whyGood": {
          "en": "It preserves calm hierarchy and clear next steps.",
          "ru": "Сохраняет спокойную иерархию и ясный следующий шаг."
        }
      }
    ],
    "usedIn": {
      "en": [
        "Design systems",
        "API docs",
        "Product help"
      ],
      "ru": [
        "Дизайн-системы",
        "API docs",
        "Справка продукта"
      ]
    },
    "uses": {
      "en": [
        "Sidebar",
        "TOC",
        "Sections"
      ],
      "ru": [
        "Sidebar",
        "TOC",
        "Секции"
      ]
    },
    "commonMistakes": [
      {
        "title": {
          "en": "Hierarchy noise",
          "ru": "Шум иерархии"
        },
        "bad": {
          "en": "No wayfinding on long pages.",
          "ru": "No wayfinding on long pages."
        },
        "good": {
          "en": "Sidebar + on-this-page orientation.",
          "ru": "Sidebar + on-this-page orientation."
        }
      },
      {
        "title": {
          "en": "Missing semantics",
          "ru": "Нет семантики"
        },
        "bad": {
          "en": "Div-only interactive elements.",
          "ru": "Интерактив только на div."
        },
        "good": {
          "en": "Buttons, links, and landmarks.",
          "ru": "Buttons, links и landmarks."
        }
      },
      {
        "title": {
          "en": "Hover dependence",
          "ru": "Зависимость от hover"
        },
        "bad": {
          "en": "Critical action appears only on hover.",
          "ru": "Критичное действие только при hover."
        },
        "good": {
          "en": "Action available to touch and keyboard.",
          "ru": "Действие доступно touch и keyboard."
        }
      },
      {
        "title": {
          "en": "Color-only state",
          "ru": "Состояние только цветом"
        },
        "bad": {
          "en": "Error/active shown only by hue.",
          "ru": "Ошибка/active только оттенком."
        },
        "good": {
          "en": "Text, icon, or structural cue included.",
          "ru": "Есть текст, иконка или структурный признак."
        }
      },
      {
        "title": {
          "en": "Motion without meaning",
          "ru": "Движение без смысла"
        },
        "bad": {
          "en": "Decorative animation on every mount.",
          "ru": "Декоративная анимация при каждом появлении."
        },
        "good": {
          "en": "Motion only explains state change.",
          "ru": "Движение только объясняет смену состояния."
        }
      }
    ],
    "aiPrompt": {
      "en": "Create a Documentation interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript.",
      "ru": "Создай интерфейс «Documentation» по Layered Interface Method (LIM).\n\nТребования:\n- спокойная визуальная иерархия;\n- семантический HTML;\n- доступная клавиатурная навигация;\n- видимый focus;\n- светлая и тёмная темы;\n- touch target минимум 44px;\n- сдержанные переходы;\n- HTML, CSS и vanilla JavaScript."
    }
  },
  "accordion": {
    "premium": true,
    "definition": {
      "en": "Stacked expandable sections for dense content.",
      "ru": "Стопка раскрываемых секций для плотного контента."
    },
    "anatomy": {
      "en": [
        "Summary",
        "Panel",
        "Expanded state",
        "Spacing rhythm",
        "State feedback"
      ],
      "ru": [
        "Summary",
        "Panel",
        "Состояние раскрытия",
        "Ритм отступов",
        "Обратная связь состояний"
      ]
    },
    "variants": {
      "en": [
        "Default Accordion",
        "Compact Accordion"
      ],
      "ru": [
        "Базовый Accordion",
        "Компактный Accordion"
      ]
    },
    "states": {
      "en": [
        "Default",
        "Hover / focus",
        "Active / selected",
        "Disabled / empty"
      ],
      "ru": [
        "По умолчанию",
        "Наведение / focus",
        "Активно / выбрано",
        "Disabled / empty"
      ]
    },
    "useWhen": {
      "en": [
        "Stacked expandable sections for dense content.",
        "The pattern matches user expectations for the task"
      ],
      "ru": [
        "Стопка раскрываемых секций для плотного контента.",
        "Паттерн соответствует ожиданиям пользователя"
      ]
    },
    "avoidWhen": {
      "en": [
        "A simpler control already solves the need",
        "The pattern adds chrome without clarity"
      ],
      "ru": [
        "Более простой контроль уже решает задачу",
        "Паттерн добавляет chrome без ясности"
      ]
    },
    "rules": {
      "en": [
        "Keep one job per section",
        "Prefer one accent action",
        "Support keyboard and visible focus",
        "Work in light and dark themes"
      ],
      "ru": [
        "Одна задача на секцию",
        "Один акцентный action",
        "Клавиатура и видимый focus",
        "Светлая и тёмная темы"
      ]
    },
    "responsive": {
      "en": [
        "Adapt density before inventing a new pattern",
        "Preserve 44px touch targets"
      ],
      "ru": [
        "Сначала адаптируйте плотность",
        "Сохраняйте touch target 44px"
      ]
    },
    "a11y": {
      "en": [
        "Use semantic elements",
        "Name interactive controls",
        "Do not rely on color alone",
        "Support reduced motion"
      ],
      "ru": [
        "Семантические элементы",
        "Именование контролов",
        "Не полагаться только на цвет",
        "Поддержка reduced motion"
      ]
    },
    "motion": {
      "en": [
        "Short opacity/transform transitions",
        "No decorative loops"
      ],
      "ru": [
        "Короткие opacity/transform",
        "Без декоративных циклов"
      ]
    },
    "audit": [
      {
        "bad": {
          "en": "Clickable divs without keyboard support.",
          "ru": "Clickable divs without keyboard support."
        },
        "whyBad": {
          "en": "It weakens hierarchy and increases cognitive load.",
          "ru": "Ослабляет иерархию и повышает когнитивную нагрузку."
        },
        "good": {
          "en": "Buttons/summary with clear expanded state.",
          "ru": "Buttons/summary with clear expanded state."
        },
        "whyGood": {
          "en": "It preserves calm hierarchy and clear next steps.",
          "ru": "Сохраняет спокойную иерархию и ясный следующий шаг."
        }
      }
    ],
    "usedIn": {
      "en": [
        "FAQ",
        "Settings",
        "Docs"
      ],
      "ru": [
        "FAQ",
        "Настройки",
        "Docs"
      ]
    },
    "uses": {
      "en": [
        "Summary",
        "Panel",
        "Expanded state"
      ],
      "ru": [
        "Summary",
        "Panel",
        "Состояние раскрытия"
      ]
    },
    "commonMistakes": [
      {
        "title": {
          "en": "Hierarchy noise",
          "ru": "Шум иерархии"
        },
        "bad": {
          "en": "Clickable divs without keyboard support.",
          "ru": "Clickable divs without keyboard support."
        },
        "good": {
          "en": "Buttons/summary with clear expanded state.",
          "ru": "Buttons/summary with clear expanded state."
        }
      },
      {
        "title": {
          "en": "Missing semantics",
          "ru": "Нет семантики"
        },
        "bad": {
          "en": "Div-only interactive elements.",
          "ru": "Интерактив только на div."
        },
        "good": {
          "en": "Buttons, links, and landmarks.",
          "ru": "Buttons, links и landmarks."
        }
      },
      {
        "title": {
          "en": "Hover dependence",
          "ru": "Зависимость от hover"
        },
        "bad": {
          "en": "Critical action appears only on hover.",
          "ru": "Критичное действие только при hover."
        },
        "good": {
          "en": "Action available to touch and keyboard.",
          "ru": "Действие доступно touch и keyboard."
        }
      },
      {
        "title": {
          "en": "Color-only state",
          "ru": "Состояние только цветом"
        },
        "bad": {
          "en": "Error/active shown only by hue.",
          "ru": "Ошибка/active только оттенком."
        },
        "good": {
          "en": "Text, icon, or structural cue included.",
          "ru": "Есть текст, иконка или структурный признак."
        }
      },
      {
        "title": {
          "en": "Motion without meaning",
          "ru": "Движение без смысла"
        },
        "bad": {
          "en": "Decorative animation on every mount.",
          "ru": "Декоративная анимация при каждом появлении."
        },
        "good": {
          "en": "Motion only explains state change.",
          "ru": "Движение только объясняет смену состояния."
        }
      }
    ],
    "aiPrompt": {
      "en": "Create a Accordion interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript.",
      "ru": "Создай интерфейс «Accordion» по Layered Interface Method (LIM).\n\nТребования:\n- спокойная визуальная иерархия;\n- семантический HTML;\n- доступная клавиатурная навигация;\n- видимый focus;\n- светлая и тёмная темы;\n- touch target минимум 44px;\n- сдержанные переходы;\n- HTML, CSS и vanilla JavaScript."
    }
  },
  "product-card": {
    "premium": true,
    "definition": {
      "en": "Compact product summary with media, price, and action.",
      "ru": "Компактная карточка товара с медиа, ценой и действием."
    },
    "anatomy": {
      "en": [
        "Media",
        "Title",
        "Price",
        "Action",
        "Spacing rhythm",
        "State feedback"
      ],
      "ru": [
        "Медиа",
        "Заголовок",
        "Цена",
        "Действие",
        "Ритм отступов",
        "Обратная связь состояний"
      ]
    },
    "variants": {
      "en": [
        "Default Product Card",
        "Compact Product Card"
      ],
      "ru": [
        "Базовый Product Card",
        "Компактный Product Card"
      ]
    },
    "states": {
      "en": [
        "Default",
        "Hover / focus",
        "Active / selected",
        "Disabled / empty"
      ],
      "ru": [
        "По умолчанию",
        "Наведение / focus",
        "Активно / выбрано",
        "Disabled / empty"
      ]
    },
    "useWhen": {
      "en": [
        "Compact product summary with media, price, and action.",
        "The pattern matches user expectations for the task"
      ],
      "ru": [
        "Компактная карточка товара с медиа, ценой и действием.",
        "Паттерн соответствует ожиданиям пользователя"
      ]
    },
    "avoidWhen": {
      "en": [
        "A simpler control already solves the need",
        "The pattern adds chrome without clarity"
      ],
      "ru": [
        "Более простой контроль уже решает задачу",
        "Паттерн добавляет chrome без ясности"
      ]
    },
    "rules": {
      "en": [
        "Keep one job per section",
        "Prefer one accent action",
        "Support keyboard and visible focus",
        "Work in light and dark themes"
      ],
      "ru": [
        "Одна задача на секцию",
        "Один акцентный action",
        "Клавиатура и видимый focus",
        "Светлая и тёмная темы"
      ]
    },
    "responsive": {
      "en": [
        "Adapt density before inventing a new pattern",
        "Preserve 44px touch targets"
      ],
      "ru": [
        "Сначала адаптируйте плотность",
        "Сохраняйте touch target 44px"
      ]
    },
    "a11y": {
      "en": [
        "Use semantic elements",
        "Name interactive controls",
        "Do not rely on color alone",
        "Support reduced motion"
      ],
      "ru": [
        "Семантические элементы",
        "Именование контролов",
        "Не полагаться только на цвет",
        "Поддержка reduced motion"
      ]
    },
    "motion": {
      "en": [
        "Short opacity/transform transitions",
        "No decorative loops"
      ],
      "ru": [
        "Короткие opacity/transform",
        "Без декоративных циклов"
      ]
    },
    "audit": [
      {
        "bad": {
          "en": "Whole card is an unclear hit area.",
          "ru": "Whole card is an unclear hit area."
        },
        "whyBad": {
          "en": "It weakens hierarchy and increases cognitive load.",
          "ru": "Ослабляет иерархию и повышает когнитивную нагрузку."
        },
        "good": {
          "en": "Clear title link and explicit action target.",
          "ru": "Clear title link and explicit action target."
        },
        "whyGood": {
          "en": "It preserves calm hierarchy and clear next steps.",
          "ru": "Сохраняет спокойную иерархию и ясный следующий шаг."
        }
      }
    ],
    "usedIn": {
      "en": [
        "Catalog",
        "Search results",
        "Related products"
      ],
      "ru": [
        "Каталог",
        "Результаты поиска",
        "Похожие товары"
      ]
    },
    "uses": {
      "en": [
        "Media",
        "Title",
        "Price",
        "Action"
      ],
      "ru": [
        "Медиа",
        "Заголовок",
        "Цена",
        "Действие"
      ]
    },
    "commonMistakes": [
      {
        "title": {
          "en": "Hierarchy noise",
          "ru": "Шум иерархии"
        },
        "bad": {
          "en": "Whole card is an unclear hit area.",
          "ru": "Whole card is an unclear hit area."
        },
        "good": {
          "en": "Clear title link and explicit action target.",
          "ru": "Clear title link and explicit action target."
        }
      },
      {
        "title": {
          "en": "Missing semantics",
          "ru": "Нет семантики"
        },
        "bad": {
          "en": "Div-only interactive elements.",
          "ru": "Интерактив только на div."
        },
        "good": {
          "en": "Buttons, links, and landmarks.",
          "ru": "Buttons, links и landmarks."
        }
      },
      {
        "title": {
          "en": "Hover dependence",
          "ru": "Зависимость от hover"
        },
        "bad": {
          "en": "Critical action appears only on hover.",
          "ru": "Критичное действие только при hover."
        },
        "good": {
          "en": "Action available to touch and keyboard.",
          "ru": "Действие доступно touch и keyboard."
        }
      },
      {
        "title": {
          "en": "Color-only state",
          "ru": "Состояние только цветом"
        },
        "bad": {
          "en": "Error/active shown only by hue.",
          "ru": "Ошибка/active только оттенком."
        },
        "good": {
          "en": "Text, icon, or structural cue included.",
          "ru": "Есть текст, иконка или структурный признак."
        }
      },
      {
        "title": {
          "en": "Motion without meaning",
          "ru": "Движение без смысла"
        },
        "bad": {
          "en": "Decorative animation on every mount.",
          "ru": "Декоративная анимация при каждом появлении."
        },
        "good": {
          "en": "Motion only explains state change.",
          "ru": "Движение только объясняет смену состояния."
        }
      }
    ],
    "aiPrompt": {
      "en": "Create a Product Card interface following Layered Interface Method (LIM).\n\nRequirements:\n- calm visual hierarchy;\n- semantic HTML;\n- accessible keyboard interaction;\n- visible focus;\n- light and dark themes;\n- 44px minimum touch targets;\n- subtle state transitions;\n- HTML, CSS and vanilla JavaScript.",
      "ru": "Создай интерфейс «Product Card» по Layered Interface Method (LIM).\n\nТребования:\n- спокойная визуальная иерархия;\n- семантический HTML;\n- доступная клавиатурная навигация;\n- видимый focus;\n- светлая и тёмная темы;\n- touch target минимум 44px;\n- сдержанные переходы;\n- HTML, CSS и vanilla JavaScript."
    }
  }
};

  function localized(node, lang) {
    if (node == null) return node;
    if (typeof node === "string") return node;
    if (Object.prototype.hasOwnProperty.call(node, lang) || Object.prototype.hasOwnProperty.call(node, "en")) {
      return node[lang] != null ? node[lang] : node.en;
    }
    if (Array.isArray(node)) {
      return node.map(function (item) { return localized(item, lang); });
    }
    if (typeof node === "object") {
      // audit / mistakes objects
      if (node.bad || node.good || node.title) {
        var o = {};
        Object.keys(node).forEach(function (k) { o[k] = localized(node[k], lang); });
        return o;
      }
    }
    return node;
  }

  function get(slug, lang) {
    var raw = PREMIUM[slug];
    if (!raw) return null;
    lang = lang === "ru" ? "ru" : "en";
    var out = { premium: true };
    Object.keys(raw).forEach(function (key) {
      if (key === "premium") return;
      out[key] = localized(raw[key], lang);
    });
    return out;
  }

  global.LIM = global.LIM || {};
  global.LIM.premiumPatterns = { data: PREMIUM, get: get, slugs: Object.keys(PREMIUM) };
})(typeof window !== "undefined" ? window : globalThis);
