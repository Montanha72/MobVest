import { type ChildrenProps } from "../../types/common";
import styles from "./style.module.scss";

function H1({ children }: ChildrenProps) {
    return (
        <h1 className={styles.h1}>{children}</h1>
    )
}

export default H1;