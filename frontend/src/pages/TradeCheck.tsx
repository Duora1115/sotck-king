import { Card, Input } from 'antd'

export default function TradeCheck() {
  return (
    <Card title="交易前置检查">
      <Input.Search
        placeholder="输入股票代码"
        enterButton="开始分析"
        size="large"
        style={{ maxWidth: 400 }}
      />
    </Card>
  )
}