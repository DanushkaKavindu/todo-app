import { LineChart, Line, XAxis, ResponsiveContainer, Dot, Tooltip } from "recharts";

export default function TrendChart({ data }) {
  return (
    <div className="glass rounded-4xl p-6 shadow-card">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-sm font-semibold text-ink/70">Weekly Completion Trend</p>
        <span className="rounded-full bg-mint/30 px-3 py-1 text-xs font-medium text-ink/60">
          On track
        </span>
      </div>
      <div className="h-40 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#1c1c2866" }}
            />
            <Tooltip
              contentStyle={{
                borderRadius: 14,
                border: "none",
                boxShadow: "0 8px 30px -10px rgba(90,60,160,0.3)",
                fontSize: 12
              }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#9fe3d0"
              strokeWidth={3}
              dot={(props) =>
                props.payload.highlight ? (
                  <Dot {...props} r={6} fill="#9fe3d0" stroke="#fff" strokeWidth={2} />
                ) : (
                  <Dot {...props} r={0} />
                )
              }
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
