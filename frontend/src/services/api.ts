import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 30000
})

// 持仓
export const getPositions = () => api.get('/position/list')
export const uploadPosition = (file: File) => {
  const formData = new FormData()
  formData.append('file', file)
  return api.post('/position/upload', formData)
}
export const deletePosition = (id: number) => api.delete(`/position/${id}`)
export const clearPositions = () => api.delete('/position/clear')

// 交易记录
export const getTrades = (params?: any) => api.get('/trade/list', { params })
export const uploadTrades = (file: File) => {
  const formData = new FormData()
  formData.append('file', file)
  return api.post('/trade/upload', formData)
}
export const clearTrades = () => api.delete('/trade/clear')

// 交易军规
export const getRules = (ruleType?: string) => api.get('/rule/list', { params: { ruleType } })
export const saveRule = (rule: any) => api.post('/rule/save', rule)
export const deleteRule = (id: number) => api.delete(`/rule/${id}`)
export const toggleRule = (id: number, enabled: boolean) =>
  api.post('/rule/toggle', null, { params: { id, enabled } })

// 历史行情
export const getMarketData = (stockCode: string) => api.get('/market/list', { params: { stockCode } })
export const uploadMarketData = (file: File) => {
  const formData = new FormData()
  formData.append('file', file)
  return api.post('/market/upload', formData)
}
export const clearMarketData = () => api.delete('/market/clear')

// 交易检查
export const analyzeStock = (stockCode: string, stockName: string) =>
  api.post('/check/analyze', { stockCode, stockName })

export default api