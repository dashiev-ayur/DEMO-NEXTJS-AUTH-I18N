"use client";
import useLng from "@/models/Language/store/useLng";

const HomeBlock = () => {
  const { lng } = useLng();
  return (
    <div>
      <h2>{lng === "ru" ? "Главная страница !" : "Main page !"}</h2>

      {lng === "ru" ? (
        <div>
          <p>
            Lorem Ipsum — это текст‑заполнитель («рыба», «слепой текст»),
            который используют в дизайне и вёрстке для демонстрации расположения
            и объёма текста в макете — без отвлечения на его смысл.
          </p>
          <p>
            Lorem Ipsum — это текст‑заполнитель («рыба», «слепой текст»),
            который используют в дизайне и вёрстке для демонстрации расположения
            и объёма текста в макете — без отвлечения на его смысл.
          </p>
          <p>
            Lorem Ipsum — это текст‑заполнитель («рыба», «слепой текст»),
            который используют в дизайне и вёрстке для демонстрации расположения
            и объёма текста в макете — без отвлечения на его смысл.
          </p>
        </div>
      ) : (
        <div>
          <p>
            Lorem Ipsum is a placeholder text ("fish", "blind text") that is
            used in design and layout to demonstrate the location and volume of
            text in a layout — without being distracted by its meaning.
          </p>
          <p>
            Lorem Ipsum is a placeholder text ("fish", "blind text") that is
            used in design and layout to demonstrate the location and volume of
            text in a layout — without being distracted by its meaning.
          </p>
          <p>
            Lorem Ipsum is a placeholder text ("fish", "blind text") that is
            used in design and layout to demonstrate the location and volume of
            text in a layout — without being distracted by its meaning.
          </p>
        </div>
      )}
    </div>
  );
};

export default HomeBlock;
