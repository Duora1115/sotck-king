import { useState } from 'react'
import { Card, Input, Button, Spin, Alert, Tag, List, Row, Col, Statistic } from 'antd'
import { CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons'
import { analyzeStock } from '../services/api'

interface RuleCheck {
  ruleName: string
  description: string
  passed: boolean
  message: string
}

interface CheckResult {
  stockCode: string
  stockName: string
  totalScore: number
  rating: string
  ratingDescription: string
  technicalChecks: RuleCheck[]
  fundamentalChecks: RuleCheck[]
  riskWarnings: RuleCheck[]
  canBuy: boolean
}

export default function TradeCheck() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<CheckResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleAnalyze = async (stockCode: string, stockName: string) => {
    if (!stockCode) return

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const { data } = await analyzeStock(stockCode, stockName)
      if (data.success) {
        setResult(data.data)
      } else {
        setError(data.message)
      }
    } catch (err: any) {
      setError(err.response?.data?.message || '分析失败，请稍后重试')
    } finally {
      setLoading(false)
    }
  }

  const getRatingColor = (score: number) => {
    if (score >= 70) return 'green'
    if (score >= 50) return 'orange'
    return 'red'
  }

  return (
    <div>
      <Card title="交易前置检查" style={{ marginBottom: 16 }}>
        <Input.Search
          placeholder="输入股票代码"
          enterButton="开始分析"
          size="large"
          onSearch={(code) => handleAnalyze(code, '')}
          style={{ maxWidth: 400 }}
        />
      </Card>

      {loading && (
        <Card>
          <div style={{ textAlign: 'center', padding: 40 }}>
            <Spin size="large" />
            <p>正在分析中...</p>
          </div>
        </Card>
      )}

      {error && (
        <Alert
          message="错误"
          description={error}
          type="error"
          showIcon
          style={{ marginBottom: 16 }}
        />
      )}

      {result && (
        <>
          <Card title="交易评级" style={{ marginBottom: 16 }}>
            <Row gutter={16}>
              <Col span={8}>
                <Statistic
                  title="综合得分"
                  value={result.totalScore}
                  suffix="/100"
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="评级"
                  value={result.rating}
                  valueStyle={{ color: getRatingColor(result.totalScore), fontSize: 32 }}
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="建议"
                  value={result.ratingDescription}
                  valueStyle={{ color: result.canBuy ? 'green' : 'red' }}
                />
              </Col>
            </Row>
          </Card>

          <Row gutter={16}>
            <Col span={12}>
              <Card title="技术面分析" size="small">
                <List
                  dataSource={result.technicalChecks}
                  renderItem={(item) => (
                    <List.Item>
                      {item.passed ?
                        <CheckCircleOutlined style={{ color: 'green', marginRight: 8 }} /> :
                        <CloseCircleOutlined style={{ color: 'red', marginRight: 8 }} />
                      }
                      <span>{item.ruleName}</span>
                      <Tag color={item.passed ? 'green' : 'red'}>
                        {item.passed ? '通过' : '不通过'}
                      </Tag>
                    </List.Item>
                  )}
                />
              </Card>
            </Col>
            <Col span={12}>
              <Card title="基本面分析" size="small">
                <List
                  dataSource={result.fundamentalChecks}
                  renderItem={(item) => (
                    <List.Item>
                      {item.passed ?
                        <CheckCircleOutlined style={{ color: 'green', marginRight: 8 }} /> :
                        <CloseCircleOutlined style={{ color: 'red', marginRight: 8 }} />
                      }
                      <span>{item.ruleName}</span>
                      <Tag color={item.passed ? 'green' : 'red'}>
                        {item.passed ? '通过' : '不通过'}
                      </Tag>
                    </List.Item>
                  )}
                />
              </Card>
            </Col>
          </Row>

          {result.riskWarnings.length > 0 && (
            <Card title="风险提示" style={{ marginTop: 16 }}>
              <Alert
                message="风险警告"
                description={
                  <ul>
                    {result.riskWarnings.map((w, i) => (
                      <li key={i}>{w.message}</li>
                    ))}
                  </ul>
                }
                type="warning"
                showIcon
              />
            </Card>
          )}
        </>
      )}
    </div>
  )
}