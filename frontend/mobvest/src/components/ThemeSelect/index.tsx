import { useEffect, useRef, useState } from "react";
import { useTheme } from "../../contexts/useTheme";
import styles from "./style.module.scss";

export function ThemeSelect() {
  const { theme, setTheme } = useTheme();

  const [isOpen, setIsOpen] = useState(false);

  const selectRef = useRef<HTMLDivElement>(null);

  const options = [
    {
      value: "default" as const,
      label: "Tema padrão",
    },
    {
      value: "modern" as const,
      label: "Tema moderno",
    },
  ];

  const selectedOption = options.find((option) => option.value === theme);

  function handleSelect(value: "default" | "modern") {
    setTheme(value);
    setIsOpen(false);
  }

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div
      ref={selectRef}
      className={`${styles.theme_select} ${isOpen ? styles.open : ""}`}
    >
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setIsOpen((current) => !current)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span>{selectedOption?.label}</span>

        <span className={styles.arrow}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M7 10l5 5 5-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      {isOpen && (
        <div className={styles.options} role="listbox">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={theme === option.value}
              className={`${styles.option} ${
                theme === option.value ? styles.selected : ""
              }`}
              onClick={() => handleSelect(option.value)}
            >
              <span>{option.label}</span>

              {theme === option.value && (
                <span className={styles.check}>✓</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
