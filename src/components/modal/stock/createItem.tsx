import { useCreateItem } from "@/src/hooks/stock/useCreate"
import { ItemCategory, ItemData, ModalItem} from "@/src/types/manytypes"
import { ItemCategoryLabel } from "@/src/utils/utilitys"
import { LayersPlus, X } from "lucide-react"
import { useFieldArray, useForm } from "react-hook-form"

type FormData={
item:ItemData[]
}
export function CreateItemModal({onClose,open,anyId}:ModalItem){
    const {register,handleSubmit,control}= useForm<FormData>({
        defaultValues:{
            item:[{
                name:"",
                status:true,
                stock:{
                    quantity:0
                },
                unit:"",
                variant:"",
                category:ItemCategory.STRUCTURE
            }]
        }
    })
    const createMaterial=useCreateItem(anyId)
    const{fields}=useFieldArray({control,name:"item"})
    async function  onSubmit(data:FormData) {
       
        try {
            await createMaterial.mutateAsync(data.item[0],{
                onSuccess:()=>onClose()
            })
            onClose()
        } catch (error) {
    console.error("erro ao enviar")  
        }
    }
    if(!open)return null
    return(
        <main
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        >
            <section
            onClick={(e)=>e.stopPropagation()}
            className="relative z-10 w-full sm:max-w-2xl max-h-[90vh] rounded-t-2xl sm:rounded-2xl
        bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800
        shadow-2xl flex flex-col animate-in fade-in zoom-in-95 duration-200"
            >
            <header className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 px-4 sm:px-6 py-4">
                <h2 className="text-sm sm:text-lg font-semibold text-zinc-800 dark:text-zinc-100">Novo Material</h2>
                <button className="p-1 rounded-sm text-zinc-500 dark-text-zinc-400  hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
                onClick={onClose}
                >
                    <X size={20}/>
                </button>
            </header>
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col m-2 overflow-y-auto px-4 sm:px-6 py-4 space-y-4">
                  {fields.map((field,index)=>(
                    <main key={field.id} className="grid gap-5">
                       <section>
                        <label htmlFor="name">Nome do Material</label>
                        <input
                        id="name"
                        {...register(`item.${index}.name`)}
                        placeholder="EX: cimento"
                        className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs sm:text-sm text-zinc-800 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-blue-500"
                        type="text" />
                        </section>
                    
                        <section className="grid grid-cols-2 gap-2">
                            <section>

                      <label htmlFor="unit">Unidade do Material</label>
                        <input
                        id="unit"
                        {...register(`item.${index}.unit`)}
                        className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs sm:text-sm text-zinc-800 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="EX: kg, saco, litros"
                        type="text" />
                        </section>
                        <section>
                         <label htmlFor="name">Variacao do Material</label>
                        <input
                        id="variant"
                        {...register(`item.${index}.variant`)}
                        placeholder="variacao: mm, pol"
                        className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs sm:text-sm text-zinc-800 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-blue-500"
                        type="text" />
                        </section>
                         <section>
                        <label htmlFor="quanti">Quantidade</label>
                        <input
                        id="quanti"
                        {...register(`item.${index}.stock.quantity`)}
                        placeholder="EX: 1, 10, 100"
                        className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs sm:text-sm text-zinc-800 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-blue-500"
                        type="number" />
                        </section>
                       <section >
                        <label htmlFor="category">Categoria</label>
                        <select 
                        id="category"
                        className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs sm:text-sm text-zinc-800 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-blue-500"
                        {...register(`item.${index}.category`)}
                        >
                        {Object.entries(ItemCategoryLabel).map(([value,label])=>(
                            <option value={value} key={value}>
                                {label}
                            </option>
                        ))}

                        </select>
                        </section>
                       </section>
                    </main>
                  ))}  
                  <section className="flex justify-end gap-3 p-4 sm:p-6 border-t border-zinc-200 dark:border-zinc-800">

                    <button
                    className="bg-green-600 rounded-lg px-4 py-2 flex gap-2 hover:bg-green-500 cursor-pointer"
                    type="submit"
                    onClick={()=>handleSubmit(onSubmit)}
                    >
                        <LayersPlus size={18}/>
                        {createMaterial.isPending ? "Criando..." : "Criar Material"}
                    </button>
                    <button
                    onClick={onClose}
                    className="
            rounded-lg px-4 py-2 
            border border-zinc-200 dark:border-zinc-800
            text-sm
            hover:bg-zinc-100 dark:hover:bg-zinc-800
            transition
          "
                    >
                        Cancelar
                    </button>
                        </section>
                </form>
                
            </section>
        </main>
    )
}