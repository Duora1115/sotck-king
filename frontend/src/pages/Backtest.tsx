import { useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Play, Settings2, Code, BarChart3, Clock, AlertTriangle } from "lucide-react";

export function Backtest() {
  const [isRunning, setIsRunning] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const mockBacktestData = [
    { date: "2020-01", value: 100000, benchmark: 100000 },
    { date: "2020-06", value: 105000, benchmark: 98000 },
    { date: "2021-01", value: 122000, benchmark: 110000 },
    { date: "2021-06", value: 118000, benchmark: 115000 },
    { date: "2022-01", value: 145000, benchmark: 125000 },
    { date: "2022-06", value: 132000, benchmark: 105000 },
    { date: "2023-01", value: 158000, benchmark: 112000 },
    { date: "2023-06", value: 175000, benchmark: 128000 },
    { date: "2024-01", value: 210000, benchmark: 145000 },
  ];

  const handleRunBacktest = () => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setShowResults(true);
    }, 1500);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900">量化策略回测</h2>
          <p className="text-sm text-neutral-500 mt-1">配置参数并运行历史数据回测，验证您的交易逻辑</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-neutral-100 text-neutral-600 rounded-md text-sm font-medium">
          <Clock className="w-4 h-4" />
          上次回测: 2天前
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-6">
              <Settings2 className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-bold text-neutral-800">策略配置</h3>
            </div>

            <form className="space-y-4" onSubmit={e => e.preventDefault()}>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-neutral-700">选择策略模型</label>
                <select className="w-full px-3 py-2 border border-neutral-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500">
                  <option>双均线交叉 (MACD)</option>
                  <option>海龟交易法</option>
                  <option>布林带均值回归</option>
                  <option>自定义 Python 脚本</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-neutral-700">起始资金</label>
                  <input type="text" defaultValue="100,000" className="w-full px-3 py-2 border border-neutral-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-neutral-700">基准标的</label>
                  <input type="text" defaultValue="SPY (标普500)" className="w-full px-3 py-2 border border-neutral-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-neutral-700">回测区间</label>
                <div className="flex items-center gap-2">
                  <input type="date" defaultValue="2020-01-01" className="w-full px-3 py-2 border border-neutral-300 rounded-md text-sm text-neutral-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                  <span className="text-neutral-400">至</span>
                  <input type="date" defaultValue="2024-01-01" className="w-full px-3 py-2 border border-neutral-300 rounded-md text-sm text-neutral-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                </div>
              </div>

              <div className="space-y-1.5 pt-4 border-t border-neutral-100">
                <label className="text-sm font-medium text-neutral-700">参数组设置</label>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-500">快线周期 (Short MA)</span>
                  <input type="number" defaultValue={10} className="w-20 px-2 py-1 border border-neutral-300 rounded-md text-center focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-500">慢线周期 (Long MA)</span>
                  <input type="number" defaultValue={50} className="w-20 px-2 py-1 border border-neutral-300 rounded-md text-center focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-500">止损线 (%)</span>
                  <input type="number" defaultValue={5} className="w-20 px-2 py-1 border border-neutral-300 rounded-md text-center focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                </div>
              </div>

              <button
                onClick={handleRunBacktest}
                disabled={isRunning}
                className="w-full mt-6 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-md text-sm font-bold hover:bg-blue-700 shadow-sm transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isRunning ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    正在执行回测引擎...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    运行回测
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="bg-neutral-900 rounded-xl border border-neutral-800 shadow-sm p-6 text-neutral-300">
            <div className="flex items-center gap-2 mb-4">
              <Code className="w-5 h-5 text-neutral-400" />
              <h3 className="text-sm font-medium text-neutral-100">策略伪代码</h3>
            </div>
            <pre className="text-[11px] font-mono leading-relaxed overflow-x-auto text-green-400">
{`def on_data(context, data):
    short_ma = data.history('close', 10)
    long_ma = data.history('close', 50)

    if short_ma > long_ma
       and not context.portfolio.positions:
        order_target_percent(context.asset, 1.0)

    elif short_ma < long_ma
       and context.portfolio.positions:
        order_target_percent(context.asset, 0.0)

    # Risk Management
    if current_loss > 0.05:
        close_all_positions()
`}
            </pre>
          </div>
        </div>

        <div className="lg:col-span-8">
          {showResults ? (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-6">
                <div className="flex items-center gap-2 mb-6">
                  <BarChart3 className="w-5 h-5 text-blue-600" />
                  <h3 className="text-lg font-bold text-neutral-800">绩效曲线</h3>
                </div>

                <div className="h-[350px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={mockBacktestData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorStrategy" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                      <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} dx={-10} tickFormatter={(val) => `${val / 1000}k`} />
                      <Tooltip
                        contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
                        formatter={(value: number, name: string) => [
                          `¥${value.toLocaleString()}`,
                          name === 'value' ? '策略净值' : '基准净值'
                        ]}
                      />
                      <Area type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorStrategy)" name="value" />
                      <Area type="monotone" dataKey="benchmark" stroke="#94a3b8" strokeWidth={2} fillOpacity={0} name="benchmark" strokeDasharray="5 5" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="flex items-center justify-center gap-6 mt-4 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-blue-600"></span>
                    <span className="text-neutral-600">策略净值</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-neutral-400 border border-dashed border-neutral-600"></span>
                    <span className="text-neutral-600">基准净值 (SPY)</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-xl border border-neutral-200 shadow-sm text-center">
                  <div className="text-xs text-neutral-500 mb-1">累计收益率</div>
                  <div className="text-xl font-bold text-green-600">+110.0%</div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-neutral-200 shadow-sm text-center">
                  <div className="text-xs text-neutral-500 mb-1">年化收益率</div>
                  <div className="text-xl font-bold text-blue-600">20.4%</div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-neutral-200 shadow-sm text-center">
                  <div className="text-xs text-neutral-500 mb-1">最大回撤</div>
                  <div className="text-xl font-bold text-red-600">-15.2%</div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-neutral-200 shadow-sm text-center">
                  <div className="text-xs text-neutral-500 mb-1">夏普比率</div>
                  <div className="text-xl font-bold text-neutral-900">1.45</div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-neutral-200 shadow-sm text-center">
                  <div className="text-xs text-neutral-500 mb-1">胜率 (Win Rate)</div>
                  <div className="text-xl font-bold text-neutral-900">58.5%</div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-neutral-200 shadow-sm text-center">
                  <div className="text-xs text-neutral-500 mb-1">盈亏比</div>
                  <div className="text-xl font-bold text-neutral-900">2.1 : 1</div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-neutral-200 shadow-sm text-center">
                  <div className="text-xs text-neutral-500 mb-1">交易次数</div>
                  <div className="text-xl font-bold text-neutral-900">42次</div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-neutral-200 shadow-sm text-center">
                  <div className="text-xs text-neutral-500 mb-1">阿尔法 (Alpha)</div>
                  <div className="text-xl font-bold text-green-600">8.5%</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[500px] flex items-center justify-center bg-neutral-50/50 rounded-xl border border-neutral-200 border-dashed">
              <div className="text-center max-w-sm">
                <AlertTriangle className="w-12 h-12 text-neutral-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-neutral-800 mb-2">尚未运行回测</h3>
                <p className="text-sm text-neutral-500">
                  调整左侧的策略参数，点击"运行回测"以查看策略在历史数据中的表现评估。
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Backtest;
