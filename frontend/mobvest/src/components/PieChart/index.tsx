import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import styles from "./style.module.scss";
import { useState } from "react";

interface PieChartProps {
  data: {
    name: string;
    value: number;
  }[];
}

function PieChart({ data }: PieChartProps) {
  const [selected, setSelected] = useState<{
    name: string;
    value: number;
  } | null>(null);

  const colors = [
    "var(--pie-color-1)",
    "var(--pie-color-2)",
    "var(--pie-color-3)",
    "var(--pie-color-4)",
  ];

   const shadowColors = [
    "var(--shadow-green)",
    "var(--shadow-red)",
    "var(--shadow-blue)",
    "var(--shadow-roxo)",
  ];

  return (
    <div className={styles.pieChart}>
      <ResponsiveContainer width="100%" height={300}>
        <RechartsPieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius="85%"
            outerRadius="100%"
            paddingAngle={2}
          >
            {data.map((item, index) => (
              <Cell
                key={`cell-${index}`}
                fill={colors[index % colors.length]}
                stroke="none"
                onClick={() => setSelected(item)}
              />
            ))}
          </Pie>
          {selected && (
            <text x="50%" y="47%" textAnchor="middle" dominantBaseline="middle">
              <tspan x="50%" dy="-10" className={styles.centerLabel}>
                {selected.name}
              </tspan>

              <tspan
                x="50%"
                dy="32"
                className={styles.centerValue}
                style={{
                    textShadow: shadowColors[data.findIndex((item) => item.name === selected.name) % shadowColors.length],
                  // fill: colors[data.findIndex((item) => item.name === selected.name) % colors.length],
                }}
              >
                {selected.value.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </tspan>
            </text>
          )}

          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload || !payload.length) {
                return null;
              }

              const item = payload[0];

              const name = item.name;
              const value = Number(item.value);

              const index = data.findIndex((item) => item.name === name);

              const color = colors[index % colors.length];

              return (
                <div className={styles.tooltip}>
                  <div className={styles.tooltip__label}>{name}</div>

                  <div
                    className={styles.tooltip__value}
                    style={{
                      color: color,
                    }}
                  >
                    {value.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </div>
                </div>
              );
            }}
          />
        </RechartsPieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PieChart;
