import { useEffect, useState} from 'react'
import { Plus, Pencil, Trash2, X, Users, Phone} from 'lucide-react'
import {
    getAllTechnicians,
    saveTechnician,
    updateTechnician,
    deleteTechnician,
} from '../services/technicianService'
import { getAllWorkbenches } from '../services/workbenchService'
import { getAllDeviceTypes } from '../services/deviceTypeService'
import { Link } from 'react-router-dom'
function Technicians() {
    const [technicians, setTechnicians] = useState([])
    const [workbenches, setWorkbenches] = useState([])
    const [deviceTypes, setDeviceTypes] = useState([])

     const [loading, setLoading] = useState(true)
     const [showForm, setShowForm] = useState(false)
     const [editingId, setEditingId] = useState(null)

     const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        workbenchId: '',
        deviceTypeIds: []
     })
      const [formError, setFormError] = useState('')
      const [successMessage, setSuccessMessage] = useState('')
      useEffect(() => {
        loadData()
     }, [])
     const loadData = async () => {
        try {
            setLoading(true)
            const [technicianData, workbenchData, deviceTypeData] =
            await Promise.all([
                getAllTechnicians(),
                getAllWorkbenches(),
                getAllDeviceTypes()
            ])
            setTechnicians(technicianData)
            setWorkbenches(workbenchData)
            setDeviceTypes(deviceTypeData)
        } catch (error) {
            console.error('Error loading technician data:', error)
            setFormError('Failed to load technician data.')
        } finally {
            setLoading(false)
        }
        
     }
     const handleSubmit = async (e) => {
        e.preventDefault()

        setFormError('')
        setSuccessMessage('')

        if (
            !formData.firstName.trim() ||
            !formData.lastName.trim() ||
            !formData.phone.trim()
        ) {
            setFormError('Please fill in all required fields.')
           return
        }
        if (!formData.workbenchId) {
            setFormError('Please select a workbench.')
            return
        }
        const technicianData = {
            firstName: formData.firstName.trim(),
            lastName: formData.lastName.trim(),
            phone: formData.phone.trim(),
            workbench: {
                id: formData.workbenchId
            },
            deviceTypes: formData.deviceTypeIds.map((id) => ({
                id
            }))
        }
        try {
            if (editingId) {
                await updateTechnician(editingId ,technicianData)
                setSuccessMessage('Technician updated successfully.')
            
        } else {
            await saveTechnician(technicianData)
            setSuccessMessage('Technician saved successfully.')
        }
            setFormData({
                firstName: '',
                lastName: '',
                phone: '',
                workbenchId: '',
                deviceTypeIds: []
            })
            setShowForm(false)
            await loadData()
        } catch (error) {
            console.error('Error saving technician:', error)
            setFormError(
                error.response?.data || 'Failed to save technician.'
        
        )
     }
    }
    const handleEdit = (technician) => {
        setEditingId(technician.id)

        setFormData({
            firstName: technician.firstName || '',
            lastName: technician.lastName || '',
            phone: technician.phone || '',
            workbenchId: technician.workbench?.id || '',
            deviceTypeIds: technician.deviceTypes?.map((device) => device.id) || []

        })
        setFormError('')
        setSuccessMessage('')
        setShowForm(true)
    }
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this technician?'
        )
        if (!confirmed) 
            return
        setFormError('')
        setSuccessMessage('')
        
        try {
            const message = await deleteTechnician(id)
            setSuccessMessage(message || 'Technician deleted successfully.')

            await loadData()
        } catch (error) {
            console.error('Error deleting technician:', error)
setFormError(
    error.response?.data || 'Failed to delete technician.'
)
        }
    }
    return (
     
            <div className="space-y-6">
                <div>
                <h1 className="text-3xl font-bold text-slate-800">
                    Technicians
                </h1>
                <p className="mt-2 text-slate-500">
                    Manage your repair technicians here.
                </p>
            </div>
  <div className="flex justify-end">
    <button
    onClick={() => {
        setEditingId(null)
        setFormData({
            firstName: '',
            lastName: '',
            phone: '',
            workbenchId: '',
            deviceTypeIds: []

        })
        setShowForm(true)
        setFormError('')
        setSuccessMessage('')
    }}
    className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700">
        <Plus size={18} />
        Add technician
    </button>
  </div>
  {successMessage && (
    <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
        {successMessage}
    </p>
  )}
  {showForm && (
<form
onSubmit={handleSubmit}
     className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-800">
              {editingId ? 'Edit Technician' : 'Add New Technician'}
            </h2>
            <button 
            type="button"
            onClick={() => setShowForm(false)}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
                <X size={20} />
            </button>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                    First Name
                </label>
                <input
                type="text"
                value={formData.firstName}
                onChange={(e) => setFormData({
                    ...formData,
                    firstName: e.target.value
                })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                    placeholder="Enter first name"
                />
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                    Last Name
                </label>
                <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => setFormData({
                        ...formData,
                        lastName: e.target.value
                    })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                    placeholder="Enter last name"
                />
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                    Phone
                </label>
                <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({
                        ...formData,
                        phone: e.target.value
                    })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                    placeholder="Enter phone number"
                />
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                    Workbench
                </label>
                <select
                    value={formData.workbenchId}
                    onChange={(e) => setFormData({
                        ...formData,
                        workbenchId: e.target.value
                    })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500">
                  <option value="">Select workbench</option>
                  {workbenches.map((workbench) => (
                    <option key={workbench.id} value={workbench.id}>
                        {workbench.name}
                    </option>
                  ))}
           </select>
           </div>
               <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-700">
                    Device Types
                </label>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                    {deviceTypes.map((device) => (
                        <label
                            key={device.id}
                            className="flex items-center gap-2 rounded-lg border border-slate-200 p-3 text-sm text-slate-700">
                            <input
                                type="checkbox"
                                checked={formData.deviceTypeIds.includes(device.id)}
                                onChange={(e) => {
                                    const selectedIds = e.target.checked
                                        ? [...formData.deviceTypeIds, device.id]
                                        : formData.deviceTypeIds.filter(
                                            (id) => id !== device.id
                                        )

                                    setFormData({
                                        ...formData,
                                        deviceTypeIds: selectedIds
                                    })
                                }}
                                className="h-4 w-4 accent-blue-600"/>
                            {device.name}
                        </label>
                    ))}
                </div>
            </div>
        </div>

        {formError && (
            <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {formError}
            </p>
        )}

        <div className="mt-6 flex justify-end gap-3">
            <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                Cancel
            </button>

            <button
                type="submit"
                className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700">
                {editingId ? 'Update Technician': 'Save Technician'}
            </button>
        </div>
    </form>
  )}
            {loading ? (
                <p className="text-slate-500">Loading technicians...</p>
            ) : technicians.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
                    <Users size={40} className="mx-auto text-slate-400" />
                    <h2 className="mt-3 font-semibold text-slate-700">
                    No technicians found
                    </h2>
                   <p className="mt-1 text-sm text-slate-500">
                    Add your first technician to get started.
                   </p>
                   </div>
            ) : (
                <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 text-sm text-slate-600">
                            <tr>
                                <th className="px-6 py-4">Technician</th>
                                <th className="px-6 py-4">Phone</th>
                                <th className="px-6 py-4">Workbench</th>
                                <th className="px-6 py-4">Device Types</th>
                                <th className="px-6 py-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {technicians.map((technician) => (
                                <tr key={technician.id}>
                                    <td className="px-6 py-4 font-medium text-slate-800">
                                        <Link
                                        to={`/technicians/${technician.id}`}
                                        className="text-blue-600 hover:text-blue-800 hover:underline">
                                          {technician.firstName}
                                        </Link>
                                        {' '}
                                       {technician.lastName}
                                    </td>
                                    <td className="px-6 py-4 text-slate-600">
                                        <span className="flex items-center gap-2">
                                            <Phone size={15} />
                                            {technician.phone}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600">
                                        {technician.workbench
                                        ? `Workbench ${technician.workbench.benchNumber}`
                                        : 'Not assigned'}
                                    </td>
                                     <td className="px-6 py-4 text-slate-600">
                                      {technician.deviceTypes?.length > 0
                                        ? technician.deviceTypes.map((device) => device.name).join(', ')
                                        :'None assigned'}
                                        </td>
                                    <td className="px-6 py-4">
                                        <button
                                        onClick={() => handleEdit(technician)}
                                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                                        title="Edit technician" >
                                            <Pencil size={18} />
                                        </button>

                                        <button
                                        onClick={() => handleDelete(technician.id)}
                                        className="rounded-lg p-2 text-red-600 hover:bg-red-50">
                                        <Trash2 size={18} />
                                        </button>

                                        </td>
                
                                    
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            </div>
    )
      
    
}

export default Technicians
