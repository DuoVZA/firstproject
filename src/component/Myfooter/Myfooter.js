import styles from "./Myfooter.module.css";

const Myfooter = () => (
  <footer id={styles.footerStyle}>
    <p style={{ margin: "0 0 12px 0", color: "#777" }}>
      © 2026 Gaming Shop. Все права защищены.
    </p>
    <p style={{ fontSize: "14px" }}>
      Доставка по всей Украине | Оплата при получении | Гарантия 12 месяцев
    </p>
  </footer>
);

export default Myfooter;
