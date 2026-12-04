import styles from "./style.module.scss";
import { type ChildrenProps } from "../../types/common";

interface ContainerProps extends ChildrenProps {
  borderColor?: "red" | "purple" | "blue" | "green";
}

function Container({ children, borderColor }: ContainerProps) {
  return (
    <div
      className={`${styles.container} ${
        borderColor ? styles[borderColor] : ""
      }`}
    >
      {children}
    </div>
  );
}

export default Container;