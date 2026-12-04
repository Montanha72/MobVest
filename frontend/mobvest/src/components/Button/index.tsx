import { type ChildrenProps } from "../../types/common";
import styles from "./style.module.scss";

interface ButtonProps extends ChildrenProps {
  onClick?: () => void;
  onSubmit?: () => void;
}

function Button({ children, onClick, onSubmit }: ButtonProps) {
  return (
    <button
      type="button"
      className={styles.button}
      onClick={onClick}
      onSubmit={onSubmit}
    >
      {children}
    </button>
  );
}

export default Button;