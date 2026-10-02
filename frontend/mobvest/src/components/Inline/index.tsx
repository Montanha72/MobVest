import { type ChildrenProps } from "../../types/common";
import styles from "./style.module.scss";

function InLine({ children }: ChildrenProps) {
    return (
        <div className={styles.inLine}>{children}</div>
    )
}

export default InLine;