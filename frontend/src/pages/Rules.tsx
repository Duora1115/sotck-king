import { useEffect, useState } from 'react'
import { Table, Card, Button, Switch, Tag, Modal, Form, Input, Select, InputNumber, message } from 'antd'
import { getRules, saveRule, deleteRule, toggleRule } from '../services/api'

const ruleTypes = [
  { value: 'TECHNICAL', label: '技术面' },
  { value: 'FUNDAMENTAL', label: '基本面' },
  { value: 'RISK', label: '风控' },
  { value: 'POSITION', label: '仓位' },
]

export default function Rules() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  const [form] = Form.useForm()

  const loadData = async () => {
    setLoading(true)
    try {
      const { data } = await getRules()
      setData(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadData() }, [])

  const handleSave = async () => {
    const values = await form.validateFields()
    await saveRule(values)
    message.success('保存成功')
    setModalVisible(false)
    loadData()
  }

  const handleToggle = async (id: number, enabled: boolean) => {
    await toggleRule(id, enabled)
    loadData()
  }

  const columns = [
    { title: '规则名称', dataIndex: 'ruleName', key: 'ruleName' },
    { title: '规则类型', dataIndex: 'ruleType', key: 'ruleType',
      render: (val: string) => <Tag>{ruleTypes.find(t => t.value === val)?.label}</Tag> },
    { title: '描述', dataIndex: 'description', key: 'description' },
    { title: '权重', dataIndex: 'weight', key: 'weight' },
    { title: '启用', dataIndex: 'enabled', key: 'enabled',
      render: (val: number, record: any) => (
        <Switch checked={val === 1} onChange={(checked) => handleToggle(record.id, checked)} />
      )},
  ]

  return (
    <Card
      title="交易军规"
      extra={<Button type="primary" onClick={() => setModalVisible(true)}>新增规则</Button>}
    >
      <Table dataSource={data} columns={columns} loading={loading} rowKey="id" />
      <Modal
        title="新增规则"
        open={modalVisible}
        onOk={handleSave}
        onCancel={() => setModalVisible(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="ruleName" label="规则名称" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="ruleType" label="规则类型" rules={[{ required: true }]}>
            <Select options={ruleTypes} />
          </Form.Item>
          <Form.Item name="description" label="描述">
            <Input.TextArea />
          </Form.Item>
          <Form.Item name="weight" label="权重" initialValue={1}>
            <InputNumber min={1} max={10} />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  )
}