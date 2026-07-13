import api from "../services/axios.api";

export async function getProfile(){
    const res = await api.get("/user/profile")
    return res.data
}

export async function getNotifications(){
    const res = await api.get("/activity")
    return res.data
}

export async function getAlertStock(companyId:string){
    const res = await api.get(`/activity/${companyId}`)
    return res.data
}

export async function getCompanys(){
    const res = await api.get("/company")
    return res.data
}

export async function getItems(q:string){
    const res = await api.get("/item",{params:{q}})
    return res.data
}


export async function getFindAllRequest(status?:string,period?:string,search?:string,startDate?: string,endDate?: string){
    const res = await api.get("/request",{
        params:{
            status,
            period,
            search,
            startDate,
            endDate
        }})
    return res.data
}

export async function getDashboard() {
    const {data:{data:{dashboard}}} = await api.post("/graphql",{
        query:`
        query {
         dashboard {
            stats{
             totalItems
             pendingRequests
             approvedToday
            }
            charts{
            requestMovements{
                month
                input
                output
                }
            topConsumedItems{
                name
                codigo
                quantity
                }
             requestRecents{
                name
                description
                status
                }    
            }
          }
        }
        `,
    }
)
return dashboard
}