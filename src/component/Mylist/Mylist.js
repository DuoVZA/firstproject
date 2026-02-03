import styles from "./Mylist.module.css";

const Mylist = () => (
  <div id={styles.divList}>
    <h3 style={{ margin: "0 0 16px 0", color: "#e94560" }}>Категории</h3>
    {categories.map((cat, i) => (
      <p
        key={i}
        id={styles.pList}
        onMouseEnter={(e) => (e.target.style.background = "#242436")}
        onMouseLeave={(e) => (e.target.style.background = "transparent")}
      >
        {cat}
      </p>
    ))}
  </div>
);

const categories = [
  "Игры",
  "Карты",
  "ПК",
  "Ноутбуки",
  "Геймпады",
  "Аксессуары",
];

export default Mylist;
