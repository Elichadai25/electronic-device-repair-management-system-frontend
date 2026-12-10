import { useEffect, useState} from 'react'
import { Plus, Pencil, Trash2, X, Wrench } from 'lucide-react'
import {
    getAllWorkbenches, 
    saveWorkbench,
    updateWorkbench,
    deleteWorkbench, 
    getFreeWorkbenches 
} from '../services/workbenchService'

function Workbenches() {
   const [workbenches, setWorkbenches] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [successMessage, setSuccessMessage] = useState('')
    const [formError, setFormError] = useState('')
    const [showForm, setShowForm] = useState(false)
    const [editingId, setEditingId] = useState(null)
    const [filter, setFilter] = useState('all')

    const [formData, setFormData] = useState({
        benchNumber: '',
        name: ''})
   const loadWorkbenches = async () => {
    setLoading(true)
    setError('')

    try {
        const data = filter === 'free'
            ? await getFreeWorkbenches()
            : await getAllWorkbenches()

        setWorkbenches(data)
    } catch (error) {
        console.error(error)
        setError('Failed to load workbenches.')
    } finally {
        setLoading(false)
    }
}
useEffect(() => {
loadWorkbenches()
}, [filter])
const handleChange = (e) => {
    setFormData({
        ...formData,
        [e.target.name]: e.target.value
    })
}

const handleAdd = () => {
    setEditingId(null)
    setFormData({
        benchNumber: '',
        name: ''
    })
    setFormError('')
    setError('')
    setSuccessMessage('')
    setShowForm(true)
}

const handleEdit = (workbench) => {
    setEditingId(workbench.id)
    setFormData({
        benchNumber: workbench.benchNumber,
        name: workbench.name
    })
    setFormError('')
    setError('')
    setSuccessMessage('')
    setShowForm(true)
}
const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError('')
    setSuccessMessage('')

    if (!formData.benchNumber || !formData.name.trim()) {
        setFormError('Please fill in all fields.')
        return
    }

    if(Number(formData.benchNumber) <= 0) {
       setFormError('Bench number must be greater than zero.')
       return 
    }

    try {
        const workbench = {
            benchNumber: Number(formData.benchNumber),
            name: formData.name.trim()
        }
        if (editingId) {
            await updateWorkbench(editingId, workbench)
            setSuccessMessage('Workbench updated successfully.')
        }
        else {
            await saveWorkbench(workbench)
            setSuccessMessage('Workbench added successfully.')
        }
        setShowForm(false)
        setEditingId(null)
        setFormData({ benchNumber: '', name: ''})
   
        await loadWorkbenches()
    } catch (error) {
        console.error(error)
        setFormError(error.response?.data || 'Failed to save workbench.')
    }
}

const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this workbench?')) {
        return
    }

    try {
        await deleteWorkbench(id)
        setSuccessMessage('Workbench deleted successfully.')
        await loadWorkbenches()
    } catch (error) {
        console.error(error)
        setError(error.response?.data || 'Failed to delete workbench.')
    }
}

const handleCancel = () => {
    setShowForm(false)
    setEditingId(null)
    setFormError('')
    setFormData({ benchNumber: '', name: '' })
}
        return (
   
            <div className="space-y-6">
                 {/* page header  */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            Workbench Management
                        </h1>
                        <p className="text-gray-500 text-sm mt-1">
                            Manage repair workbenches and their availability.
                        </p>
                    </div>
                    <button 
                    onClick={handleAdd}
                    className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg">
                        <Plus size={18} />
                        Add Workbench
                        </button>
                    </div>
                    {/* Messages */}
                    {successMessage && (
                        <div className="bg-green-100 text-green-700 p-3 rounded-lg">
                            {successMessage}
                            </div>
                    )}
                    {error && (
                        <div className="bg-red-100 text-red-700 p-3 rounded-lg">
                            {error}
                            </div>
                    )}
                    {/* filter */}
                    <div className="bg-white p-4 rounded-xl shadow-sm border">
                    <label className="text-sm font-medium text-gray-700">
                        Filter workbenches
                        </label>
                        <select value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="block mt-2 border border-gray-300 rounded-lg px-3 py-2 w-full sm:w-64">
                            <option value="all">All Workbenches</option>
                            <option value="free">Available Workbenches</option>
                        </select>
                    </div>
                    {/* Add and Edit Form */}
                    {showForm && (
                        <div className="bg-white p-6 rounded-xl shadow-sm border">
                            <div className="flex justify-between items-center mb-5">
                                <h2 className="text-lg font-semibold text-gray-800">
                                    {editingId ? 'Edit Workbench' : 'Add New Workbench'}
                                </h2>
                                <button onClick={handleCancel}>
                                    <X size={20} />
                                </button>
                            </div>
                             <form onSubmit={handleSubmit} className="space-y-4">
                   {formError && (
                    <p className="text-red-600 text-sm mb-4">
                        {formError}
                    </p>
                   )}  
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Bench Number
                        </label>

                        <input
                            type="number"
                            name="benchNumber"
                            min="1"
                            value={formData.benchNumber}
                            onChange={handleChange}
                            className="w-full border rounded-lg px-3 py-2"
                            placeholder="Enter bench number"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Workbench Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full border rounded-lg px-3 py-2"
                            placeholder="Enter workbench name"
                            required
                        />
                    </div>

                    <div className="flex gap-3">
                        <button
                            type="submit"
                            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
                        >
                            {editingId ? 'Update Workbench' : 'Save Workbench'}
                        </button>

                        <button
                            type="button"
                            onClick={handleCancel}
                            className="bg-gray-200 hover:bg-gray-300 px-5 py-2 rounded-lg"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        )}

        {/* Workbenches Table */}
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <div className="p-5 border-b">
                <h2 className="font-semibold text-gray-800">
                    {filter === 'free' ? 'Available Workbenches' : 'All Workbenches'}
                </h2>
            </div>

            {loading ? (
                <div className="p-10 text-center text-gray-500">
                    Loading workbenches...
                </div>
            ) : workbenches.length === 0 ? (
                <div className="p-10 text-center text-gray-500">
                    <Wrench size={35} className="mx-auto mb-3 text-gray-400" />
                    No workbenches found.
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-gray-600 text-sm">
                            <tr>
                                <th className="px-6 py-4">Bench Number</th>
                                <th className="px-6 py-4">Name</th>
                                <th className="px-6 py-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y">
                            {workbenches.map((workbench) => (
                                <tr key={workbench.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium">
                                        {workbench.benchNumber}
                                    </td>

                                    <td className="px-6 py-4">
                                        {workbench.name}
                                    </td>

                                    <td className="px-6 py-4">
                                        <div className="flex gap-3">
                                            <button
                                                onClick={() => handleEdit(workbench)}
                                                className="text-blue-600 hover:text-blue-800"
                                                title="Edit"
                                            >
                                                <Pencil size={18} />
                                            </button>

                                            <button
                                                onClick={() => handleDelete(workbench.id)}
                                                className="text-red-600 hover:text-red-800"
                                                title="Delete"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
                    
  </div>
        )
    }
    export default Workbenches