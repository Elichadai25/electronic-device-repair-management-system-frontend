import { useEffect, useState} from 'react'
import { Link, useParams } from 'react-router-dom'
import { getTechnicianById } from '../services/technicianService'
import { getCustomersOfTechnician } from '../services/customerService'

function TechnicianDetailPage() {
const { id } = useParams()

const [technician, setTechnician] = useState(null)
const [customers, setCustomers] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState('')
const loadData = async () => {
    try {
        setLoading(true)
        setError('')

        const technicianData = await getTechnicianById(id)
        const customerData = await getCustomersOfTechnician(id)

        setTechnician(technicianData)
        setCustomers(customerData)
    } catch (error) {
        setError(
            error.response?.data || 'Failed to load technician details.'
        )
    } finally { 
        setLoading(false)
    }
}
useEffect(() => {
    loadData()
}, [id])
if (loading) {
    return <p className="p-6 text-center text-slate-600">Loading technician details...</p>
}
if (error) { 
    return (
<div className="p-6">
           <p className="text-red-600">{error}</p>
            <Link to="/technicians" className="mt-4 inline-block text-blue-600 hover:underline">
            Back to Technicians
            </Link>
        </div>
    )
}
if (!technician) {
    return (
        <div className="p-6">
            <p className="text-slate-600">Technician not found.</p>
            <Link to="/technicians" className="mt-4 inline-block text-blue-600 hover:underline">
            Back to Technicians
            </Link>
        </div>
    )
}

return (
    <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-slate-800">
                Technician Details
            </h1>

            <Link
                to="/technicians"
                className="rounded-lg bg-slate-600 px-4 py-2 text-white hover:bg-slate-700"
            >
                Back to Technicians
            </Link>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="mb-4 text-lg font-semibold text-slate-800">
                Personal Information
            </h2>

            <p><strong>First Name:</strong> {technician.firstName}</p>
            <p><strong>Last Name:</strong> {technician.lastName}</p>
            <p><strong>Phone:</strong> {technician.phone}</p>

            <p>
                <strong>Workbench:</strong>{' '}
                {technician.workbench
                    ? `Workbench ${technician.workbench.benchNumber}`
                    : 'Not assigned'}
            </p>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="mb-4 text-lg font-semibold text-slate-800">
                Assigned Device Types
            </h2>

            {technician.deviceTypes?.length > 0 ? (
                <ul className="list-inside list-disc space-y-2">
                    {technician.deviceTypes.map((deviceType) => (
                        <li key={deviceType.id}>{deviceType.name}</li>
                    ))}
                </ul>
            ) : (
                <p className="text-slate-500">No device types assigned.</p>
            )}
        </div>
        <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="mb-4 text-lg font-semibold text-slate-800">
                Assigned Customers
            </h2>
            { customers.length > 0 ? (
                <div className="w-full text-left">
                    <table className="w-full text-left">
                    <thead>
                        <tr className="border-b bg-slate-50">
                            <th className="p-3">First Name</th>
                            <th className="p-3">Last Name</th>
                            <th className="p-3">Customer Code</th>
                            <th className="p-3">Phone</th>
   
                        </tr>
                    </thead>
                    <tbody>
                        {customers.map((customer) => (
                            <tr key={customer.id} className="border-b">
                                <td className="p-3">{customer.firstName}</td>
                                <td className="p-3">{customer.lastName}</td>
                                <td className="p-3">{customer.customerCode}</td>
                                <td className="p-3">{customer.phone}</td>
                            </tr>
                        ))}
                    </tbody>
            </table>

    </div>
) : (
    <p className="text-slate-500">
        No customers assigned to this technician.
    </p>
)}
</div>
</div>
)
}
export default TechnicianDetailPage