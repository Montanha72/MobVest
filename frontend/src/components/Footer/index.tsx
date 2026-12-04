import styles from "./style.module.scss";

function Footer() {
  return (
    <div className={styles.footer}>
      <p className={styles.text}>
        © 2026 MobVest. All rights reserved. Version 0.5. Created by{" "}
        <a
          href="https://github.com/Montanha72"
          target="_blank"
          rel="noopener noreferrer"
        >
          Montanha72
        </a>
      </p>
    </div>
  );
}

export default Footer;
