import styles from "./style.module.scss";

interface MenuButtonProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MenuButton({ isOpen, onClose,  }: MenuButtonProps) {

  return (
    <button
      type="button"
      className={`${styles.menu__button} ${
        isOpen ? styles.menu__button_open : ""
      }`}
      onClick={()=>onClose()}
      aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
      aria-expanded={isOpen}
    >
      <span className={styles.menu__icon}>
        <span />
        <span />
        <span />
      </span>
    </button>
  );
}