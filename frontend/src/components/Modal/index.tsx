import { useEffect, useState } from "react";
import styles from "./style.module.scss";
import Select from "./components/Select";
import DateSelect from "./components/DateSelect";
import NumberInput from "./components/NumberInput";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type EntryType = "expense" | "income";

const expenseCategories = [
  {
    value: "food",
    label: "Alimentação",
  },
  {
    value: "transport",
    label: "Transporte",
  },
  {
    value: "housing",
    label: "Moradia",
  },
  {
    value: "health",
    label: "Saúde",
  },
  {
    value: "education",
    label: "Educação",
  },
  {
    value: "leisure",
    label: "Lazer",
  },
  {
    value: "shopping",
    label: "Compras",
  },
  {
    value: "bills",
    label: "Contas",
  },
  {
    value: "other",
    label: "Outros",
  },
];

const incomeCategories = [
  {
    value: "salary",
    label: "Salário",
  },
  {
    value: "freelance",
    label: "Freelance",
  },
  {
    value: "investments",
    label: "Investimentos",
  },
  {
    value: "sales",
    label: "Vendas",
  },
  {
    value: "benefits",
    label: "Benefícios",
  },
  {
    value: "gift",
    label: "Presente",
  },
  {
    value: "other",
    label: "Outros",
  },
];

function Modal({ isOpen, onClose }: ModalProps) {
  const [entryType, setEntryType] = useState<EntryType>("expense");

  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");

  const [date, setDate] = useState("");

  const [isRecurring, setIsRecurring] = useState(false);
  const [months, setMonths] = useState("");
  const [isIndefinite, setIsIndefinite] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const originalOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const categories =
    entryType === "expense" ? expenseCategories : incomeCategories;

  function handleTypeChange(type: EntryType) {
    setEntryType(type);

    // Reseta a categoria quando troca entre Expense e Income
    setCategory("");
  }

  function handleRecurringChange() {
    setIsRecurring((current) => !current);

    // Se desativar a frequência, limpa os valores
    if (isRecurring) {
      setMonths("");
      setIsIndefinite(false);
    }
  }

  function handleIndefiniteChange() {
    setIsIndefinite((current) => !current);
    setMonths("");
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const entry = {
      type: entryType,
      amount,
      description,
      category,
      date,
      recurring: isRecurring,
      months: isIndefinite ? null : months,
      indefinite: isIndefinite,
    };

    console.log("Nova entrada:", entry);

    // Aqui futuramente você pode:
    // - salvar no banco
    // - chamar uma API
    // - atualizar o estado da página

    onClose();
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* HEADER */}
        <div className={styles.header}>
          <div className={styles.header_text}>
            <h1 id="modal-title" className={styles.title}>
              New Entry
            </h1>

            <h2 className={styles.subtitle}>LOG YOUR PSYCHIC ENERGY FLOW</h2>
          </div>

          <button
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label="Fechar modal"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          {/* EXPENSE / INCOME */}
          <div className={styles.type_switch}>
            <button
              type="button"
              className={`${styles.type_button} ${
                entryType === "expense" ? styles.active : ""
              }`}
              onClick={() => handleTypeChange("expense")}
            >
              EXPENSE
            </button>

            <button
              type="button"
              className={`${styles.type_button} ${
                entryType === "income" ? styles.active : ""
              }`}
              onClick={() => handleTypeChange("income")}
            >
              INCOME
            </button>
          </div>

          {/* AMOUNT */}
          <div className={styles.field}>
            <label htmlFor="amount" className={styles.label}>
              AURA IMPACT (AMOUNT)
            </label>

            <div className={styles.amount_wrapper}>
              <span className={styles.currency}>R$</span>

              <input
                type="number"
                id="amount"
                name="amount"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                placeholder="0,00"
                min="0"
                step="0,01"
                required
                className={styles.amount_input}
              />
            </div>
          </div>

          {/* DESCRIPTION + CATEGORY */}
          <div className={styles.grid}>
            <div className={styles.field}>
              <label htmlFor="description" className={styles.label}>
                DESCRIPTION
              </label>

              <input
                type="text"
                id="description"
                name="description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="e.g. Cyber Deck Upgrade"
                className={styles.input}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>CATEGORY</label>

              <Select
                value={category}
                options={categories}
                onChange={setCategory}
                placeholder="Select Category"
              />
            </div>
          </div>

          {/* DATE + FREQUENCY */}
          <div className={styles.grid}>
            <div className={styles.field}>
              <label htmlFor="date" className={styles.label}>
                DATE
              </label>

              <DateSelect
                value={date}
                onChange={setDate}
                placeholder="dd/mm/aaaa"
              />
            </div>

            <div className={styles.frequency_container}>
              <div className={styles.frequency_header}>
                <button
                  type="button"
                  className={`${styles.toggle} ${
                    isRecurring ? styles.toggle_active : ""
                  }`}
                  onClick={handleRecurringChange}
                  aria-label="Ativar frequência"
                  aria-pressed={isRecurring}
                >
                  <span />
                </button>

                <div>
                  <span className={styles.label}>FREQUENCY</span>

                  <span className={styles.frequency_description}>
                    {isRecurring ? "RECURRING ENTRY" : "OCCASIONAL / FIXED"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* FREQUENCY OPTIONS */}
          {isRecurring && (
            <div className={styles.recurring_box}>
              <div className={styles.field}>
                <label htmlFor="months" className={styles.label}>
                  HOW MANY MONTHS?
                </label>

                <NumberInput
                  id="months"
                  name="months"
                  value={months}
                  onChange={setMonths}
                  placeholder="e.g. 12"
                  min={1}
                  max={120}
                  step={1}
                  suffix="months"
                  disabled={isIndefinite}
                  required={!isIndefinite}
                />
              </div>

              <label className={styles.checkbox_label}>
                <input
                  type="checkbox"
                  checked={isIndefinite}
                  onChange={handleIndefiniteChange}
                />

                <span className={styles.checkbox_custom} />

                <span>INDEFINITE</span>
              </label>
            </div>
          )}

          {/* BUTTON */}
          <button type="submit" className={styles.submit}>
            CONFIRM ENTRY
          </button>
        </form>
      </div>
    </div>
  );
}

export default Modal;
