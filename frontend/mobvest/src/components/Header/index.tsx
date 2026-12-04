import styles from "./style.module.scss";
import { ThemeSelect } from "../ThemeSelect";
import { MenuButton } from "../MenuButton";
import Button from "../Button";

interface HeaderProps {
  isMenuOpen: boolean;
  onMenuClose: () => void;
  onModalClose: () => void;
}

function Header({
  isMenuOpen,
  onMenuClose,
  onModalClose
}: HeaderProps) {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.inline_div}>
          <MenuButton isOpen={isMenuOpen} onClose={onMenuClose} />
          <h3 className={styles.title}>MobVest</h3>
        </div>
        <div className={styles.inline_div}>
          <Button onClick={onModalClose}>+ Add</Button>
          <ThemeSelect />
        </div>
      </header>
    </>
  );
}

export default Header;
