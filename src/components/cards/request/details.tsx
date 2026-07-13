import { DetailsMaterialProps, RequestItem } from "@/src/types/manytypes";
import { Badge, CheckCircle2, Clock3, X, XCircle } from "lucide-react";


export function CardDetails({onClose,open,material}:DetailsMaterialProps){
    function formatDate(date:string){
        return new Date(date).toLocaleDateString()
    }
    function getStatusColor(status:string){
        switch (status) {
    case "APPROVED":
      return {
        label: "Aprovado",
        icon: <CheckCircle2 size={16} />,
        className: "bg-green-100 text-green-700 border-green-200",
      };

    case "PENDING":
      return {
        label: "Pendente",
        icon: <Clock3 size={16}/>,
        className: "bg-yellow-100 text-yellow-700 border-yellow-200",
      };

    case "REJECTED":
      return {
        label: "Rejeitado",
        icon: <XCircle size={16}/>,
        className: "bg-red-100 text-red-700 border-red-200",
      };

    default:
      return {
        label: status,
        icon: null,
        className: "bg-zinc-100 text-zinc-700 border-zinc-200",
      };
  }
    }
    const status = getStatusColor(material.status)
    return(
         <main
        className=" text-white inset-0 z-50 flex items-end sm:items-center justify-center"
        onClick={onClose}
        >
            <section
            onClick={(e)=>e.stopPropagation()}
            className="relative z-10 w-full sm:max-w-2xl max-h-[90vh] rounded-t-2xl sm:rounded-2xl
        bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800
        shadow-2xl flex flex-col animate-in fade-in zoom-in-95 duration-200"
            >
            <header className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 px-4 sm:px-6 py-4">
                <h2 className="text-sm sm:text-lg font-semibold text-zinc-800 dark:text-zinc-100">Detalhes da Requisicao</h2>
                <button className="p-1 rounded-sm text-zinc-500 dark-text-zinc-400  hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
                onClick={onClose}
                >
                    <X size={20}/>
                </button>
            </header>
            <section>
                <section className="grid grid-cols-2 gap-4 p-6">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-zinc-500">
                        Status
                    </p>

                    <div className="mt-2">
                       <div className={`${status.className} px-4 py-1.5 flex items-center gap-2 rounded-full`}>
  {status.icon}
  <span>{status.label}</span>
</div>
                    </div>
                    </div>
                    <div>
                <p className="text-xs text-zinc-500">Data</p>
                <p>{formatDate(material.createdAt)}</p>
                    </div>
                    <div className="col-span-2">
                    <p className="text-xs text-zinc-500">Descricao</p>
                <p>{material.description}</p>
                    </div>
                </section>
                <section className="border-t px-6 py-5">
                    <h3 className="font-semibold mb-4">Itens Da Requisicao</h3>
                    <section className="space-y-3">
            {material.requestItems.map((item:RequestItem)=>(
                <main key={item.item.codigo} className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 overflow-auto max-h-87.5">
                    <article className="flex justify-between">
                        <h2 className="font-medium">{item.item.name}</h2>
                        <span className="font-semibold">{item.quantity} {item.item.unit}</span>
                    </article>
                <p className="text-sm text-zinc-500 mt-2">{item.description}</p>
                </main>
                ))}
                </section>
                </section>
            </section>
            </section>
        </main>
    )
}