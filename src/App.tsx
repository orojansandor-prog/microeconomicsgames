import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import GamesPage from './pages/GamesPage'
import MonopolyPage from './pages/MonopolyPage'
import Level1 from './components/monopoly/Level1'
import Level2 from './components/monopoly/Level2'
import Level3 from './components/monopoly/Level3'
import Level4 from './components/monopoly/Level4'
import SupplyDemandPage from './pages/SupplyDemandPage'
import SDLevel1 from './components/supply-demand/Level1'
import SDLevel2 from './components/supply-demand/Level2'
import SDLevel3 from './components/supply-demand/Level3'
import SDLevel4 from './components/supply-demand/Level4'
import CostsPage from './pages/CostsPage'
import CostsLevel1 from './components/costs/Level1'
import CostsLevel2 from './components/costs/Level2'
import CostsLevel3 from './components/costs/Level3'
import CostsLevel4 from './components/costs/Level4'
import BudgetConstraintPage from './pages/BudgetConstraintPage'
import BCLevel1 from './components/budget-constraint/Level1'
import BCLevel2 from './components/budget-constraint/Level2'
import BCLevel3 from './components/budget-constraint/Level3'
import BCLevel4 from './components/budget-constraint/Level4'
import ElasticityPage from './pages/ElasticityPage'
import EL1 from './components/elasticity/Level1'
import EL2 from './components/elasticity/Level2'
import EL3 from './components/elasticity/Level3'
import EL4 from './components/elasticity/Level4'

// [MX] K-578 A (2026-12-12): no sign-in. Every game is public; /login and /admin lead to the home page.
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<Navigate to="/" replace />} />
      <Route path="/dashboard" element={<GamesPage />} />
      <Route path="/games" element={<Navigate to="/dashboard" replace />} />
      <Route path="/games/monopoly" element={<MonopolyPage />} />
      <Route path="/games/monopoly/level/1" element={<Level1 />} />
      <Route path="/games/monopoly/level/2" element={<Level2 />} />
      <Route path="/games/monopoly/level/3" element={<Level3 />} />
      <Route path="/games/monopoly/level/4" element={<Level4 />} />
      <Route path="/games/supply-demand" element={<SupplyDemandPage />} />
      <Route path="/games/supply-demand/level/1" element={<SDLevel1 />} />
      <Route path="/games/supply-demand/level/2" element={<SDLevel2 />} />
      <Route path="/games/supply-demand/level/3" element={<SDLevel3 />} />
      <Route path="/games/supply-demand/level/4" element={<SDLevel4 />} />
      <Route path="/games/budget-constraint" element={<BudgetConstraintPage />} />
      <Route path="/games/budget-constraint/level/1" element={<BCLevel1 />} />
      <Route path="/games/budget-constraint/level/2" element={<BCLevel2 />} />
      <Route path="/games/budget-constraint/level/3" element={<BCLevel3 />} />
      <Route path="/games/budget-constraint/level/4" element={<BCLevel4 />} />
      <Route path="/games/costs" element={<CostsPage />} />
      <Route path="/games/costs/level/1" element={<CostsLevel1 />} />
      <Route path="/games/costs/level/2" element={<CostsLevel2 />} />
      <Route path="/games/costs/level/3" element={<CostsLevel3 />} />
      <Route path="/games/costs/level/4" element={<CostsLevel4 />} />
      <Route path="/games/elasticity" element={<ElasticityPage />} />
      <Route path="/games/elasticity/level/1" element={<EL1 />} />
      <Route path="/games/elasticity/level/2" element={<EL2 />} />
      <Route path="/games/elasticity/level/3" element={<EL3 />} />
      <Route path="/games/elasticity/level/4" element={<EL4 />} />
      <Route path="/admin" element={<Navigate to="/" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
