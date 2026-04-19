import { Calendar, Filter, ArrowUpRight, ArrowDownRight, Tag } from "lucide-react";

const tradeHistory = [
  { id: 'T-1004', symbol: 'NVDA', type: '卖出', date: '2023-10-24 14:30', price: 420.5, quantity: 50, pnl: 4500, pnlPct: 15.2, tags: ['止盈', '波段'] },
  { id: 'T-1003', symbol: 'TSLA', type: '买入', date: '2023-10-21 09:45', price: 210.0, quantity: 100, pnl: null, pnlPct: null, tags: ['建仓', '反弹'] },
  { id: 'T-1002', symbol: 'AMZN', type: '卖出', date: '2023-10-18 11:15', price: 130.2, quantity: 200, pnl: -800, pnlPct: -3.4, tags: ['止损', '破位'] },
  { id: 'T-1001', symbol: 'AAPL', type: '买入', date: '2023-10-15 10:00', price: 175.5, quantity: 150, pnl: null, pnlPct: null, tags: ['加仓', '均线支撑'] },
];

export function History() {
  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900">历史交易分析</h2>
          <p className="text-sm text-neutral-500 mt-1">复盘您的历史交易记录与盈亏表现</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-neutral-200 text-neutral-700 rounded-md text-sm font-medium hover:bg-neutral-50 shadow-sm transition-colors">
            <Filter className="w-4 h-4" />
            筛选
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-neutral-200 text-neutral-700 rounded-md text-sm font-medium hover:bg-neutral-50 shadow-sm transition-colors">
            <Calendar className="w-4 h-4" />
            本月
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm">
          <div className="text-sm font-medium text-neutral-500 mb-2">本月总收益</div>
          <div className="text-3xl font-bold text-green-600 flex items-center">
            +¥8,450.00
          </div>
          <div className="mt-4 h-2 bg-neutral-100 rounded-full overflow-hidden flex">
            <div className="h-full bg-green-500" style={{ width: '70%' }}></div>
            <div className="h-full bg-red-500" style={{ width: '30%' }}></div>
          </div>
          <div className="flex justify-between mt-2 text-xs text-neutral-500">
            <span>胜率 70%</span>
            <span>盈亏比 2.5:1</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm">
          <div className="text-sm font-medium text-neutral-500 mb-2">最佳交易</div>
          <div className="text-xl font-bold text-neutral-900">NVDA (英伟达)</div>
          <div className="text-green-600 font-medium mt-1">+¥12,400.00 (+45.2%)</div>
          <div className="text-xs text-neutral-500 mt-2 flex items-center gap-1">
            <Tag className="w-3 h-3" />
            突破追高策略
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm">
          <div className="text-sm font-medium text-neutral-500 mb-2">最差交易</div>
          <div className="text-xl font-bold text-neutral-900">AMZN (亚马逊)</div>
          <div className="text-red-600 font-medium mt-1">-¥3,200.00 (-8.4%)</div>
          <div className="text-xs text-neutral-500 mt-2 flex items-center gap-1">
            <Tag className="w-3 h-3" />
            财报不及预期止损
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-neutral-200 bg-neutral-50/50">
          <h3 className="text-lg font-bold text-neutral-800">交易流水</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-neutral-50 text-neutral-500 border-b border-neutral-200">
              <tr>
                <th className="px-6 py-4 font-medium">流水号 / 时间</th>
                <th className="px-6 py-4 font-medium">标的</th>
                <th className="px-6 py-4 font-medium">方向</th>
                <th className="px-6 py-4 font-medium text-right">成交均价</th>
                <th className="px-6 py-4 font-medium text-right">成交数量</th>
                <th className="px-6 py-4 font-medium">交易标签</th>
                <th className="px-6 py-4 font-medium text-right">实现盈亏</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {tradeHistory.map((trade) => (
                <tr key={trade.id} className="hover:bg-neutral-50/80 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-mono text-xs text-neutral-500">{trade.id}</div>
                    <div className="text-sm font-medium text-neutral-900 mt-0.5">{trade.date}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-neutral-900">{trade.symbol}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                      trade.type === '买入' ? 'bg-blue-50 text-blue-700' : 'bg-neutral-100 text-neutral-700'
                    }`}>
                      {trade.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-neutral-900 font-medium">
                    ${trade.price.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-right text-neutral-700">
                    {trade.quantity}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {trade.tags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 bg-neutral-100 text-neutral-600 rounded text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {trade.pnl !== null ? (
                      <div className={`font-medium flex items-center justify-end ${trade.pnl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {trade.pnl >= 0 ? '+' : ''}${Math.abs(trade.pnl)}
                        <span className="text-xs ml-2 text-neutral-500 font-normal">
                          ({trade.pnlPct > 0 ? '+' : ''}{trade.pnlPct}%)
                        </span>
                      </div>
                    ) : (
                      <span className="text-neutral-400">-</span>
                    )}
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
