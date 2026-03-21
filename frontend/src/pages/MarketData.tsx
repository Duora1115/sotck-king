import { useState } from 'react'
import { Table, Card, Button, Upload, message, Input } from 'antd'
import { getMarketData, uploadMarketData, clearMarketData } from '../services/api'

export default function MarketData() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [stockCode, setStockCode] = useState('')

  const loadData = async (code: string) => {
    if (!code) return
    setLoading(true)
    try {
      const { data } = await getMarketData(code)
      setData(data)
    } finally {
      setLoading(false)
    }
  }

  const handleUpload = async (file: File) => {
    const res = await uploadMarketData(file)
    message.success(res.data)
    return false
  }

  const columns = [
    { title: '日期', dataIndex: 'tradeDate', key: 'tradeDate' },
    { title: '开盘价', dataIndex: 'openPrice', key: 'openPrice' },
    { title: '收盘价', dataIndex: 'closePrice', key: 'closePrice' },
    { title: '最高价', dataIndex: 'highPrice', key: 'highPrice' },
    { title: '最低价', dataIndex: 'lowPrice', key: 'lowPrice' },
    { title: '成交量', dataIndex: 'volume', key: 'volume' },
  ]

  return (
    <Card
      title="历史行情"
      extra={
        <>
          <Input.Search
            placeholder="输入股票代码"
            onSearch={loadData}
            style={{ width: 200, marginRight: 8 }}
          />
          <Upload beforeUpload={handleUpload} showUploadList={false}>
            <Button>导入Excel</Button>
          </Upload>
          <Button danger onClick={clearMarketData} style={{ marginLeft: 8 }}>清空</Button>
        </>
      }
    >
      <Table dataSource={data} columns={columns} loading={loading} rowKey="id" />
    </Card>
  )
}