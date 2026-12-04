import { useEffect } from "react";
import styles from "./style.module.scss";
import icon from "../../assets/icons/Mob.svg";
import Button from "../Button";

interface MenuProps {
  isOpen: boolean;
  onClose: () => void;
  onModalClose: () => void;
}

function Menu({ isOpen, onClose, onModalClose }: MenuProps) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const originalOverflow = document.body.style.overflow;

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className={styles.Menu}>
      <div className={styles.Section}>
        <div className={styles.Inline}>
          <img src={icon} alt="Icon" className={styles.icon} />
          <div className={styles.colum}>
            <h2 className={styles.title}>MobVest</h2>
            <h4 className={styles.subtitle}>85% Capacity</h4>
          </div>
        </div>
        <Button onClick={onModalClose}>+ Add</Button>
        <div className={styles.Inline}> </div>
      </div>
      <div className={styles.Section}></div>
      <div className={styles.Section}></div>
    </div>
  );
}

export default Menu;
