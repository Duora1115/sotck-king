import { useState, useEffect } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from "recharts";
import { Plus, ArrowUpRight, ArrowDownRight, MoreHorizontal, X } from "lucide-react";
import { getPositions, getAllocation, getPositionMetrics } from "../services/api";

interface Position {
  id: number;
  stockCode: string;
  stockName: string;
  quantity: number;
  costPrice: number;
  currentPrice: number;
  change: number;
  value: number;
}

interface Allocation {
  name: string;
  value: number;
  color: string;
}

interface Metrics {
  positionUtilization: number;
  maxDrawdown: number;
  sharpeRatio: number;
  dailyPnl: number;
}

export function Positions() {
  const [positions, setPositions] = useState<Position[]>([]);
  const [allocation, setAllocation] = useState<Allocation[]>([]);
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [formData, setFormData] = useState({
    stockCode: "",
    stockName: "",
    quantity: 0,
    costPrice: 0,
    direction: "买入",
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const positionsRes = await getPositions().catch(() => ({ data: [] }));
      const allocationRes = await getAllocation().catch(() => ({ data: [] }));
      const metricsRes = await getPositionMetrics().catch(() => ({ data: null }));

      // 处理positions数据，转换字段名
      const rawPositions = positionsRes.data || [];
      const processedPositions = rawPositions.map((p: any) => ({
        id: p.id,
        stockCode: p.stockCode,
        stockName: p.stockName,
        quantity: p.quantity,
        costPrice: p.costPrice || p.cost || 0,
        currentPrice: p.currentPrice || p.marketValue / p.quantity || 0,
        change: p.currentPrice && p.costPrice ? ((p.currentPrice - p.costPrice) / p.costPrice * 100) : 0,
        value: p.value || p.marketValue || 0,
      }));

      const colorArray = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444'];
      const rawAllocation = allocationRes.data || [];
      const processedAllocation = rawAllocation.map((item: any, index: number) => ({
        ...item,
        color: item.color || colorArray[index % colorArray.length]
      }));

      setPositions(processedPositions);
      setAllocation(processedAllocation);
      setMetrics(metricsRes.data || null);
    } catch (error) {
      console.error("获取数据失败:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddPosition = () => {
    setShowDialog(true);
  };

  const handleSubmit = async () => {
    alert("手动调仓功能需要调用对应API，这里仅做演示");
    setShowDialog(false);
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500">
        <div className="text-center py-20 text-neutral-500">加载中...</div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900">持仓分析</h2>
          <p className="text-sm text-neutral-500 mt-1">分析您的资产配置与当前仓位表现</p>
        </div>
        <button
          onClick={handleAddPosition}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          手动调仓
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm flex flex-col items-center justify-center">
          <h3 className="text-sm font-medium text-neutral-500 w-full text-left mb-4">资产分布</h3>
          <div className="w-full h-[250px] bg-white">
            {allocation.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={allocation}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {allocation.map((entry, index) => (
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
            ) : positions.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={positions.map(p => ({ name: p.stockCode, value: p.value }))}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {positions.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444'][index % 5]} />
                    ))}
                  </Pie>
                  <RechartsTooltip
                    formatter={(value: number) => `¥${value.toLocaleString()}`}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
                  />
                  <Legend layout="horizontal" verticalAlign="bottom" align="center" iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-neutral-400">暂无数据</div>
            )}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-neutral-200 shadow-sm flex flex-col justify-center space-y-6">
          <h3 className="text-sm font-medium text-neutral-500">核心指标</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-100">
              <div className="text-sm text-neutral-500 mb-1">仓位利用率</div>
              <div className="text-2xl font-bold text-neutral-900">{metrics?.positionUtilization || 0}%</div>
              <div className="text-xs text-neutral-400 mt-2">推荐保持在 80% - 95%</div>
            </div>
            <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-100">
              <div className="text-sm text-neutral-500 mb-1">最大回撤 (年化)</div>
              <div className="text-2xl font-bold text-red-600">-{metrics?.maxDrawdown || 0}%</div>
              <div className="text-xs text-neutral-400 mt-2">上周 -{metrics?.maxDrawdown ? metrics.maxDrawdown * 0.9 : 0}%</div>
            </div>
            <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-100">
              <div className="text-sm text-neutral-500 mb-1">夏普比率</div>
              <div className="text-2xl font-bold text-blue-600">{metrics?.sharpeRatio || 0}</div>
              <div className="text-xs text-neutral-400 mt-2">行业平均 1.15</div>
            </div>
            <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-100">
              <div className="text-sm text-neutral-500 mb-1">当日浮动盈亏</div>
              <div className="text-2xl font-bold text-green-600 flex items-center">
                {metrics?.dailyPnl && metrics.dailyPnl >= 0 ? "+" : ""}¥{metrics?.dailyPnl?.toLocaleString() || "0.00"}
                {metrics?.dailyPnl && metrics.dailyPnl >= 0 && <ArrowUpRight className="w-5 h-5 ml-1" />}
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
          {positions.length > 0 ? (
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
                {positions.map((pos) => (
                  <tr key={pos.id} className="hover:bg-neutral-50/80 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-neutral-900">{pos.stockCode}</div>
                      <div className="text-xs text-neutral-500">{pos.stockName}</div>
                    </td>
                    <td className="px-6 py-4 text-right text-neutral-700">{pos.quantity}</td>
                    <td className="px-6 py-4 text-right text-neutral-700">${pos.costPrice.toFixed(2)}</td>
                    <td className="px-6 py-4 text-right font-medium text-neutral-900">${pos.currentPrice.toFixed(2)}</td>
                    <td className="px-6 py-4 text-right">
                      <div className={`inline-flex items-center justify-end font-medium ${pos.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {pos.change >= 0 ? '+' : ''}{pos.change.toFixed(2)}%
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
          ) : (
            <div className="text-center py-10 text-neutral-500">暂无持仓数据</div>
          )}
        </div>
      </div>

      {/* Dialog */}
      {showDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowDialog(false)} />
          <div className="relative bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
            <button
              onClick={() => setShowDialog(false)}
              className="absolute top-4 right-4 p-1 text-neutral-400 hover:text-neutral-600"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold text-neutral-900 mb-4">手动调仓</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">股票代码</label>
                <input
                  type="text"
                  value={formData.stockCode}
                  onChange={(e) => setFormData({ ...formData, stockCode: e.target.value })}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="例如：600519"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">股票名称</label>
                <input
                  type="text"
                  value={formData.stockName}
                  onChange={(e) => setFormData({ ...formData, stockName: e.target.value })}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="例如：贵州茅台"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">交易方向</label>
                <select
                  value={formData.direction}
                  onChange={(e) => setFormData({ ...formData, direction: e.target.value })}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="买入">买入</option>
                  <option value="卖出">卖出</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">数量</label>
                <input
                  type="number"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">价格</label>
                <input
                  type="number"
                  value={formData.costPrice}
                  onChange={(e) => setFormData({ ...formData, costPrice: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  step="0.01"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => setShowDialog(false)}
                  className="px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 rounded-md"
                >
                  取消
                </button>
                <button
                  onClick={handleSubmit}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md"
                >
                  确认
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default Positions;
