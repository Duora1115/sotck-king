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
export const getPositions = () => api.get('/positions')
export const getAllocation = () => api.get('/positions/allocation')
export const getPositionMetrics = () => api.get('/positions/metrics')

// Trades API
export const getTrades = (params?: any) => api.get('/trades', { params })
export const getTradeStats = (month?: string) => api.get('/trades/stats', { params: { month } })

// Rules API
export const getRules = () => api.get('/rules')
export const createRule = (data: any) => api.post('/rules', data)
export const updateRule = (id: number, data: any) => api.put(`/rules/${id}`, data)
export const deleteRule = (id: number) => api.delete(`/rules/${id}`)

// Backtest API
export const runBacktest = (data: any) => api.post('/backtest/run', data)
export const getBacktestResult = (id: string) => api.get(`/backtest/${id}`)
export const getBacktestHistory = () => api.get('/backtest/history')

export default api
