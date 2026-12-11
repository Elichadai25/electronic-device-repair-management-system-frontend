import { Plus, Users, X, Pencil, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { getAllCustomers, saveCustomer, updateCustomer, deleteCustomer, searchCustomersByLastName } from '../services/customerService'
function Customers() {
    const [customers, setCustomers] = useState([])
    const [searchTerm, setSearchTerm] = useState('')
    const [searchError, setSearchError] = useState('')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [formError, setFormError] = useState('')
    const [successMessage, setSuccessMessage] = useState('')
    const [showForm, setShowForm] = useState(false)
    const [editingCustomerId, setEditingCustomerId] = useState(null)
    const [formData, setFormData] = useState( {
    customerCode: '' ,
    firstName: '',
    lastName: '',
    phone: ''
 })
 useEffect(() => { 
    const fetchCustomers = async () => {
        try {
            const data = await getAllCustomers()
            setCustomers(data)
        } catch (error) {
            setError('Failed to load customers.')
            console.error(error)
        } finally {
            setLoading(false)
        }
    }
    fetchCustomers()
 }, [])
 const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError('')
    try{
      if (editingCustomerId) {
        await updateCustomer(editingCustomerId, formData)
        setSuccessMessage('Customer updated successfully.')

      } else {
        await saveCustomer(formData)
        setSuccessMessage('Customer added successfully.')
      }
      
      const data = await getAllCustomers()
        setCustomers(data)
        
        setFormData({
            customerCode: '',
            firstName: '',
            lastName: '',
            phone: ''
        })
        setEditingCustomerId(null)
        setShowForm(false)
    } catch (error) {
        console.error(error)
        
           setFormError(
        typeof error.response?.data === 'string'
            ? error.response.data
            : error.response?.data?.message ||
              error.response?.data?.error ||
              'Failed to save customer. Please try again.'
    )
    }
    
 }
 const handleDelete = async (id) => {
    const confirmed = window.confirm(
        'Are you sure want to delete this customer?'
    )
    if (!confirmed) {
        return
    }
    setError('')
    setSuccessMessage('')
    try {
        await deleteCustomer(id)
        setSuccessMessage('Customer deleted successfully.')
        const data = await getAllCustomers()
        setCustomers(data)
    } catch (error) {
      console.error(error)
      setError(
        typeof error.response?.data === 'string'
        ? error.response.data
        : error.response?.data?.message ||
        'Failed to delete customer. Please try again'
      )

    }
    
 }
 const handleSearch =async (e) => {
    e.preventDefault()
    setSearchError('')
    if (!searchTerm.trim()) {
        setSearchError('Please enter a last name to search.')
        return
    }
    try {
        const data = await searchCustomersByLastName(searchTerm.trim())
        setCustomers(data)
        if (data.length === 0) {
            setSearchError('No customer found.')
        }
    } catch (error) {
        console.error('Error searching customers:', error)
        setSearchError(
            typeof error.response?.data === 'string'
            ?error.response.data
            : 'Failed to search Customers.'
        )
    }
 }
        const handleShowAll = async () => {
        setSearchTerm('')
        setSearchError('')

           try {
        const data = await getAllCustomers()
        setCustomers(data)
           } catch (error) {
               console.error('Error loading customers:', error)
               setSearchError('Failed to load customers.')
    }
}
    return (
        
            <div>
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800">
                            Customers
                        </h1>
                        <p className="mt-2 text-slate-500">
                            Manage your customers here.
                        </p>
                    </div>
                    <button
                    onClick={() =>  {
                           setEditingCustomerId(null)
              setFormData({
            customerCode: '',
            firstName: '',
            lastName: '',
            phone: ''
          })
               setSuccessMessage('')
                setFormError('')
               setShowForm(true)
          }}
                    className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                        <Plus size={20} />
                        Add Customer
                        </button>
                        </div>
                        {showForm && (
                           
    <div className="bg-white mt-6 rounded-xl shadow-sm border border-slate-200 p-6">
    <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-800">
                {editingCustomerId ? 'Edit Customer' : 'Add New Customer' }
            </h2>
            <button onClick={() => setShowForm(false)}>
                <X size={22} />
            </button>
        </div>

        <form 
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
          {formError && (
                <p className="md:col-span-2 text-red-500 text-sm">
                    {formError}
                </p>
            )}
 
            <div>
                <label className="block text-sm font-medium mb-2">
                    Customer Code
                </label>
                <input
                    type="text"
                    required
                    value={formData.customerCode}
                    onChange={(e) => setFormData({...formData, customerCode: e.target.value})}
                    className="w-full border rounded-lg p-3"
                    placeholder="e.g. CUS003"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-2">
                    First Name
                </label>
                <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    className="w-full border rounded-lg p-3"
                    placeholder="Enter first name"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-2">
                    Last Name
                </label>
                <input
                    type="text"
                   required
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                    className="w-full border rounded-lg p-3"
                    placeholder="Enter last name"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-2">
                    Phone Number
                </label>
                <input
                    type="text"
                   required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full border rounded-lg p-3"
                    placeholder="Enter phone number"
                />
            </div>

            <div className="md:col-span-2 flex gap-3 justify-end">
                <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-5 py-2 border rounded-lg"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                    Save Customer
                </button>
            </div>
        </form>
    </div>
)}
           {successMessage && (
    <p className="mt-4 rounded-lg bg-green-100 p-3 text-green-700">
        {successMessage}
    </p>
    )}         
             
                <div className="bg-white mt-8 rounded-xl shadow-sm border border-slate-200 p-6">
                    <h2 className="text-xl font-bold text-slate-800 mb-6">
                        Customer List
                    </h2>
                    <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 mb-5">
    <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search by last name..."
        className="flex-1 border rounded-lg p-3"
    />

    <button
        type="submit"
        className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
    >
        Search
    </button>

    <button
        type="button"
        onClick={handleShowAll}
        className="border border-slate-300 px-5 py-3 rounded-lg hover:bg-slate-50"
    >
        Show All
    </button>
</form>

{searchError && (
    <p className="mb-4 text-sm text-red-600">
        {searchError}
    </p>
)}
    <div className="overflow-x-auto">
          <table className="w-full text-left">
          <thead>
          <tr className="border-b text-slate-500 text-sm">
          <th className="py-3">Customer Code </th>
          <th className="py-3">First Name </th>
           <th className="py-3">Last Name </th>
            <th className="py-3">Phone Number</th>
            <th className="py-3">Actions</th>
            </tr>
            </thead>
            <tbody>
     {loading ? (
        <tr>
        <td colSpan="5" className="text-center py-10">
          Loading customers...
        </td>
        </tr>
        ) : error ? (
        <tr>
        <td colSpan="5" className="text-center py-10 text-red-500">
            {error}
        </td>
        </tr>
         ) : customers.length === 0 ? (
        <tr>
                                        
        <td colSpan="5" className="text-center py-10 text-slate-400">
        <Users size={35} className="mx-auto mb-2" />
            No customers found.
        </td>
         </tr>
         ) : (
              customers.map((customer) => (
                 <tr key={customer.id} className="border-b">
                <td className="py-3">{customer.customerCode}</td>
                <td className="py-3">{customer.firstName}</td>
                <td className="py-3">{customer.lastName}</td>
                <td className="py-3">{customer.phone}</td>
 
            <td className="py-3">
               <button
            onClick={() => {
                 setEditingCustomerId(customer.id)
                 setFormData({
                    customerCode: customer.customerCode,
                    firstName: customer.firstName,
                    lastName: customer.lastName,
                    phone: customer.phone
                })
                setFormError('')
                setSuccessMessage('')
                setShowForm(true)
            }}
            className="text-blue-600 hover:text-blue-800"
            title="Edit Customer"
        >
            <Pencil size={18} />
        </button>

        <button
            onClick={() => handleDelete(customer.id)}
            className="ml-3 text-red-600 hover:text-red-800"
            title="Delete Customer"
        >
            <Trash2 size={18} />
        </button>
    </td>
</tr>
       ))
      )}                               
                </tbody>
                 </table>
                </div>
                </div>
            </div>
      

    )
}

export default Customers
