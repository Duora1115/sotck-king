import { useState, useEffect } from "react";
import { ShieldCheck, Plus, AlertCircle, Edit2, Trash2, CheckCircle2, X } from "lucide-react";
import { getRules, createRule, updateRule, deleteRule } from "../services/api";

interface Rule {
  id: number;
  title: string;
  category: string;
  description: string;
  status: string;
  violations: number;
  lastViolated: string | null;
}

export function Rules() {
  const [rules, setRules] = useState<Rule[]>([]);
  const [loading, setLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [editingRule, setEditingRule] = useState<Rule | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    category: "风控军规",
    description: "",
  });

  useEffect(() => {
    fetchRules();
  }, []);

  const fetchRules = async () => {
    try {
      const res = await getRules();
      setRules(res.data || []);
    } catch (error) {
      console.error("获取规则失败:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingRule(null);
    setFormData({ title: "", category: "风控军规", description: "" });
    setShowDialog(true);
  };

  const handleEdit = (rule: Rule) => {
    setEditingRule(rule);
    setFormData({
      title: rule.title,
      category: rule.category,
      description: rule.description,
    });
    setShowDialog(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("确定要删除这条军规吗？")) return;
    try {
      await deleteRule(id);
      fetchRules();
    } catch (error) {
      console.error("删除规则失败:", error);
    }
  };

  const handleToggleStatus = async (rule: Rule) => {
    try {
      await updateRule(rule.id, {
        ...rule,
        status: rule.status === "active" ? "inactive" : "active",
      });
      fetchRules();
    } catch (error) {
      console.error("更新状态失败:", error);
    }
  };

  const handleSubmit = async () => {
    try {
      if (editingRule) {
        await updateRule(editingRule.id, formData);
      } else {
        await createRule(formData);
      }
      setShowDialog(false);
      fetchRules();
    } catch (error) {
      console.error("保存规则失败:", error);
    }
  };

  const categories = ["风控军规", "纪律军规", "策略军规", "情绪军规"];

  const totalViolations = rules.reduce((sum, r) => sum + r.violations, 0);

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900">个人交易军规</h2>
          <p className="text-sm text-neutral-500 mt-1">记录并严格遵守您的交易纪律，战胜人性的弱点</p>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          新增军规
        </button>
      </div>

      {totalViolations > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3 mb-6">
          <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
          <div>
            <h4 className="text-sm font-bold text-amber-800">纪律提示</h4>
            <p className="text-xs text-amber-700 mt-1">
              您在过去 30 天内违反了 {totalViolations} 次交易军规。请反思交易记录，保持客观理性的交易状态。
            </p>
          </div>
        </div>
      )}

      {loading ? (
        <div className="text-center py-10 text-neutral-500">加载中...</div>
      ) : (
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
                        <span className={`w-2 h-2 rounded-full ${rule.status === "active" ? "bg-green-500" : "bg-neutral-400"}`}></span>
                        {rule.status === "active" ? "生效中" : "已停用"}
                      </div>
                      <div className={`flex items-center gap-1.5 ${rule.violations > 0 ? "text-amber-600" : "text-neutral-500"}`}>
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
                  <button
                    onClick={() => handleToggleStatus(rule)}
                    className="p-2 text-neutral-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                    title={rule.status === "active" ? "停用" : "启用"}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleEdit(rule)}
                    className="p-2 text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 rounded-md transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(rule.id)}
                    className="p-2 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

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
            <h3 className="text-lg font-bold text-neutral-900 mb-4">
              {editingRule ? "编辑军规" : "新增军规"}
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">规则标题</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="例如：单笔亏损不超过总资金的2%"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">分类</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">规则描述</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="详细描述这条规则的具体要求..."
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
                  保存
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default Rules;
