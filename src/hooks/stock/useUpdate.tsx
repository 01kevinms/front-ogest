import { updateItem } from "@/src/routes/put.route";
import {  ItemData } from "@/src/types/manytypes";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "../useInvalidate";
import { toast } from "sonner";

export function useUpdateItem(){
    const qc = useQueryClient()
    return useMutation({
        mutationFn:({itemId,data}:{itemId:string,data:ItemData})=>{
               console.log(data)
            return updateItem(itemId,data)},
        onSuccess:()=>{
            qc.invalidateQueries({
                queryKey:queryKeys.stock()
            })
            // qc.invalidateQueries({
            //     queryKey:queryKeys.
            // })
            toast.success("item atualizado com sucesso")
        },
        onError:()=>{
            toast.error("erro ao atualizar item")
        }
    })
}