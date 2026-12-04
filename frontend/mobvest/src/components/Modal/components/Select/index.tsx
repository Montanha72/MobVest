import { useEffect, useRef, useState } from "react";
import styles from "./style.module.scss";

export interface CategoryOption {
  value: string;
  label: string;
}

interface CategorySelectProps {
  value: string;
  options: CategoryOption[];
  onChange: (value: string) => void;
  placeholder?: string;
}

function Select({
  value,
  options,
  onChange,
  placeholder = "Select Category",
}: CategorySelectProps) {
  const [isOpen, setIsOpen] = useState(false);

  const selectRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((option) => option.value === value);

  function handleSelect(option: CategoryOption) {
    onChange(option.value);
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
      className={`${styles.category_select} ${isOpen ? styles.open : ""}`}
    >
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setIsOpen((current) => !current)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span
          className={selectedOption ? styles.selected_text : styles.placeholder}
        >
          {selectedOption?.label ?? placeholder}
        </span>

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
              aria-selected={value === option.value}
              className={`${styles.option} ${
                value === option.value ? styles.selected : ""
              }`}
              onClick={() => handleSelect(option)}
            >
              <span>{option.label}</span>

              {value === option.value && (
                <span className={styles.check}>✓</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default Select;
