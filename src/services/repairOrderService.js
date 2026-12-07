import api from '../api/api'
//get all repair orders
export const getAllRepairOrders = async () => {
    const response = await api.get('/repair-orders/all')
    return response.data
}
//get one repair order by id
export const getRepairOrderById = async (id) => {
    const response = await api.get(`/repair-orders/${id}`)
    return response.data
}
// save a repair order
export const saveRepairOrder = async (repairOrder) => {
    const response = await api.post('/repair-orders/save', repairOrder)
    return response.data
}
//update a repair order
export const updateRepairOrder = async (id, repairOrder) => {
    const response = await api.put(`/repair-orders/update/${id}`, repairOrder)
    return response.data
}
// change repair order status
export const updateRepairOrderStatus = async (id, status) => {
    const response = await api.patch(`/repair-orders/${id}/status`, null,
        {
            params: { status }
        }
    )
    return response.data
}
// dalete a repair order
export const deleteRepairOrder = async (id) => {
    const response = await api.delete(`/repair-orders/delete/${id}`)
    return response.data
}
// get repair orders by status
export const getRepairOrdersByStatus = async (status) => {
    const response = await api.get(`/repair-orders/by-status`, {
        params: { status }
    })
    return response.data
}
// get repair orders between dates
export const getRepairOrdersBetweenDates = async (start, end) => {
    const response = await api.get(`/repair-orders/between`, {
        params: { start, end }
    })
    return response.data
}
//get repair order statistics by status
export const getRepairOrderStatsByStatus = async () => {
    const response = await api.get('/repair-orders/stats/by-status')
    return response.data
}
// cancel  repair orders for a technician  on aspecific data
export const cancelRepairOrdersByTechnicianAndDate = async (technicianId, date) => {
    const response = await api.patch('/repair-orders/cancel-day', null, {
        params: { technicianId, date }
    })
    return response.data
}
//get paginated repair orders
export const getRepairOrdersPage = async (page = 0, size = 5, sort = 'receivedDate,desc') => {
    const response = await api.get(`/repair-orders/page`, {
        params: { page, size, sort }
    })
    return response.data
} 