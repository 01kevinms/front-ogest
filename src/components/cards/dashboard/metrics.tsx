import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
interface RequestCharts{
    requestMovements:{
        month: string;
        input: number;
        output: number;
    }
}

interface Props {
  requestMovements: RequestCharts[];
}

export function MetricCards({ requestMovements }: Props) {

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-zinc-900">
          Movimentação de Estoque
        </h2>

        <p className="text-sm text-zinc-500">
          Entradas e saídas por mês
        </p>
      </div>
<ResponsiveContainer width="100%" height={320}>
      <LineChart
        data={requestMovements}
        >
        <CartesianGrid strokeDasharray="4 4" />

        <XAxis dataKey="month" />

        <YAxis allowDecimals={false} />

        <Tooltip />

        <Legend />

        <Line
          type="monotone"
          dataKey="input"
          name="Entradas"
          stroke="#22c55e"
          strokeWidth={3}
          dot={{ r: 4 }}
          activeDot={{ r: 6 }}
          />

        <Line
          type="monotone"
          dataKey="output"
          name="Saídas"
          stroke="#ef4444"
          strokeWidth={3}
          dot={{ r: 4 }}
          activeDot={{ r: 6 }}
          />
      </LineChart>
          </ResponsiveContainer>
    </div>
  );
}