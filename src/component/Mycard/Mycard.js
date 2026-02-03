import styles from "./Mycard.module.css";

const Mycard = ({ title, price, img }) => (
  <div
    className={styles.cardStyle}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "translateY(-8px)";
      e.currentTarget.style.boxShadow = "0 12px 30px rgba(233,69,96,0.3)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.4)";
    }}
  >
    <img src={img} alt={title} className={styles.Img} />
    <div className={styles.downCard}>
      <h4 id={styles.Title}>{title}</h4>
      <div id={styles.Price}>{price} ₴</div>
      <button id={styles.Button}>В корзину</button>
    </div>
  </div>
);

export default Mycard;
