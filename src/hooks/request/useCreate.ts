import { RequestData } from './../../types/manytypes';
import { CreateRequest } from "@/src/routes/post.route";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from '../useInvalidate';
import { toast } from 'sonner';

 
export function useCreateRequest(companyId:string){
const qc = useQueryClient()

return useMutation({
    mutationFn:(data:RequestData)=> CreateRequest(companyId,data),
    onSuccess:()=>{
        qc.invalidateQueries({
            queryKey:queryKeys.request()
        })
        toast.success('Requisicao criada')
    },
    onError:()=>(
        toast.error('erro ao criar')    
    )
})
}