import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Customers from './pages/Customers'
import Technicians from './pages/Technicians'
import RepairOrders from './pages/RepairOrders'
function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/technicians" element={<Technicians />} />
        <Route path="/repair-orders" element={<RepairOrders />} />
      </Routes>
    </BrowserRouter>
  )



}

export default App
