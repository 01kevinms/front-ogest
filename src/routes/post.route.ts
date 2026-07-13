import api from "../services/axios.api";
import { addMemberData, companyData, ItemData,RequestData } from "../types/manytypes";

export async function loginUser(email:string,password:string) {
    const res = await api.post("/auth/loginUser",{email,password})
   
    return res.data
}

export async function registerUser(name:string,email:string,password:string) {
    const res = await api.post("/auth/registerUser",{name,email,password})
    return res.data
}

export async function RefreshToken(refreshToken:string) {
    const res = await api.post("/auth/refreshToken",{refreshToken})

    return res.data   
}

export async function CreateCompany(data:companyData) {
    const res = await api.post("/company/create",data)
    return res.data
}

export async function CreateInvite(companyId:string,data:addMemberData) {
    const res = await api.post(`/company/invite/${companyId}`,data)
    return res.data   
}

export async function CreateItem(companyId:string,data:ItemData) {
    const res = await api.post(`/item/create/${companyId}`,data)
    return res.data   
}

export async function CreateRequest(companyId:string,data:RequestData) {
    const res = await api.post(`/request/create/${companyId}`,data)
    return res.data   
}

export async function ApproveRequest(requestId:string) {
    const res = await api.post(`/request/${requestId}/approve`)
    return res.data   
}