import api from "../services/axios.api"

export async function deleteItem(itemId:string) {
    const res = await api.delete(`/item/delete/${itemId}`)
    return res.data   
}

export async function deleteRequest(requestId:string) {
    const res = await api.delete(`/request/${requestId}`)
    return res.data   
}

export async function deleteCompany(companyId:string) {
    const res = await api.delete(`/company/delete/${companyId}`)
    return res.data   
}