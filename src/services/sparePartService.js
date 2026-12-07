import api from '../api/api'

// get all spare parts
export const getAllSpareParts = async () => {
    const response = await api.get('/spare-parts')
    return response.data
}
//get one  spare part by id
export const getSparePartById = async (id) => {
    const response = await api.get(`/spare-parts/${id}`)
    return response.data
}
// save a spare part
export const saveSparePart = async (repairOrderId, sparePart) => {
    const response = await api.post('/spare-parts/save', sparePart, {
        params: { repairOrderId }
    })
    return response.data
}
// get spare parts by customer code
export const getSparePartsByCustomerCode = async (customerCode) => {
    const response = await api.get(`/spare-parts/customer/${customerCode}`)
    return response.data
}
//delete a spare part
export const deleteSparePart = async (id) => {
    const response = await api.delete(`/spare-parts/delete/${id}`)
    return response.data


}