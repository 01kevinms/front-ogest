import api from "../services/axios.api"
import { ItemData, updateMemberData } from "../types/manytypes"


export async function UpdateRoleMember(companyId:string,data:updateMemberData) {
    const res = await api.patch(`/company/role/${companyId}`,data)
    return res.data   
}

export async function updateItem(itemId:string,data:ItemData) {
    const res = await api.put(`/item/update/${itemId}`,data)
    return res.data   
}

export async function RejectRequest(requestId:string) {
    const res = await api.put(`/request/${requestId}/reject`)
    return res.data   
}

export async function NotStockItem(requestId:string) {
    const res = await api.put(`/request/${requestId}/out-stock`)
    return res.data   
}