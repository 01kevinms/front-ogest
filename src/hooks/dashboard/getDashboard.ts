import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "../useInvalidate";
import { getDashboard } from "@/src/routes/get.route";

export function GetDashboardhook(){
    return useQuery({
        queryKey:queryKeys.dashboard(),
        queryFn:()=>getDashboard()
        })
}