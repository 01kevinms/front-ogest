import {  useQuery } from "@tanstack/react-query";
import { queryKeys } from "../useInvalidate";
import { getItems } from "@/src/routes/get.route";


export function useGetStock(q:string){

    return useQuery({
        queryKey:queryKeys.stock(q),
        queryFn:async()=>getItems(q),
        enabled:true
    })
}