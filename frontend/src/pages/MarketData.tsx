import { Card, Input, Table } from 'antd'

export default function MarketData() {
  return (
    <Card title="历史行情">
      <Input.Search
        placeholder="输入股票代码"
        onSearch={(value) => console.log(value)}
        style={{ width: 200, marginBottom: 16 }}
      />
      <Table />
    </Card>
  )
}