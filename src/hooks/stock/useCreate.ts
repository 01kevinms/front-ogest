import { CreateItem } from "@/src/routes/post.route";
import { ItemData } from "@/src/types/manytypes";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "../useInvalidate";

export function useCreateItem(companyId:string){
    const qc = useQueryClient()

    return useMutation({
        mutationFn:(item:ItemData)=>CreateItem(companyId,item),
        onSuccess:(companyId,_)=>{
            qc.invalidateQueries({
                queryKey:queryKeys.companies()
            })
            qc.invalidateQueries({
                queryKey:queryKeys.stock()
            })
            qc.invalidateQueries({
                queryKey:queryKeys.company(companyId)
            })
        }
    })
}