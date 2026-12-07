import api from '../api/api'

//get all workbenches
export const getAllWorkbenches = async () => {
    const response = await api.get('/workbenches/all')
    return response.data
}
// get one workbench by Id
export const getWorkbenchById = async (id) => {
    const response = await api.get(`/workbenches/${id}`)
    return response.data
}
// save a workbench
export const saveWorkbench = async (workbench) => {
    const response = await api.post('/workbenches/save', workbench)
    return response.data
}
//update a workbench
export const updateWorkbench = async (id, workbench) => {
    const response = await api.put(`/workbenches/update/${id}`, workbench)
    return response.data
}
// detele a workbenchs
export const deleteWorkbench = async (id) => {
    const response = await api.delete(`/workbenches/delete/${id}`)
    return response.data
}
//get free workbenches
export const getFreeWorkbenches = async () => {
    const response = await api.get('/workbenches/free')
    return response.data
}