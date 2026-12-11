import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Customers from './pages/Customers'
import Technicians from './pages/Technicians'
import RepairOrders from './pages/RepairOrders'
import DeviceTypes from './pages/DeviceTypes'
import Workbenches from './pages/Workbenches'
import { Navigate } from 'react-router-dom'
import TechnicianDetailPage  from './pages/TechnicianDetailPage'
function NotFound () {
  return (
    <div className ="flex min-h-screen items-center justify-center">
     <h1 className="text-2xl font-bold text-slate-800">
      404 - Page Not Found
     </h1>
    </div>
  )
}
function App() {

  return (
    <Routes>
   
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/home" replace />} />
        <Route path="home" element={ <Dashboard />} />
        <Route path="customers" element={<Customers />} />
        <Route path="workbenches" element={<Workbenches />} /> 
        <Route path="device-types" element={<DeviceTypes />} />
        <Route path="technicians" element={<Technicians />} />
        <Route path="technicians/:id"
         element={<TechnicianDetailPage />} />
        <Route path="repair-orders" element={<RepairOrders />} />
    </Route>
    <Route path="*" element={<NotFound />} />
    </Routes>
    
  )




}

export default App
