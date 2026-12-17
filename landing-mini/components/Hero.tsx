import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} id="about">
      <div className={styles.topline}><span>НЕЗАВИСИМАЯ КРЕАТИВНАЯ СТУДИЯ</span><span>САНКТ-ПЕТЕРБУРГ · 2026</span></div>
      <div className={styles.content}>
        <p className={styles.eyebrow}><span /> ИДЕИ, КОТОРЫЕ ДВИГАЮТ</p>
        <h1>Создаём<br /><em>смысл.</em> Меняем<br />восприятие<span className={styles.dot}>.</span></h1>
        <div className={styles.bottom}>
          <p>Помогаем смелым брендам находить свой голос, формировать характер и становиться заметными.</p>
          <a href="#services" className={styles.cta}>Узнать, как мы работаем <span>↓</span></a>
        </div>
      </div>
      <div className={styles.visual} aria-label="Абстрактная композиция из геометрических фигур">
        <div className={styles.orbit}><div className={styles.orbitCore}>N</div></div>
        <div className={styles.visualLabel}>THINK<br />BEYOND<br />THE USUAL.</div>
        <span className={styles.star}>✳</span>
      </div>
      <div className={styles.scroll}>ЛИСТАЙТЕ НИЖЕ <span>↓</span></div>
    </section>
  );
}
