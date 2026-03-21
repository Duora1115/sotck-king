import { useNavigate, useLocation } from 'react-router-dom'
import { Layout, Menu } from 'antd'
import {
  DashboardOutlined,
  PieChartOutlined,
  HistoryOutlined,
  CheckCircleOutlined,
  SettingOutlined,
  LineChartOutlined
} from '@ant-design/icons'

const { Sider } = Layout

const menuItems = [
  { key: '/dashboard', icon: <DashboardOutlined />, label: '仪表盘' },
  { key: '/positions', icon: <PieChartOutlined />, label: '持仓分析' },
  { key: '/trades', icon: <HistoryOutlined />, label: '历史交易' },
  { key: '/trade-check', icon: <CheckCircleOutlined />, label: '交易前置检查' },
  { key: '/rules', icon: <SettingOutlined />, label: '交易军规' },
  { key: '/market-data', icon: <LineChartOutlined />, label: '历史行情' },
]

export default function Sidebar() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <Sider width={200} style={{ background: '#fff' }}>
      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}
        items={menuItems}
        onClick={({ key }) => navigate(key)}
        style={{ height: '100%', borderRight: 0 }}
      />
    </Sider>
  )
}