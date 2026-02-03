import styles from "./Myheader.module.css";

const Myheader = () => (
  <header id={styles.headerStyle}>
    <div id={styles.logoContainer}>
      <img
        src="./images-removebg-preview.png"
        alt="logo"
        id={styles.Img}
      />
      <h1 id={styles.H1}>
        Gaming Shop
      </h1>
    </div>
    <button id={styles.menuBtn}>MENU</button>
  </header>
);

export default Myheader;
