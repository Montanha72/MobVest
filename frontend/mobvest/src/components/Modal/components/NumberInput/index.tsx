import styles from "./style.module.scss";

interface NumberInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  disabled?: boolean;
  required?: boolean;
  id?: string;
  name?: string;
}

function NumberInput({
  value,
  onChange,
  placeholder = "Digite um valor",
  min,
  max,
  step = 1,
  suffix,
  disabled = false,
  required = false,
  id,
  name,
}: NumberInputProps) {
  const numericValue = value === "" ? NaN : Number(value);

  function handleIncrement() {
    const currentValue = Number.isFinite(numericValue)
      ? numericValue
      : min ?? 0;

    const nextValue = currentValue + step;

    if (max !== undefined && nextValue > max) {
      onChange(String(max));
      return;
    }

    onChange(String(Number(nextValue.toFixed(10))));
  }

  function handleDecrement() {
    const currentValue = Number.isFinite(numericValue)
      ? numericValue
      : min ?? 0;

    const nextValue = currentValue - step;

    if (min !== undefined && nextValue < min) {
      onChange(String(min));
      return;
    }

    onChange(String(Number(nextValue.toFixed(10))));
  }

  function handleChange(inputValue: string) {
    if (inputValue === "") {
      onChange("");
      return;
    }

    const parsedValue = Number(inputValue);

    if (!Number.isFinite(parsedValue)) return;

    if (min !== undefined && parsedValue < min) return;
    if (max !== undefined && parsedValue > max) return;

    onChange(inputValue);
  }

  const decrementDisabled =
    disabled ||
    (Number.isFinite(numericValue) &&
      min !== undefined &&
      numericValue <= min);

  const incrementDisabled =
    disabled ||
    (Number.isFinite(numericValue) &&
      max !== undefined &&
      numericValue >= max);

  return (
    <div
      className={`${styles.number_input} ${
        disabled ? styles.disabled : ""
      }`}
    >
      <input
        type="number"
        id={id}
        name={name}
        value={value}
        onChange={(event) => handleChange(event.target.value)}
        placeholder={placeholder}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        required={required}
        className={styles.input}
      />

      {suffix && (
        <span className={styles.suffix}>
          {suffix}
        </span>
      )}

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.control}
          onClick={handleIncrement}
          disabled={incrementDisabled}
          aria-label="Aumentar valor"
          tabIndex={-1}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="m7 14 5-5 5 5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          type="button"
          className={styles.control}
          onClick={handleDecrement}
          disabled={decrementDisabled}
          aria-label="Diminuir valor"
          tabIndex={-1}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="m7 10 5 5 5-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default NumberInput;