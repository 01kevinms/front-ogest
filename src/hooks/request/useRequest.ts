import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "../useInvalidate";
import { getFindAllRequest } from "@/src/routes/get.route";
import { UseRequestParams } from "@/src/types/manytypes";


export function useRequest({status,period,search,startDate,endDate}:UseRequestParams){
    return useQuery({
        queryKey:queryKeys.request(status,period,search,startDate,endDate),
        queryFn: ()=> getFindAllRequest(status,period,search,startDate,endDate),
        enabled: true
    })
}