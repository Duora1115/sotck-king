import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { TrendingUp, TrendingDown, Activity, ShieldCheck, DollarSign } from "lucide-react";

const equityData = [
  { date: "1月", value: 100000 },
  { date: "2月", value: 105000 },
  { date: "3月", value: 102000 },
  { date: "4月", value: 108000 },
  { date: "5月", value: 115000 },
  { date: "6月", value: 112000 },
  { date: "7月", value: 125000 },
];

export function Dashboard() {
  const kpis = [
    { label: "总资产", value: "¥125,000.00", icon: DollarSign, trend: "+25%", color: "text-green-600" },
    { label: "月度收益", value: "¥13,000.00", icon: TrendingUp, trend: "+11.6%", color: "text-green-600" },
    { label: "活跃持仓", value: "8", icon: Activity, trend: "-2", color: "text-red-500" },
    { label: "执行军规", value: "12", icon: ShieldCheck, trend: "稳定", color: "text-blue-600" },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900">资产概览</h2>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 shadow-sm transition-colors">
            导出报告
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-neutral-500">{kpi.label}</span>
              <kpi.icon className="w-5 h-5 text-neutral-400" />
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-2xl font-bold text-neutral-900">{kpi.value}</span>
              <span className={`text-sm font-medium ${kpi.color}`}>{kpi.trend}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-neutral-200 shadow-sm">
          <h3 className="text-lg font-bold text-neutral-800 mb-6">净值曲线</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={equityData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#6b7280' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280' }} dx={-10} domain={['dataMin - 5000', 'dataMax + 5000']} />
                <Tooltip
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                  labelStyle={{ color: '#374151', fontWeight: 'bold', marginBottom: '4px' }}
                />
                <Area type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm">
          <h3 className="text-lg font-bold text-neutral-800 mb-6">近期操作</h3>
          <div className="space-y-4">
            {[
              { type: '买入', asset: 'AAPL (苹果)', price: '$150.2', date: '2小时前', color: 'text-red-600', bg: 'bg-red-50' },
              { type: '卖出', asset: 'TSLA (特斯拉)', price: '$198.5', date: '昨天', color: 'text-green-600', bg: 'bg-green-50' },
              { type: '策略', asset: '均线突破策略', price: '执行', date: '2天前', color: 'text-blue-600', bg: 'bg-blue-50' },
              { type: '军规', asset: '止损触碰', price: '警告', date: '3天前', color: 'text-amber-600', bg: 'bg-amber-50' },
            ].map((action, i) => (
              <div key={i} className="flex items-center justify-between border-b border-neutral-100 last:border-0 pb-4 last:pb-0">
                <div className="flex items-center gap-3">
                  <div className={`px-2.5 py-1 rounded text-xs font-semibold ${action.bg} ${action.color}`}>
                    {action.type}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-neutral-800">{action.asset}</div>
                    <div className="text-xs text-neutral-500">{action.date}</div>
                  </div>
                </div>
                <div className="text-sm font-medium text-neutral-900">{action.price}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
