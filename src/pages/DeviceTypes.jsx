import  {useEffect, useState } from 'react'
import {Plus, Pencil, Trash2, X, Monitor } from 'lucide-react'
import { getAllDeviceTypes, saveDeviceType, updateDeviceType, deleteDeviceType } from '../services/deviceTypeService'
function DeviceTypes() {
    const [deviceTypes, setDeviceTypes] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [formError, setFormError] = useState('')
    const [successMessage, setSuccessMessage] = useState('')
    const [showForm, setShowForm] = useState(false)
    const [editingDeviceTypeId, setEditingDeviceTypeId] = useState(null)
    const [formData, setFormData] = useState({
        name: ''
    })
    useEffect(() => {
        loadDeviceTypes()
    }, [])
    const loadDeviceTypes = async () => {
        try {
            setLoading(true)
            const data = await getAllDeviceTypes()
            setDeviceTypes(data)
            setError('')
        } catch (error) {
            console.error(error)
            setError('Failed to load device types. Please try again.')
        
        } finally {
            setLoading(false)
        }
    }
    const handleSave = async () => {
    setFormError('')
    setSuccessMessage('')

    if (!formData.name.trim()) {
        setFormError('Device type name is required.')
        return
    }

    try {
        await saveDeviceType({
            name: formData.name.trim()
        })

        setSuccessMessage('Device type saved successfully.')
        setFormData({ name: '' })
        setShowForm(false)

        await loadDeviceTypes()

    } catch (error) {
        console.error(error)

        setFormError(
            typeof error.response?.data === 'string'
                ? error.response.data
                : error.response?.data?.message ||
                  'Failed to save device type. Please try again.'
        )
    }
}
const handleEdit = (deviceType) => {
    setEditingDeviceTypeId(deviceType.id)
    setFormData({
        name: deviceType.name
    })
    setFormError('')
    setSuccessMessage('')
    setShowForm(true)
}
const handleUpdate = async () => {
    setFormError('')
    setSuccessMessage('')

    if (!formData.name.trim()) {
        setFormError('Device type name is required.')
        return
    }

    try {
        await updateDeviceType(editingDeviceTypeId, {
            name: formData.name.trim()
        })

        setSuccessMessage('Device type updated successfully.')
        setFormData({ name: '' })
        setEditingDeviceTypeId(null)
        setShowForm(false)

        await loadDeviceTypes()

    } catch (error) {
        console.error(error)

        setFormError(
            typeof error.response?.data === 'string'
                ? error.response.data
                : error.response?.data?.message ||
                  'Failed to update device type. Please try again.'
        )
    }
}
const handleDelete =async (id) => {
    const confirmed = window.confirm('Are you sure you want to delete this device type?')
if(!confirmed){
    return
}
setError('')
setSuccessMessage('')
try {
    await deleteDeviceType(id)
    setSuccessMessage('Device type delete successfully.')
await loadDeviceTypes()
} catch (error) {
    console.error(error)
    setError(
        typeof error.response?.data === 'string'
        ? error.response.data 
        : error.response?.data?.message ||
        'Failed to delete device type. Please try again.'
)

}

}
  return (
    <div>
  <h1 className="text-3xl font-bold text-slate-800">
     Device Types
    </h1> 
    <p className="mt-2 text-slate-500">
        Manage your device types here.
        </p> 
       {successMessage && (
        <p className="mt-4 text-green-600">
   
   {successMessage}
   </p>
          )}
       
        <div className="mt-6">
            <button
            onClick={() => {
                setFormData({ name: '' })
                setEditingDeviceTypeId(null)
                setFormError('')
                setError('')
                setSuccessMessage('')
                setShowForm(true)
            }}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover">
                <Plus size={20} />
                Add Device Type
                </button>

        </div>
        {showForm && (
            <div className="mt-6 max-w-md rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-slate-800">
                        {editingDeviceTypeId? 'Edit Device Type' : 'Add Device Type'}
                    </h2>
                    <button 
                    onClick={() => setShowForm(false)}
                    className="text-slate-500 hover:text-red-600">
                        <X size={20} />
                        </button>
                        </div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Device Type Name
        </label>

        <input
            type="text"
            value={formData.name}
            onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
            }
            placeholder="Enter device type name"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
        />
<div className="mt-4 flex justify-end gap-3">
    <button
    onClick={() => setShowForm(false)}
      className="rounded-lg border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-100"
    >
        Cancel
    </button>

    <button
        onClick={editingDeviceTypeId ? handleUpdate : handleSave}
        className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
        {editingDeviceTypeId ? 'update Device Type' : 'Save Device Type'}
    </button>
</div>
        {formError && (
            <p className="mt-2 text-sm text-red-600">
                {formError}
            </p>
        )}
    </div>
)}
        
        {loading && (
    <p className="mt-6 text-slate-500">
        Loading device types...
    </p>
)}

{!loading && error && (
    <p className="mt-6 text-red-600">
        {error}
    </p>
)}

{!loading && !error && deviceTypes.length === 0 && (
    <p className="mt-6 text-slate-500">
        No device types found.
    </p>
)}

{!loading && !error && deviceTypes.length > 0 && (
    <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {deviceTypes.map((deviceType) => (
            <div
                key={deviceType.id}
                className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
            >
                <div className="flex items-center gap-3">
                    <Monitor className="text-blue-600" size={24} />
                    <h2 className="text-lg front-semibold text-slate-800">
                        {deviceType.name}
                    </h2>
                </div>
                <div className="mt-4 flex justify-end gap-3">
                    <button 
                    onClick={() => handleEdit(deviceType)}
                    className="flex items-center gap-2 rounded-lg border border-blue-200 px-3 py-2 text-blue-600 hover:bg-blue-50">
                        <Pencil size={16} />
                        Edit
                        </button>
                        <button
                        onClick={() => handleDelete(deviceType.id)}
                         className="flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-red-600 hover:bg-red-50">
                    <Trash2 size={16} />
                    Delete 
                    </button>
                        </div>
            </div>
        ))}
    </div>
)}
       </div>
  )
}

export default DeviceTypes