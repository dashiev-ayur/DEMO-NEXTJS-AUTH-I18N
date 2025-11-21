"use client";
import useLng from "@/models/Language/store/useLng";
import Image from "next/image";

const AboutBlock = () => {
  const { lng } = useLng();
  return (
    <div className="">
      <h2>{lng === "ru" ? "Секретная страница !" : "Secret page !"}</h2>
      <Image
        src="/seifOpen.webp"
        width={426}
        height={240}
        alt="seifOpen"
        priority
        className="float-right m-4"
      />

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

export default AboutBlock;
