import { Card, Row, Col, Statistic } from 'antd'
import { DollarOutlined, SwapOutlined, RiseOutlined, FallOutlined } from '@ant-design/icons'

export default function Dashboard() {
  return (
    <div>
      <h2>系统概览</h2>
      <Row gutter={16}>
        <Col span={6}>
          <Card>
            <Statistic
              title="总持仓"
              value={0}
              prefix={<DollarOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="交易记录"
              value={0}
              prefix={<SwapOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="交易军规"
              value={0}
              prefix={<RiseOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="行情数据"
              value={0}
              prefix={<FallOutlined />}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}