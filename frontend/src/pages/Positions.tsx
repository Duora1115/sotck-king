import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from "recharts";
import { Plus, ArrowUpRight, ArrowDownRight, MoreHorizontal } from "lucide-react";

const allocationData = [
  { name: '科技股', value: 45000, color: '#3b82f6' },
  { name: '消费品', value: 30000, color: '#10b981' },
  { name: '医药生物', value: 20000, color: '#f59e0b' },
  { name: '金融', value: 15000, color: '#8b5cf6' },
  { name: '现金', value: 15000, color: '#94a3b8' },
];

const holdings = [
  { symbol: 'AAPL', name: '苹果公司', quantity: 150, avgPrice: 145.2, currentPrice: 150.2, change: 3.44, value: 22530 },
  { symbol: 'MSFT', name: '微软', quantity: 80, avgPrice: 320.5, currentPrice: 310.1, change: -3.24, value: 24808 },
  { symbol: 'TSLA', name: '特斯拉', quantity: 45, avgPrice: 180.0, currentPrice: 198.5, change: 10.28, value: 8932.5 },
  { symbol: 'JPM', name: '摩根大通', quantity: 100, avgPrice: 135.0, currentPrice: 142.3, change: 5.41, value: 14230 },
];

export function Positions() {
  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900">持仓分析</h2>
          <p className="text-sm text-neutral-500 mt-1">分析您的资产配置与当前仓位表现</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 shadow-sm transition-colors">
          <Plus className="w-4 h-4" />
          手动调仓
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm flex flex-col items-center justify-center">
          <h3 className="text-sm font-medium text-neutral-500 w-full text-left mb-4">资产分布</h3>
          <div className="w-full h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={allocationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {allocationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip
                  formatter={(value: number) => `¥${value.toLocaleString()}`}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
                />
                <Legend layout="horizontal" verticalAlign="bottom" align="center" iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-neutral-200 shadow-sm flex flex-col justify-center space-y-6">
          <h3 className="text-sm font-medium text-neutral-500">核心指标</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-100">
              <div className="text-sm text-neutral-500 mb-1">仓位利用率</div>
              <div className="text-2xl font-bold text-neutral-900">88.0%</div>
              <div className="text-xs text-neutral-400 mt-2">推荐保持在 80% - 95%</div>
            </div>
            <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-100">
              <div className="text-sm text-neutral-500 mb-1">最大回撤 (年化)</div>
              <div className="text-2xl font-bold text-red-600">-12.4%</div>
              <div className="text-xs text-neutral-400 mt-2">上周 -11.2%</div>
            </div>
            <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-100">
              <div className="text-sm text-neutral-500 mb-1">夏普比率</div>
              <div className="text-2xl font-bold text-blue-600">1.82</div>
              <div className="text-xs text-neutral-400 mt-2">行业平均 1.15</div>
            </div>
            <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-100">
              <div className="text-sm text-neutral-500 mb-1">当日浮动盈亏</div>
              <div className="text-2xl font-bold text-green-600 flex items-center">
                +¥1,245.00
                <ArrowUpRight className="w-5 h-5 ml-1" />
              </div>
              <div className="text-xs text-neutral-400 mt-2">更新于 10分钟前</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-neutral-200 flex items-center justify-between bg-neutral-50/50">
          <h3 className="text-lg font-bold text-neutral-800">当前持仓明细</h3>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="搜索代码..."
              className="px-3 py-1.5 text-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-neutral-50 text-neutral-500 border-b border-neutral-200">
              <tr>
                <th className="px-6 py-4 font-medium">标的</th>
                <th className="px-6 py-4 font-medium text-right">持仓数量</th>
                <th className="px-6 py-4 font-medium text-right">持仓成本</th>
                <th className="px-6 py-4 font-medium text-right">现价</th>
                <th className="px-6 py-4 font-medium text-right">浮动比例</th>
                <th className="px-6 py-4 font-medium text-right">持仓市值</th>
                <th className="px-6 py-4 font-medium text-center">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {holdings.map((pos) => (
                <tr key={pos.symbol} className="hover:bg-neutral-50/80 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-neutral-900">{pos.symbol}</div>
                    <div className="text-xs text-neutral-500">{pos.name}</div>
                  </td>
                  <td className="px-6 py-4 text-right text-neutral-700">{pos.quantity}</td>
                  <td className="px-6 py-4 text-right text-neutral-700">${pos.avgPrice.toFixed(2)}</td>
                  <td className="px-6 py-4 text-right font-medium text-neutral-900">${pos.currentPrice.toFixed(2)}</td>
                  <td className="px-6 py-4 text-right">
                    <div className={`inline-flex items-center justify-end font-medium ${pos.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {pos.change >= 0 ? '+' : ''}{pos.change}%
                      {pos.change >= 0 ? <ArrowUpRight className="w-3.5 h-3.5 ml-1" /> : <ArrowDownRight className="w-3.5 h-3.5 ml-1" />}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right text-neutral-900 font-medium">
                    ${pos.value.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className="p-1.5 text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 rounded-md transition-colors">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Positions;
