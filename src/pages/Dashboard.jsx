import { useEffect, useState} from 'react'
import { Users, Smartphone, ClipboardList, Wrench, } from 'lucide-react'
import { getAllCustomers } from '../services/customerService'
import { getAllDeviceTypes } from '../services/deviceTypeService'
import { getAllTechnicians } from '../services/technicianService'
import { getAllRepairOrders } from '../services/repairOrderService'
import {  getFreeWorkbenches } from'../services/workbenchService'
const statistics = [
    {
        title: 'Total Customers',
        value: '0',
        icon: Users,
        color: 'bg-blue-100 text-blue-600',
    },
    {
        title: 'Total Device Types',
        value: '0',
        icon: Smartphone,
        color: 'bg-purple-100 text-purple-600',
    },
    {
        title: ' Repair orders',
        value: '0',
        icon: ClipboardList,
        color: 'bg-orange-100 text-orange-600',
    },
    {
        title: 'Technicians',
        value: '0',
        icon: Wrench,
        color: 'bg-green-100 text-green-600',
    },
     {
        title: 'Free Workbenches',
        value: '0',
        icon: Wrench,
        color: 'bg-teal-100 text-teal-600',
    }
]
function Dashboard() {
    const[totalCustomer, setTotalCustomers] = useState(0)
    const[totalDeviceTypes, setTotalDeviceTypes] = useState(0)
    const[totalTechnicians, setTotalTechnicians] = useState(0)
    const[totalRepairOrders, setTotalRepairOrders] = useState(0)
    const[freeWorkbenches, setFreeWorkbenches] = useState(0)
    useEffect(() => {
        const loadCustomerCount = async () => {
            try {
                const data = await getAllCustomers()
                setTotalCustomers(data.length)
            } catch (error) {
                console.error('Failed to load customer count:', error)
            }

        }


   const loadDeviceTypeCount = async () => {
    try {
        const data = await getAllDeviceTypes()
        setTotalDeviceTypes(data.length)
    } catch (error) {
        console.error('Failed to load type count:', error)
    }
   }
   const loadTechninicianCount = async () => {
    try {
        const data = await getAllTechnicians()
        setTotalTechnicians(data.length)
    } catch (error) {
        console.error('Failed to load technician count:',error)
    }
   }
   const loadRepairOrderCount = async () => {
    try{
        const data = await getAllRepairOrders()
        setTotalRepairOrders(data.length)
    } catch (error) {
        console.error('Failed to load repair order count:', error)
   }
}
const loadFreeWorkbenchCount = async () => {
    try {
        const data = await getFreeWorkbenches()
        setFreeWorkbenches(data.length)
    } catch (error) {
        console.error('Failed to load free workbench count:', error)

    }       
}

           loadCustomerCount()
           loadDeviceTypeCount()
           loadTechninicianCount()
           loadRepairOrderCount()
           loadFreeWorkbenchCount()
    }, [])
      return (
        
            <div>
                <h1 className="text-3xl font-bold text-slate-800">
                    Home
                </h1>
                <p className="mt-2 text-slate-500">
               Welcome to the Electronic Device Repair Management System.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
                    {statistics.map((stat) => {
                        const Icon = stat.icon
                        return (
                            <div
                                key={stat.title}
                                className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-slate-500">
                                            {stat.title}
                                        </p>
                                        <h2 className="text-3xl font-bold text-slate-800 mt-2">
                                            {stat.title === 'Total Customers' ? totalCustomer
                                            : stat.title === 'Total Device Types'
                                            ? totalDeviceTypes
                                            : stat.title === 'Technicians'
                                            ? totalTechnicians
                                            :stat.title.trim() === 'Repair orders'
                                            ? totalRepairOrders
                                            : stat.title === 'Free Workbenches'
                                            ? freeWorkbenches
                                            : stat.value}
                                        </h2>
                                    </div>
                                    <div className={`p-3 rounded-lg ${stat.color}`}>
                                        <Icon size={25} />
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
                {/* Recent Repair Orders */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 mt-8 p-6">
                    <h2 className="text-xl font-bold text-slate-800 mb-6">
                        Recent Repair Orders
                    </h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b text-slate-500 text-sm">
                                    <th className="py-3">Device </th>
                                    <th className="py-3">Customer</th>
                                    <th className="py-3">Technician</th>
                                    <th className="py-3">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td colSpan="4" className="text-center py-8 text-slate-400">
                                        No repair orders to display yet.
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
     

    )
}

export default Dashboard
