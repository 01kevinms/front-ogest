

export const queryKeys = {
    companies:()=> ["companies"] as const,
    company:(companyId:string)=>["company",companyId]as const,
    stock:(q?:string)=> ["stock",q] as const,
    deleteItem:(itemId:string)=>["itemId",itemId]as const,
    searchItemkey:(q:string)=>["search",q] as const,
    request:(status?:string,period?:string,search?:string,startDate?:string,endDate?:string)=> ["request",status,period,search,startDate,endDate] as const,
    dashboard:()=>["dashboard"] as const
}