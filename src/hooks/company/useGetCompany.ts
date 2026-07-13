import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "../useInvalidate";
import { getCompanys } from "@/src/routes/get.route";

export function useGetCompany(){
    return useQuery({
        queryKey: queryKeys.company(),
        queryFn:async()=>getCompanys()
    })
}