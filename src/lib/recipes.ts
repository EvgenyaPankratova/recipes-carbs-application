import type { recipeItemType } from "@/commonTypes/recipes.types";

export const recipes: recipeItemType[] = [
  {
    id: 11,
    slug: "pasta-bolonese",
    title: "Паста Болоньезе",
    kcal: 520,
    ingredients: [
      { id: 1, item: "Томат", img: "/img/tomato.jpg" },
      { id: 2, item: "Сливки", img: "/img/cream.jpg" },
      { id: 4, item: "Спагетти", img: "/img/spaghetti.jpg" },
      { id: 5, item: "Лук", img: "/img/onion.png" },
      { id: 7, item: "Сыр", img: "/img/swiss.jpg" },
      { id: 10, item: "Соль", img: "/img/chicken.jpg" },
    ],
    img: "/img/bolonese.jpg",
    description:
      "Сытная итальянская паста с густым томатно-сливочным соусом и ароматными травами.",
    preparationMethod: [
      {
        id: 11,
        step: 1,
        description:
          "Лук мелко нарежьте и обжарьте на разогретом масле до золотистого цвета.",
      },
      {
        id: 22,
        step: 2,
        description:
          "Добавьте к луку томаты и тушите 10 минут, затем влейте сливки и посолите.",
      },
      {
        id: 33,
        step: 3,
        description:
          "Спагетти отварите в подсоленной воде до готовности и откиньте на дуршлаг.",
      },
      {
        id: 44,
        step: 4,
        description: "Смешайте пасту с соусом и подайте, посыпав тёртым сыром.",
      },
    ],
  },
  {
    id: 22,
    slug: "salat-sezar",
    title: "Салат Цезарь",
    kcal: 400,
    ingredients: [
      { id: 1, item: "Томат", img: "/img/tomato.jpg" },
      { id: 7, item: "Сыр", img: "/img/swiss.jpg" },
      { id: 12, item: "Салат романо", img: "/img/romano.jpg" },
      { id: 6, item: "Курица", img: "/img/chicken.jpg" },
      { id: 10, item: "Соль", img: "/img/chicken.jpg" },
    ],
    img: "/img/salat-cezar.jpg",
    description:
      "Один из самых популярных салатов мира. Очень простой и сытный!",
    preparationMethod: [
      {
        id: 11,
        step: 1,
        description:
          "Приготовьте сухарики для простого салата Цезарь с курицей. Для этого срежьте с хлеба корку, мякиш нарежьте кубиками. Выложите их на противень, выстланный бумагой для выпечки, и поместите в духовку, нагретую до 160°C, на 10-15 минут. Они должны подсохнуть и стать хрустящими. Дайте остыть.",
      },
      {
        id: 22,
        step: 2,
        description:
          "Яйца для салата сварите вкрутую. Для этого поместите их в ковшик, залейте холодной водой и доведите до кипения. Перепелиные варите 5 минут, куриные — 8 минут. Воду слейте, яйца залейте холодной водой и дайте остыть. Очистите и разрежьте на половинки (перепелиные) или на четвертинки (куриные).",
      },
      {
        id: 33,
        step: 3,
        description:
          "Приготовьте простой чесночный соус для салата Цезарь с курицей. Чеснок пропустите через пресс в небольшую мисочку. Добавьте лимонный сок, горчицу, майонез, посолите и поперчите по вкусу. Тщательно перемешайте.\n",
      },
    ],
  },
  {
    id: 33,
    slug: "pirog",
    title: "Простой пирог с творогом",
    kcal: 380,
    ingredients: [
      { id: 9, item: "Творог", img: "/img/tvorog.jpg" },
      { id: 2, item: "Сливки", img: "/img/cream.jpg" },
      { id: 8, item: "Мука", img: "/img/muka.jpeg" },
      { id: 13, item: "Сахар", img: "/img/romano.jpg" },
    ],
    img: "/img/pie.jpg",
    description:
      "Нежный пирог с мягкой творожной начинкой — простой домашний десерт к чаю.",
    preparationMethod: [
      {
        id: 11,
        step: 1,
        description:
          "Муку просейте, добавьте сахар и сливки, замесите однородное тесто.",
      },
      {
        id: 22,
        step: 2,
        description:
          "Творог разомните, при желании добавьте немного сахара и перемешайте.",
      },
      {
        id: 33,
        step: 3,
        description:
          "Тесто распределите по форме, сверху выложите творожную начинку.",
      },
      {
        id: 44,
        step: 4,
        description:
          "Выпекайте при 180°C около 35 минут до золотистой корочки.",
      },
    ],
  },
  {
    id: 44,
    slug: "burger",
    title: "Бургер Техас",
    kcal: 820,
    ingredients: [
      { id: 1, item: "Томат", img: "/img/tomato.jpg" },
      { id: 12, item: "Салат романо", img: "/img/romano.jpg" },
      { id: 11, item: "Говядина", img: "/img/beef.jpg" },
      { id: 5, item: "Лук", img: "/img/onion.png" },
      { id: 10, item: "Соль", img: "/img/chicken.jpg" },
      { id: 7, item: "Сыр", img: "/img/swiss.jpg" },
    ],
    img: "/img/texas.jpg",
    description:
      "Сочный бургер с котлетой из говядины, хрустящим салатом, томатом и расплавленным сыром.",
    preparationMethod: [
      {
        id: 11,
        step: 1,
        description:
          "Из говяжьего фарша сформируйте котлету, посолите и обжарьте по 3-4 минуты с каждой стороны.",
      },
      {
        id: 22,
        step: 2,
        description:
          "Лук нарежьте кольцами и слегка обжарьте до карамельного цвета.",
      },
      {
        id: 33,
        step: 3,
        description:
          "Булочку разрежьте пополам и подсушите на сухой сковороде.",
      },
      {
        id: 44,
        step: 4,
        description:
          "Соберите бургер: на нижнюю булочку выложите салат, котлету, сыр, томат и лук, накройте верхней булочкой.",
      },
    ],
  },
  {
    id: 55,
    slug: "yaichnitsa",
    title: "Яичница",
    kcal: 210,
    ingredients: [
      { id: 3, item: "Яйцо", img: "/img/egg.jpg" },
      { id: 10, item: "Соль", img: "/img/chicken.jpg" },
    ],
    img: "/img/eggs.jpg",
    description:
      "Быстрый и сытный завтрак — яйца, поджаренные до румяных краёв.",
    preparationMethod: [
      {
        id: 11,
        step: 1,
        description: "Разогрейте сковороду с небольшим количеством масла.",
      },
      {
        id: 22,
        step: 2,
        description: "Аккуратно разбейте яйца, стараясь не повредить желтки.",
      },
      {
        id: 33,
        step: 3,
        description:
          "Посолите и жарьте 3-4 минуты на среднем огне до готовности белка.",
      },
      {
        id: 44,
        step: 4,
        description: "Подайте сразу, при желании посыпав зеленью.",
      },
    ],
  },
  {
    id: 66,
    slug: "pirog--s-kyritsey",
    title: "Пирог с курицей",
    kcal: 430,
    ingredients: [
      { id: 3, item: "Яйцо", img: "/img/egg.jpg" },
      { id: 5, item: "Лук", img: "/img/onion.png" },
      { id: 8, item: "Мука", img: "/img/muka.jpeg" },
      { id: 6, item: "Курица", img: "/img/chicken.jpg" },
    ],
    img: "/img/kuritsa_syr-scaled.jpg",
    description:
      "Ароматный заливной пирог с курицей и луком на тонком тесте — сытно и по-домашнему.",
    preparationMethod: [
      {
        id: 11,
        step: 1,
        description:
          "Курицу отварите и нарежьте небольшими кусочками, лук мелко нашинкуйте.",
      },
      {
        id: 22,
        step: 2,
        description:
          "Из муки, яиц и воды замесите жидкое тесто и посолите его.",
      },
      {
        id: 33,
        step: 3,
        description:
          "В форму вылейте половину теста, выложите начинку из курицы с луком и залейте оставшимся тестом.",
      },
      {
        id: 44,
        step: 4,
        description: "Выпекайте при 190°C около 40 минут до золотистого цвета.",
      },
    ],
  },
  {
    id: 77,
    slug: "kyritsa-zapechenaya-pod-sirom",
    title: "Курица запеченная под сыром",
    kcal: 350,
    ingredients: [
      { id: 5, item: "Лук", img: "/img/onion.png" },
      { id: 6, item: "Курица", img: "/img/chicken.jpg" },
      { id: 7, item: "Сыр", img: "/img/swiss.jpg" },
      { id: 1, item: "Томат", img: "/img/tomato.jpg" },
    ],
    img: "/img/kyritsa-sir.jpg",
    description:
      "Нежное куриное филе, запечённое под сырной корочкой с томатом и луком.",
    preparationMethod: [
      {
        id: 11,
        step: 1,
        description:
          "Курицу нарежьте порционными кусками, посолите и выложите в форму для запекания.",
      },
      {
        id: 22,
        step: 2,
        description:
          "Лук нарежьте полукольцами, томат — кружочками и распределите поверх курицы.",
      },
      {
        id: 33,
        step: 3,
        description: "Посыпьте блюдо тёртым сыром.",
      },
      {
        id: 44,
        step: 4,
        description:
          "Запекайте при 200°C 25-30 минут до румяной расплавленной корочки.",
      },
    ],
  },
  {
    id: 88,
    slug: "salat-grecheskiy",
    title: "Салат Греческий",
    kcal: 180,
    ingredients: [
      { id: 5, item: "Лук", img: "/img/onion.png" },
      { id: 1, item: "Томат", img: "/img/tomato.jpg" },
      { id: 12, item: "Салат романо", img: "/img/romano.jpg" },
      { id: 7, item: "Сыр", img: "/img/swiss.jpg" },
    ],
    img: "/img/grecheskiy.jpg",
    description:
      "Свежий овощной салат с сыром, луком и оливковым маслом — лёгкий и полезный.",
    preparationMethod: [
      {
        id: 11,
        step: 1,
        description:
          "Томаты нарежьте крупными кубиками, лук — тонкими полукольцами.",
      },
      {
        id: 22,
        step: 2,
        description: "Салат романо нарвите руками на крупные куски.",
      },
      {
        id: 33,
        step: 3,
        description: "Сложите овощи в салатник, посолите и перемешайте.",
      },
      {
        id: 44,
        step: 4,
        description:
          "Посыпьте салат кубиками сыра и заправьте оливковым маслом.",
      },
    ],
  },
  {
    id: 99,
    slug: "pasta-s-kyritsey",
    title: "Паста с курицей",
    kcal: 380,
    ingredients: [
      { id: 5, item: "Лук", img: "/img/onion.png" },
      { id: 6, item: "Курица", img: "/img/chicken.jpg" },
      { id: 7, item: "Сыр", img: "/img/swiss.jpg" },
    ],
    img: "/img/pasta-s-kyr.jpg",
    description: "Простая и сытная паста с курицей и луком в лёгком соусе.",
    preparationMethod: [
      {
        id: 11,
        step: 1,
        description: "Курицу нарежьте кусочками, лук мелко нашинкуйте.",
      },
      {
        id: 22,
        step: 2,
        description:
          "Обжарьте лук до прозрачности, добавьте курицу и готовьте до золотистого цвета.",
      },
      {
        id: 33,
        step: 3,
        description: "Пасту отварите в подсоленной воде до готовности.",
      },
      {
        id: 44,
        step: 4,
        description:
          "Соедините пасту с курицей, посолите и подайте, посыпав сыром.",
      },
    ],
  },
  {
    id: 1010,
    slug: "ydon-s-govyadinoy",
    title: "Удон с говядиной",
    kcal: 480,
    ingredients: [
      { id: 11, item: "Говядина", img: "/img/beef.jpg" },
      { id: 5, item: "Лук", img: "/img/onion.png" },
      { id: 10, item: "Соль", img: "/img/chicken.jpg" },
      { id: 3, item: "Яйцо", img: "/img/egg.jpg" },
    ],
    img: "/img/lapshaudonsgov.jpg",
    description:
      "Пшеничная лапша удон с говядиной, луком и яйцом в ароматном соусе.",
    preparationMethod: [
      {
        id: 11,
        step: 1,
        description:
          "Говядину нарежьте тонкими полосками и быстро обжарьте на сильном огне.",
      },
      {
        id: 22,
        step: 2,
        description: "Добавьте нарезанный лук и обжаривайте до мягкости.",
      },
      {
        id: 33,
        step: 3,
        description: "Вбейте яйцо, перемешайте и готовьте ещё около минуты.",
      },
      {
        id: 44,
        step: 4,
        description:
          "Добавьте отваренную лапшу удон, посолите и прогрейте всё вместе.",
      },
    ],
  },
  {
    id: 1111,
    slug: "omlet-s-sirom",
    title: "Омлет с сыром и помидорами",
    kcal: 320,
    ingredients: [
      { id: 3, item: "Яйцо", img: "/img/egg.jpg" },
      { id: 7, item: "Сыр", img: "/img/swiss.jpg" },
      { id: 1, item: "Томат", img: "/img/tomato.jpg" },
      { id: 2, item: "Сливки", img: "/img/cream.jpg" },
      { id: 10, item: "Соль", img: "/img/chicken.jpg" },
    ],
    img: "/img/omlet.jpg",
    description:
      "Пышный омлет со сливками, тёртым сыром и сочными помидорами на завтрак.",
    preparationMethod: [
      {
        id: 11,
        step: 1,
        description: "Яйца взбейте со сливками и солью до однородной массы.",
      },
      {
        id: 22,
        step: 2,
        description: "Томаты нарежьте тонкими ломтиками.",
      },
      {
        id: 33,
        step: 3,
        description:
          "Вылейте яичную смесь на разогретую сковороду, выложите томаты и посыпьте сыром.",
      },
      {
        id: 44,
        step: 4,
        description: "Готовьте под крышкой на медленном огне 5-7 минут.",
      },
    ],
  },
  {
    id: 1212,
    slug: "kotlety-iz-kuritsy",
    title: "Котлеты из курицы",
    kcal: 350,
    ingredients: [
      { id: 6, item: "Курица", img: "/img/chicken.jpg" },
      { id: 5, item: "Лук", img: "/img/onion.png" },
      { id: 8, item: "Мука", img: "/img/muka.jpeg" },
      { id: 3, item: "Яйцо", img: "/img/egg.jpg" },
      { id: 10, item: "Соль", img: "/img/chicken.jpg" },
    ],
    img: "/img/kotlety-kur.jpg",
    description:
      "Домашние куриные котлеты с луком — сочные внутри и с румяной корочкой снаружи.",
    preparationMethod: [
      {
        id: 11,
        step: 1,
        description: "Курицу пропустите через мясорубку вместе с луком.",
      },
      {
        id: 22,
        step: 2,
        description:
          "В фарш добавьте яйцо, соль и немного муки, хорошо вымешайте.",
      },
      {
        id: 33,
        step: 3,
        description: "Сформируйте котлеты и обваляйте их в муке.",
      },
      {
        id: 44,
        step: 4,
        description:
          "Обжарьте на разогретом масле по 5-6 минут с каждой стороны.",
      },
    ],
  },
  {
    id: 1313,
    slug: "pitstsa-s-govyadinoy",
    title: "Пицца с говядиной",
    kcal: 650,
    ingredients: [
      { id: 8, item: "Мука", img: "/img/muka.jpeg" },
      { id: 11, item: "Говядина", img: "/img/beef.jpg" },
      { id: 1, item: "Томат", img: "/img/tomato.jpg" },
      { id: 7, item: "Сыр", img: "/img/swiss.jpg" },
      { id: 5, item: "Лук", img: "/img/onion.png" },
    ],
    img: "/img/pizza-s-gov.jpg",
    description:
      "Ароматная домашняя пицца с говядиной, томатами, луком и тянущимся сыром.",
    preparationMethod: [
      {
        id: 11,
        step: 1,
        description:
          "Из муки, воды и соли замесите тесто и дайте ему отдохнуть 20 минут.",
      },
      {
        id: 22,
        step: 2,
        description:
          "Раскатайте тесто в тонкий круг и смажьте томатным соусом.",
      },
      {
        id: 33,
        step: 3,
        description:
          "Выложите начинку из обжаренной говядины, томатов и лука, посыпьте сыром.",
      },
      {
        id: 44,
        step: 4,
        description: "Выпекайте при 220°C 15-20 минут до золотистых краёв.",
      },
    ],
  },
  {
    id: 1414,
    slug: "bliny-s-tvorogom",
    title: "Блины с творогом",
    kcal: 420,
    ingredients: [
      { id: 8, item: "Мука", img: "/img/muka.jpeg" },
      { id: 3, item: "Яйцо", img: "/img/egg.jpg" },
      { id: 9, item: "Творог", img: "/img/tvorog.jpg" },
      { id: 2, item: "Сливки", img: "/img/cream.jpg" },
      { id: 13, item: "Сахар", img: "/img/romano.jpg" },
    ],
    img: "/img/bliny-s-tvor.jpg",
    description:
      "Тонкие блины с нежной творожной начинкой — классика домашнего чаепития.",
    preparationMethod: [
      {
        id: 11,
        step: 1,
        description: "Из муки, яиц, сливок и сахара замесите жидкое тесто.",
      },
      {
        id: 22,
        step: 2,
        description:
          "Напеките тонкие блины на разогретой сковороде с двух сторон.",
      },
      {
        id: 33,
        step: 3,
        description: "Творог разомните с сахаром до однородности.",
      },
      {
        id: 44,
        step: 4,
        description:
          "На каждый блин выложите начинку, сверните и подайте к столу.",
      },
    ],
  },
  {
    id: 1515,
    slug: "salat-s-kuritsey-i-yaytsom",
    title: "Салат с курицей и яйцом",
    kcal: 250,
    ingredients: [
      { id: 6, item: "Курица", img: "/img/chicken.jpg" },
      { id: 3, item: "Яйцо", img: "/img/egg.jpg" },
      { id: 12, item: "Салат романо", img: "/img/romano.jpg" },
      { id: 1, item: "Томат", img: "/img/tomato.jpg" },
      { id: 10, item: "Соль", img: "/img/chicken.jpg" },
    ],
    img: "/img/Salat_s_kuricey.jpg",
    description:
      "Лёгкий и сытный салат из курицы, варёных яиц, салата и томатов.",
    preparationMethod: [
      {
        id: 11,
        step: 1,
        description: "Курицу отварите и нарежьте небольшими кусочками.",
      },
      {
        id: 22,
        step: 2,
        description: "Яйца сварите вкрутую, очистите и нарежьте.",
      },
      {
        id: 33,
        step: 3,
        description: "Томаты и салат романо нарежьте произвольно.",
      },
      {
        id: 44,
        step: 4,
        description:
          "Соедините все ингредиенты, посолите и заправьте по вкусу.",
      },
    ],
  },
];
