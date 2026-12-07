import api from '../api/api'

// get all technicians
export const getAllTechnicians = async () => {
    const response = await api.get('/technicians/all')
    return response.data
}
// get one technician by Id
export const getTechnicianById = async (id) => {
    const response = await api.get(`/technicians/${id}`)
    return response.data

}
// save a technician
export const saveTechnician = async (technician) => {
    const response = await api.post('/technicians/save', technician)
    return response.data
}
// update a technician
export const updateTechnician = async (id, technician) => {
    const response = await api.put(`/technicians/update/${id}`, technician)
    return response.data

}
// delete a technician
export const deleteTechnician = async (id) => {
    const response = await api.delete(`/technicians/delete/${id}`)
    return response.data
}
// search technicians by device type
export const getTechniciansByDeviceType = async (name) => {
    const response = await api.get(`/technicians/by-device-type`, {
        params: { name }
    })
    return response.data
}
// assign a divice type to a technician
export const assignDeviceType = async (technicianId, deviceTypeId) => {
    const response = await api.put(`/technicians/${technicianId}/device-types/${deviceTypeId}`)
    return response.data
}
//change technician workbench
export const changeTechnicianWorkbench = async (technicianId, benchNumber) => {
    const response = await api.patch(`/technicians/${technicianId}/workbench`, null, {
        params: { benchNumber }

    }
    )
    return response.data
}