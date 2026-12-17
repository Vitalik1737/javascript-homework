"use client";

import { useState } from "react";
import styles from "./Header.module.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header} id="top">
      <a className={styles.logo} href="#" aria-label="NOVA — на главную">
        <span className={styles.logoMark}>✳</span> NOVA
      </a>
      <button
        className={styles.menuButton}
        type="button"
        aria-expanded={menuOpen}
        aria-label="Открыть меню"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "Закрыть" : "Меню"}
      </button>
      <nav className={menuOpen ? styles.navOpen : styles.nav}>
        <a href="#about" onClick={() => setMenuOpen(false)}>О студии</a>
        <a href="#services" onClick={() => setMenuOpen(false)}>Направления</a>
        <a className={styles.contact} href="mailto:hello@nova.studio">Обсудить проект <span>↗</span></a>
      </nav>
    </header>
  );
}
