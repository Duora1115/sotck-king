import { ShieldCheck, Plus, AlertCircle, Edit2, Trash2, CheckCircle2 } from "lucide-react";

export function Rules() {
  const rules = [
    {
      id: 1,
      category: "风控军规",
      title: "单笔亏损不超过总资金的 2%",
      description: "在开仓前必须设置硬止损，一旦触及无条件平仓。任何情况下不允许抗单。",
      status: "active",
      violations: 1,
      lastViolated: "2023-09-15",
    },
    {
      id: 2,
      category: "纪律军规",
      title: "不交易盘前/盘后市场",
      description: "盘前盘后流动性差，滑点大，必须在常规交易时间内完成买卖操作。",
      status: "active",
      violations: 0,
      lastViolated: null,
    },
    {
      id: 3,
      category: "策略军规",
      title: "均线空头排列不做多",
      description: "在日线级别，如果 20 日、50 日、200 日均线呈空头排列，绝对禁止做多。顺势而为。",
      status: "active",
      violations: 3,
      lastViolated: "2023-08-02",
    },
    {
      id: 4,
      category: "情绪军规",
      title: "连续亏损三单强制休息",
      description: "当日连续亏损三单，说明市场环境不适合当前策略或个人情绪失控。立即关闭软件，次日再战。",
      status: "active",
      violations: 0,
      lastViolated: null,
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900">个人交易军规</h2>
          <p className="text-sm text-neutral-500 mt-1">记录并严格遵守您的交易纪律，战胜人性的弱点</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 shadow-sm transition-colors">
          <Plus className="w-4 h-4" />
          新增军规
        </button>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3 mb-6">
        <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
        <div>
          <h4 className="text-sm font-bold text-amber-800">纪律提示</h4>
          <p className="text-xs text-amber-700 mt-1">您在过去 30 天内违反了 1 次交易军规（单笔亏损超过2%）。请反思交易记录，保持客观理性的交易状态。</p>
        </div>
      </div>

      <div className="grid gap-4">
        {rules.map((rule) => (
          <div key={rule.id} className="bg-white rounded-xl border border-neutral-200 p-5 shadow-sm hover:border-blue-300 transition-colors group">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold tracking-wide uppercase bg-neutral-100 text-neutral-500">
                      {rule.category}
                    </span>
                    <h3 className="text-base font-bold text-neutral-900">{rule.title}</h3>
                  </div>
                  <p className="text-sm text-neutral-600 leading-relaxed max-w-2xl">
                    {rule.description}
                  </p>

                  <div className="flex items-center gap-4 mt-4 text-xs font-medium">
                    <div className="flex items-center gap-1.5 text-neutral-500">
                      <span className="w-2 h-2 rounded-full bg-green-500"></span>
                      状态: 生效中
                    </div>
                    <div className={`flex items-center gap-1.5 ${rule.violations > 0 ? 'text-amber-600' : 'text-neutral-500'}`}>
                      违反次数: {rule.violations}次
                    </div>
                    {rule.lastViolated && (
                      <div className="text-neutral-400">
                        最后违反: {rule.lastViolated}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2 text-neutral-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors">
                  <CheckCircle2 className="w-4 h-4" />
                </button>
                <button className="p-2 text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 rounded-md transition-colors">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button className="p-2 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Rules;
