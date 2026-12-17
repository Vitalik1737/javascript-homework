import styles from "./Features.module.css";

const services = [
  { number: "01", title: "Стратегия", text: "Находим точку отличия и превращаем её в ясное позиционирование." },
  { number: "02", title: "Айдентика", text: "Создаём визуальные системы, которые невозможно спутать." },
  { number: "03", title: "Цифровой опыт", text: "Проектируем сайты и интерфейсы с характером и смыслом." },
];

export default function Features() {
  return (
    <section className={styles.features} id="services">
      <div className={styles.heading}>
        <p>ЧТО МЫ ДЕЛАЕМ</p>
        <h2>От первой мысли<br />до <em>сильного образа.</em></h2>
      </div>
      <div className={styles.grid}>
        {services.map((service) => (
          <article className={styles.card} key={service.number}>
            <span className={styles.number}>{service.number}</span>
            <div><h3>{service.title}</h3><p>{service.text}</p></div>
            <span className={styles.arrow}>↗</span>
          </article>
        ))}
      </div>
      <div className={styles.note}><span>✳</span> МЕНЬШЕ ШУМА. БОЛЬШЕ СУТИ.</div>
    </section>
  );
}
