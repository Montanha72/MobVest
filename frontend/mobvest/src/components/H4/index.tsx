import { type ChildrenProps } from "../../types/common";
import styles from "./style.module.scss";

interface H4Props extends ChildrenProps {
  color?: "green" | "red" | "blue" | "purple";
}

function H4({ children, color }: H4Props) {
  return (
    <h4 className={`${styles.h4} ${styles[color ?? "white"]}`}>
      {children}
    </h4>
  );
}

export default H4;