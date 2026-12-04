import { type ChildrenProps } from "../../types/common";
import styles from "./style.module.scss";

interface H3Props extends ChildrenProps {
  color?: "green" | "red" | "white" | "purple";
}

function H3({ children, color }: H3Props) {
    return (
        <h3 className={`${styles.h3} ${styles[color ?? "blue"]}`}>
      {children}
    </h3>
    )
}

export default H3;