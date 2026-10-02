import { type ChildrenProps } from "../../types/common";
import styles from "./style.module.scss";

interface H2Props extends ChildrenProps {
  shadow?: "green" | "red" | "white" | "purple";
}

function H2({ children, shadow }: H2Props) {
    return (
        <h2 className={styles.h2 + " " + styles[shadow ?? "blue"]}>
            {children}
        </h2>
    )
}

export default H2;