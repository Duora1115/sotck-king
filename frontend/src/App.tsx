import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from './components/Layout'
import Dashboard from './pages/Dashboard'
import Positions from './pages/Positions'
import Rules from './pages/Rules'
import Trades from './pages/Trades'
import TradeCheck from './pages/TradeCheck'
import MarketData from './pages/MarketData'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="positions" element={<Positions />} />
          <Route path="history" element={<Trades />} />
          <Route path="rules" element={<Rules />} />
          <Route path="backtest" element={<TradeCheck />} />
          <Route path="market-data" element={<MarketData />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
