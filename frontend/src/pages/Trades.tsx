import { useEffect, useState } from 'react'
import { Table, Card, Button, Upload, message } from 'antd'
import { getTrades, uploadTrades, clearTrades } from '../services/api'

export default function Trades() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)

  const loadData = async () => {
    setLoading(true)
    try {
      const { data } = await getTrades()
      setData(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadData() }, [])

  const handleUpload = async (file: File) => {
    const res = await uploadTrades(file)
    message.success(res.data)
    loadData()
    return false
  }

  const columns = [
    { title: '日期', dataIndex: 'tradeDate', key: 'tradeDate' },
    { title: '股票代码', dataIndex: 'stockCode', key: 'stockCode' },
    { title: '股票名称', dataIndex: 'stockName', key: 'stockName' },
    { title: '方向', dataIndex: 'direction', key: 'direction',
      render: (val: string) => val === 'BUY' ? '买入' : '卖出' },
    { title: '数量', dataIndex: 'quantity', key: 'quantity' },
    { title: '价格', dataIndex: 'price', key: 'price' },
    { title: '金额', dataIndex: 'amount', key: 'amount' },
  ]

  return (
    <Card
      title="历史交易"
      extra={
        <>
          <Upload beforeUpload={handleUpload} showUploadList={false}>
            <Button>导入Excel</Button>
          </Upload>
          <Button danger onClick={clearTrades} style={{ marginLeft: 8 }}>清空</Button>
        </>
      }
    >
      <Table dataSource={data} columns={columns} loading={loading} rowKey="id" />
    </Card>
  )
}