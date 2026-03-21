import { useEffect, useState } from 'react'
import { Table, Card, Button, Upload, message } from 'antd'
import { getPositions, uploadPosition, clearPositions } from '../services/api'

export default function Positions() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)

  const loadData = async () => {
    setLoading(true)
    try {
      const { data } = await getPositions()
      setData(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadData() }, [])

  const handleUpload = async (file: File) => {
    const res = await uploadPosition(file)
    message.success(res.data)
    loadData()
    return false
  }

  const columns = [
    { title: '股票代码', dataIndex: 'stockCode', key: 'stockCode' },
    { title: '股票名称', dataIndex: 'stockName', key: 'stockName' },
    { title: '持股数量', dataIndex: 'quantity', key: 'quantity' },
    { title: '成本价', dataIndex: 'costPrice', key: 'costPrice' },
    { title: '当前价', dataIndex: 'currentPrice', key: 'currentPrice' },
  ]

  return (
    <Card
      title="持仓分析"
      extra={
        <>
          <Upload beforeUpload={handleUpload} showUploadList={false}>
            <Button>导入Excel</Button>
          </Upload>
          <Button danger onClick={clearPositions} style={{ marginLeft: 8 }}>清空</Button>
        </>
      }
    >
      <Table dataSource={data} columns={columns} loading={loading} rowKey="id" />
    </Card>
  )
}