"use client";

import { useState } from "react";

const directions = ["IT и технологии", "Инженерия", "Дизайн"] as const;
type Direction = typeof directions[number];
const programs: Record<Direction, { name: string; focus: string; subjects: string }[]> = {
  "IT и технологии": [
    { name: "Разработка программ", focus: "Создавай приложения, которыми хочется пользоваться.", subjects: "Математика · Информатика" },
    { name: "Анализ данных", focus: "Находи закономерности и превращай их в решения.", subjects: "Математика · Статистика" },
  ],
  "Инженерия": [
    { name: "Робототехника", focus: "Соединяй код, электронику и реальные механизмы.", subjects: "Математика · Физика" },
    { name: "Энергетика", focus: "Разбирайся, как работают системы вокруг нас.", subjects: "Физика · Математика" },
  ],
  "Дизайн": [
    { name: "Дизайн цифровых продуктов", focus: "Делай сложные вещи понятными и удобными.", subjects: "Композиция · Проектирование" },
    { name: "Визуальные коммуникации", focus: "Рассказывай истории через графику и образы.", subjects: "Композиция · Типографика" },
  ],
};

export default function HomePage() {
  const [direction, setDirection] = useState<Direction>(directions[0]);
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <>
      <header className="header">
        <a className="logo" href="#top" aria-label="Quack — на главную">Quack<span>!</span></a>
        <nav aria-label="Главная навигация">
          <a href="#how">Как это работает</a>
          <a href="#programs">Выбрать направление ↗</a>
        </nav>
        <span className="badge">ПРОТОТИП 01</span>
      </header>
      <main id="top">
        <section className="hero">
          <div>
            <p className="eyebrow">ТВОЁ БУДУЩЕЕ НАЧИНАЕТСЯ С ИНТЕРЕСА</p>
            <h1>Большое будущее.<br /><span>Твой маршрут.</span></h1>
            <p className="lead">Пока не знаешь, куда поступать? Начни с того, что тебе нравится. Quack поможет найти направление и сделать первый шаг.</p>
            <a className="primary" href="#programs">Найти своё направление <span aria-hidden="true">↗</span></a>
            <p className="note">Для учеников 10–11 классов · Казахстан</p>
          </div>
          <aside className="journey" aria-label="Пример маршрута">
            <div className="journey-top"><span>ТВОЙ СЛЕДУЮЩИЙ ШАГ</span><span aria-hidden="true">🦆</span></div>
            <h2>От «не знаю»<br />до «я поступаю».</h2>
            <ol>
              <li><span className="step">01</span><div><strong>Узнай себя</strong><p>Интересы, сильные стороны, мечты</p></div></li>
              <li><span className="step">02</span><div><strong>Найди направление</strong><p>Посмотри, что тебе подходит</p></div></li>
              <li><span className="step">03</span><div><strong>Начни подготовку</strong><p>Один понятный шаг за другим</p></div></li>
            </ol>
            <div className="journey-bottom"><span className="dot" /> В твоём темпе. Без лишнего давления.</div>
          </aside>
        </section>
        <section id="how" className="how">
          <p className="eyebrow">НЕ НУЖНО РЕШАТЬ ВСЁ СРАЗУ</p>
          <h2>Сначала интерес. Потом план.</h2>
          <p>Выбери близкую тебе область, изучи примеры программ и открой стартовый план. Здесь можно спокойно примерить разные варианты.</p>
        </section>
        <section id="programs" className="programs">
          <div className="section-heading"><div><p className="eyebrow">01 / ИССЛЕДУЙ ВОЗМОЖНОСТИ</p><h2>Что тебе интересно?</h2></div><span className="demo">Демо-данные</span></div>
          <div className="filters" role="group" aria-label="Направление">
            {directions.map((item) => <button key={item} aria-pressed={direction === item} onClick={() => { setDirection(item); setSelected(null); }}>{item}</button>)}
          </div>
          <div className="cards">
            {programs[direction].map((program, index) => (
              <article className="card" key={program.name}>
                <div className="card-top"><span>ПРИМЕР ПРОГРАММЫ</span><span>0{index + 1}</span></div>
                <h3>{program.name}</h3><p>{program.focus}</p>
                <div className="subjects">{program.subjects}</div>
                <button className="card-action" aria-pressed={selected === program.name} onClick={() => setSelected(program.name)}>{selected === program.name ? "Направление выбрано ✓" : "Посмотреть план ↗"}</button>
              </article>
            ))}
          </div>
          <p className="note">Вымышленные примеры для знакомства с интерфейсом. Это не каталог вузов и не требования к поступлению.</p>
          <div aria-live="polite" aria-atomic="true">
            {selected && <section className="plan">
              <p className="eyebrow">02 / ТВОЙ ПЕРВЫЙ ПЛАН</p><h3>{selected}</h3>
              <ol><li>Посмотри вводный материал о направлении и запиши, что заинтересовало.</li><li>Попробуй небольшое практическое задание, чтобы познакомиться с областью.</li><li>Найди реальные программы вузов и проверь их требования на официальных сайтах.</li></ol>
              <p>В основной версии появятся профиль, сравнение программ и инструменты подготовки.</p>
            </section>}
          </div>
        </section>
      </main>
      <footer><a className="logo" href="#top">Quack<span>!</span></a><p>Твой путь начинается с любопытства.</p><span>Прототип · 2026</span></footer>
    </>
  );
}

