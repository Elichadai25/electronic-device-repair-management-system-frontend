import api from '../api/api'

// get all device types
export const getAllDeviceTypes = async () => {
    const response = await api.get('/device-types/all')
    return response.data
}
// get one divice type by id
export const getDeviceTypeById = async (id) => {
    const response = await api.get(`/device-types/${id}`)
    return response.data
}
//save a device type
export const saveDeviceType = async (deviceType) => {
    const response = await api.post('/device-types/save', deviceType)
    return response.data
}
// update a device type
export const updateDeviceType = async (id, deviceType) => {
    const response = await api.put(`/device-types/update/${id}`, deviceType)
    return response.data
}
//delete a device type
export const deleteDeviceType = async (id) => {
    const response = await api.delete(`/device-types/delete/${id}`)
    return response.data
}
//get unused device types
export const getUnusedDeviceTypes = async () => {
    const response = await api.get('/device-types/unused')
    return response.data
}