import styles from "./style.module.scss";

interface XPBarProps {
  percentage: number;
}

function XPBar({ percentage }: XPBarProps) {
  const filled = Math.round(Math.max(0, Math.min(100, percentage)) / 10);

  return (
    <div className={styles.xpBar}>
      {Array.from({ length: 10 }).map((_, index) => (
        <div
          key={index}
          className={`${styles.segment} ${
            index < filled ? styles.filled : ""
          }`}
        />
      ))}
    </div>
  );
}

export default XPBar;