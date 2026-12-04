import { useEffect, useRef, useState } from "react";
import styles from "./style.module.scss";

interface DateSelectProps {
  value: string;
  onChange: (date: string) => void;
  placeholder?: string;
}

const weekDays = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];

const monthNames = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

function parseDate(value: string): Date | null {
  if (!value) return null;

  const [year, month, day] = value.split("-").map(Number);

  if (!year || !month || !day) return null;

  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

function formatDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
}

function toInputValue(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function isSameDay(first: Date, second: Date): boolean {
  return (
    first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth() &&
    first.getDate() === second.getDate()
  );
}

function DateSelect({
  value,
  onChange,
  placeholder = "dd/mm/aaaa",
}: DateSelectProps) {
  const [isOpen, setIsOpen] = useState(false);

  const selectedDate = parseDate(value);
  const today = new Date();

  const [visibleMonth, setVisibleMonth] = useState(() => {
    const initialDate = parseDate(value) ?? new Date();

    return new Date(initialDate.getFullYear(), initialDate.getMonth(), 1);
  });

  const selectRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (value) {
      const date = parseDate(value);

      if (date) {
        setVisibleMonth(new Date(date.getFullYear(), date.getMonth(), 1));
      }
    }
  }, [value]);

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

  const firstDay = new Date(
    visibleMonth.getFullYear(),
    visibleMonth.getMonth(),
    1,
  );

  // O calendário começa no domingo.
  const calendarStart = new Date(
    firstDay.getFullYear(),
    firstDay.getMonth(),
    1 - firstDay.getDay(),
  );

  const calendarDays = Array.from({ length: 42 }, (_, index) => {
    const date = new Date(calendarStart);

    date.setDate(calendarStart.getDate() + index);

    return date;
  });

  function changeMonth(offset: number) {
    setVisibleMonth(
      (current) =>
        new Date(current.getFullYear(), current.getMonth() + offset, 1),
    );
  }

  function handleSelectDate(date: Date) {
    onChange(toInputValue(date));
    setVisibleMonth(new Date(date.getFullYear(), date.getMonth(), 1));
    setIsOpen(false);
  }

  function handleToday() {
    const date = new Date();

    handleSelectDate(date);
  }

  return (
    <div
      ref={selectRef}
      className={`${styles.date_select} ${isOpen ? styles.open : ""}`}
    >
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setIsOpen((current) => !current)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <svg
          className={styles.calendar_icon}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="3"
            y="5"
            width="18"
            height="16"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M16 3v4M8 3v4M3 10h18"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>

        <span className={selectedDate ? styles.date_text : styles.placeholder}>
          {selectedDate ? formatDate(selectedDate) : placeholder}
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
        <div
          className={styles.calendar}
          role="dialog"
          aria-label="Selecionar data"
        >
          <div className={styles.calendar_header}>
            <button
              type="button"
              className={styles.month_arrow}
              onClick={() => changeMonth(-1)}
              aria-label="Mês anterior"
            >
              ‹
            </button>

            <span className={styles.month_title}>
              {monthNames[visibleMonth.getMonth()]} {visibleMonth.getFullYear()}
            </span>

            <button
              type="button"
              className={styles.month_arrow}
              onClick={() => changeMonth(1)}
              aria-label="Próximo mês"
            >
              ›
            </button>
          </div>

          <div className={styles.calendar_grid}>
            {weekDays.map((day) => (
              <span key={day} className={styles.week_day}>
                {day}
              </span>
            ))}

            {calendarDays.map((date) => {
              const isCurrentMonth =
                date.getMonth() === visibleMonth.getMonth();

              const isSelected =
                selectedDate !== null && isSameDay(date, selectedDate);

              const isToday = isSameDay(date, today);

              return (
                <button
                  key={toInputValue(date)}
                  type="button"
                  className={[
                    styles.day,
                    !isCurrentMonth ? styles.other_month : "",
                    isSelected ? styles.selected : "",
                    isToday ? styles.today : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  onClick={() => handleSelectDate(date)}
                  aria-pressed={isSelected}
                  aria-label={formatDate(date)}
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className={styles.today_button}
            onClick={handleToday}
          >
            <span>◷</span>
            Hoje
          </button>
        </div>
      )}
    </div>
  );
}

export default DateSelect;
