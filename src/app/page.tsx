import RecommendedIntro from "@/components/largeBlocks/RecommendedIntro/RecommendedIntro";
import { SliderBook } from "@/components/largeBlocks/SliderBook/SliderBook";
import Welcome from "@/components/largeBlocks/Welcome/Welcome";
import { getRecipes } from "@/lib/data";

export default async function Home() {
  const recipes = await getRecipes();

  return (
    <>
      <Welcome />
      <SliderBook
        recipes={[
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
                description:
                  "Сложите овощи в салатник, посолите и перемешайте.",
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
                description:
                  "Яйца взбейте со сливками и солью до однородной массы.",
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
                description:
                  "Готовьте под крышкой на медленном огне 5-7 минут.",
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
                description:
                  "Курицу пропустите через мясорубку вместе с луком.",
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
        ]}
      />
      <RecommendedIntro recipes={recipes} />
    </>
  );
}
