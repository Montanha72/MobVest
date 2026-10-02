import { useTheme } from "../../contexts/useTheme";
import styles from "./style.module.scss";

export function ThemeButton() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button className={styles.theme_button} onClick={toggleTheme}>
      {theme === "default" ? "Tema moderno" : "Tema padrão"}
    </button>
  );
}