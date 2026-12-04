import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import styles from "./style.module.scss";

interface LineChartProps {
  data: {
    name: string;
    value: number;
  }[];
}

const formatMonth = (value: string): string =>
  value.substring(0, 3).toUpperCase();

const formatThousands = (value: number): string => `${value / 1000}k`;

function LineChart({ data }: LineChartProps) {
  return (
    <div className={styles.lineChart}>
      <ResponsiveContainer width="100%" height={300}>
        <RechartsLineChart data={data}>
          <CartesianGrid
            stroke="var(--white)"
            strokeDasharray="5 5"
            strokeOpacity={0.1}
          />

          <XAxis
            dataKey="name"
            tickFormatter={formatMonth}
            stroke="var(--white)"
            fontFamily="var(--label-font)"
            fontSize={12}
          />
          <YAxis
            tickFormatter={formatThousands}
            stroke="var(--white)"
            fontFamily="var(--label-font)"
            fontSize={12}
            color="var(--line-color)"
          />

          <Tooltip
          cursor={false}
            content={({ active, payload, label }) => {
              if (!active || !payload || !payload.length) {
                return null;
              }

              const value = Number(payload[0].value);

              return (
                <div className={styles.tooltip}>
                  <div className={styles.tooltip__label}>
                    {label}
                  </div>

                  <div className={styles.tooltip__value}>
                    {value.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </div>
                </div>
              );
            }}
          />

          <Line
            dataKey="value"
            stroke="var(--line-color)"
            strokeWidth={3}
            dot={true}
          />
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default LineChart;
