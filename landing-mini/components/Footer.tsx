import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <a className={styles.logo} href="#">✳ NOVA</a>
      <p>Есть идея? Давайте придадим ей форму.</p>
      <a className={styles.email} href="mailto:hello@nova.studio">hello@nova.studio ↗</a>
      <div className={styles.bottom}><span>© 2026 NOVA STUDIO</span><span>СДЕЛАНО С ЛЮБОПЫТСТВОМ</span><a href="#top">НАВЕРХ ↑</a></div>
    </footer>
  );
}
