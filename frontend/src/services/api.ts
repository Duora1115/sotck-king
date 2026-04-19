import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

// Dashboard API
export const getDashboardSummary = () => api.get('/dashboard/summary')
export const getEquityCurve = () => api.get('/dashboard/equity-curve')
export const getRecentActions = () => api.get('/dashboard/recent-actions')

// Positions API
export const getPositions = () => api.get('/positions/list')
export const getAllocation = () => api.get('/positions/allocation')
export const getPositionMetrics = () => api.get('/positions/metrics')

// Trades API
export const getTrades = (params?: any) => api.get('/trades/list', { params })
export const getTradeStats = (month?: string) => api.get('/trades/stats', { params: { month } })
export const uploadTrades = (formData: FormData) => api.post('/trades/upload', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
})
export const clearTrades = () => api.delete('/trades/clear')

// Rules API
export const getRules = () => api.get('/rules')
export const createRule = (data: any) => api.post('/rules', data)
export const updateRule = (id: number, data: any) => api.put(`/rules/${id}`, data)
export const deleteRule = (id: number) => api.delete(`/rules/${id}`)

// Market Data API
export const getMarketData = (stockCode: string) => api.get('/market/list', { params: { stockCode } })
export const uploadMarketData = (formData: FormData) => api.post('/market/upload', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
})
export const clearMarketData = () => api.delete('/market/clear')

// Trade Check API
export const analyzeStock = (stockCode: string, stockName: string) =>
  api.post('/check/analyze', { stockCode, stockName })

// Backtest API
export const runBacktest = (data: any) => api.post('/backtest/run', data)
export const getBacktestResult = (id: string) => api.get(`/backtest/${id}`)
export const getBacktestHistory = () => api.get('/backtest/history')

export default api
