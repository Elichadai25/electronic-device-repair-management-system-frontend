import api from '../api/api'

export const getAllCustomers = async () => {
    // get all customers
    const response = await api.get('/customers/all')
    return response.data
}
// Get one customer by id
export const getCustomerById = async (id) => {
    const response = await api.get(`/customers/${id}`)
    return response.data
}

// save a customer
export const saveCustomer = async (customer) => {
    const response = await api.post('/customers/save', customer)
    return response.data
}
// update a customer
export const updateCustomer = async (id, customer) => {
    const response = await api.put(`/customers/update/${id}`, customer)

    return response.data
}
// delete a customer
export const deleteCustomer = async (id) => {
    const response = await api.delete(`/customers/delete/${id}`)
    return response.data
}

// search customers by Last name
export const searchCustomersByLastName = async (lastName) => {
    const response = await api.get(`/customers/by-last-name`, {
        params: { lastName }

    })
    return response.data
}
// get customers assigned to a technician
export const getCustomersOfTechnician = async (technicianId) => {
    const response = await api.get(`/customers/of-technician/${technicianId}`)
    return response.data
}