import { Outlet, NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  PieChart,
  History as HistoryIcon,
  BookOpenCheck,
  LineChart
} from "lucide-react";

export function Layout() {
  const navItems = [
    { to: "/", icon: LayoutDashboard, label: "概览" },
    { to: "/positions", icon: PieChart, label: "持仓分析" },
    { to: "/history", icon: HistoryIcon, label: "历史交易" },
    { to: "/rules", icon: BookOpenCheck, label: "交易军规" },
    { to: "/backtest", icon: LineChart, label: "策略回测" },
  ];

  return (
    <div className="flex h-screen bg-neutral-50 text-neutral-900">
      <aside className="w-64 bg-white border-r border-neutral-200 flex flex-col">
        <div className="p-6 border-b border-neutral-200 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-sm">
            Q
          </div>
          <h1 className="text-xl font-bold tracking-tight text-neutral-800">QuantInvest</h1>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-700"
                    : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-neutral-200 text-xs text-neutral-500">
          资产投研分析系统 v1.0
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto bg-neutral-50/50 flex flex-col">
        <header className="h-16 bg-white border-b border-neutral-200 flex items-center px-8 shadow-sm justify-between">
          <div className="text-sm text-neutral-500">
            欢迎回来，投资者
          </div>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-neutral-200 rounded-full flex items-center justify-center text-neutral-600 font-medium">
              U
            </div>
          </div>
        </header>
        <div className="p-8 flex-1">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
