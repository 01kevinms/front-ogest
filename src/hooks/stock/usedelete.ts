import { deleteItem } from "@/src/routes/delete.route";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "../useInvalidate";
import { toast } from "sonner";


export function UseDeleteItem(){
    const qc = useQueryClient()
    return useMutation({
        mutationFn:(itemId:string)=>deleteItem(itemId),
        onSuccess:(_,itemId)=>{
            qc.invalidateQueries({
                queryKey:queryKeys.deleteItem(itemId)
            })
            toast.success("item deletado com successo")
        },
        onError:()=>{
            toast.error("error ao deletar item")
        }
    })
}