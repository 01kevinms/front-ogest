"use client"
import { useMemo, useState } from "react";
import { Check, CheckCircle, Eye, FileWarningIcon, Plus, Search, Truck, X, XCircle } from "lucide-react";
import { useRequest } from "@/src/hooks/request/useRequest";
import { LocationWork, requestData, UseRequestParams } from "@/src/types/manytypes";
import { HeaderItem } from "@/src/components/cards/generics/headerItems";
import { TableCard } from "@/src/components/cards/stock/table";
import { useDebounce } from "@/src/hooks/stock/useDebounce";
import { ModalRequest } from "@/src/components/modal/request/create";
import { CardDetails } from "@/src/components/cards/request/details";


const statusConfig = {
  PENDING: {
    label: "Pendente",
    className: "bg-yellow-100 text-yellow-700",
  },
  APPROVED: {
    label: "Aprovado",
    className: "bg-green-100 text-green-700",
  },
  REJECTED: {
    label: "Rejeitado",
    className: "bg-red-100 text-red-700",
  },
};

export default function Request() {
   const [tab, setTab] = useState<"AllOrders" | "PENDING" | "APPROVED" | "REJECTED" | "CreateRequest" | null>("AllOrders");
   const [selectedMaterial,setSelectedMaterial]= useState<requestData | null>(null)
   const [filters, setFilters] = useState<UseRequestParams>({});
   const [search, setSearch] = useState("");
   const debounced = useDebounce(search,500)
  const { data: requestList = [] } = useRequest(filters);
     console.log(requestList)

  const filteredRequests = useMemo(() => {
    let data = requestList;
    if (tab !== "AllOrders") {
      data = data.filter((data:requestData) => data.status === tab);
    }
    if (debounced) {
      data = data.filter(
        (data:requestData) =>
          data.description
            .toLowerCase()
            .includes(debounced.toLowerCase()) ||
          data.requester.name
            .toLowerCase()
            .includes(debounced.toLowerCase()) ||
          data.requestItems.some((item)=>
            item.item.name
            .toLowerCase()
            .includes(debounced.toLowerCase())
)
      );
    }

    return data;
  }, [tab, debounced, requestList]);

  const approved = requestList.filter(
    (item:requestData) => item.status === "APPROVED"
  ).length;

  const rejected = requestList.filter(
    (item:requestData) => item.status === "REJECTED"
  ).length;

  const pending = requestList.filter(
    (item:requestData) => item.status === "PENDING"
  ).length;

  const tabs = [
    {
      id: "AllOrders",
      label: "Todos",
    },
    {
      id: "PENDING",
      label: "Pendentes",
    },
    {
      id: "APPROVED",
      label: "Aprovados",
    },
    {
      id: "REJECTED",
      label: "Rejeitados",
    },
  ];
const handleFilterChange = (key:keyof UseRequestParams,value:String)=>{
setFilters((prev)=>({
  ...prev,
  [key]:value
}))
}
  return (
    <main className="space-y-8 text-black grid grid-cols-[3fr_1fr] gap-5">

      {/* Cabeçalho */}
      <section className="flex flex-col gap-5">
<section className="flex justify-between items-center">

        <div>
          <h1 className="text-3xl font-bold">
            Solicitações
          </h1>

          <p className="text-zinc-500">
            Gerencie solicitações de materiais.
          </p>
        </div>

        <span className="text-sm text-zinc-500">
          {filteredRequests.length} pedidos
        </span>
        <button
        className="bg-green-500 rounded-md flex p-2 gap-2 text-white hover:bg-green-400 cursor-pointer hover:scale-90 transition-all"
         onClick={()=>setTab("CreateRequest")}>
          <Plus/>
          criar Requisicao
        </button>
    </section>

      <section className="flex gap-6 border-b border-zinc-200">

        {tabs.map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id as any)}
            className={`
              py-3 text-sm transition
              ${
                tab === item.id
                  ? "border-b-2 border-green-600 text-green-600 font-semibold"
                  : "text-zinc-500 hover:text-black"
              }
            `}
          >
            {item.label}
          </button>
        ))}

      </section>
      <section className="flex justify-between gap-8">

        <nav className="relative w-full">

        <Search
          className="absolute left-3 top-3 text-zinc-400"
          size={18}
          />

        <input
          placeholder="Pesquisar solicitação..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-zinc-300 pl-10 pr-4 py-2 outline-none focus:border-green-500"
        />

      </nav>
      <section className="flex gap-5 w-full">
        <label>
            <h1>Obra</h1>
            <select className="w-full">
                {filteredRequests.map((comp:LocationWork)=>(
                  <option key={comp.id} value={comp.id}>
                    {comp.name}
                  </option>
                ))}
            </select>
        </label>
      <input
  type="date"
  value={filters.startDate ?? ""}
  onChange={(e) => handleFilterChange("startDate", e.target.value)}
/>

<input
  type="date"
  value={filters.endDate ?? ""}
  onChange={(e) => handleFilterChange("endDate", e.target.value)}
/>
        <label>
           <select
           value={filters.period}
           onChange={(e)=>setFilters({"period":e.target.value})}
           className="border rounded-lg px-3 py-2"
           >
            <option value="">Todos Periodos</option>
            <option value="today">Hoje</option>
            <option value="7days">ultimos 7 dias</option>
            <option value="30days">ultimos 30 dias</option>
            <option value="thisMonth">Este mes</option>
           </select>
        </label>
      </section>
      </section>
      <TableCard
        columns={[
          { title: "Pedido",className: "text-center"  },
          { title: "Solicitante",className: "text-center"  },
          { title: "Material",className: "text-center"  },
          { title: "Quantidade", className: "text-center" },
          { title: "Status", className: "text-center" },
          { title: "Data", className: "text-center" },
          { title: "Ações", className: "text-center" },
        ]}
        data={filteredRequests}
        emptyMessage="Nenhuma solicitação encontrada."
        renderRow={(order: requestData) => (
          <tr
            key={order.id}
            className="border-b text-center hover:bg-zinc-50 transition"
          >
            <td className="px-4 py-4 font-semibold">
              #{order.id.slice(0, 6)}
            </td>

            <td className="px-4 py-4">
              {order.requester.name}
            </td>

            <td className="px-4 py-4">
              {order.requestItems?.map((item)=> 
              <p className="" key={item.item.codigo}>{item.item.name}</p>)}
            </td>

            <td className="px-4 py-4 ">
              {order.requestItems?.map((item)=> 
              <p className="" key={item.item.codigo}>{item.quantity}</p> )}
            </td>

            <td className="px-4 py-4">

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  statusConfig[
                    order.status as keyof typeof statusConfig
                  ].className
                }`}
              >
                {
                  statusConfig[
                    order.status as keyof typeof statusConfig
                  ].label
                }
              </span>

            </td>

            <td className="px-4 py-4 text-center text-zinc-500">
              {new Date(order.createdAt).toLocaleDateString()}
            </td>

            <td className="px-4 py-4">

              <div className="flex justify-center gap-2">

                <button
                  className="rounded p-2 hover:bg-zinc-100 cursor-pointer"
                  onClick={()=>setSelectedMaterial(order)}
                >
                  <Eye size={18} />
                </button>

                {order.status === "Pending" && (
                  <>
                    <button
                      className="rounded p-2 text-green-600 hover:bg-green-100"
                    >
                      <Check size={18} />
                    </button>

                    <button
                      className="rounded p-2 text-red-600 hover:bg-red-100"
                    >
                      <X size={18} />
                    </button>
                  </>
                )}

              </div>

            </td>

          </tr>
        )}
      />
      </section>
<section className="border border-gray-300 rounded-md bg-gray-200 p-5 flex flex-col min-h-dvh gap-5">
    <section>
    <h1 className="text-2xl font-semibold pb-2">Resumo dos Pedidos</h1>
    <section className="grid gap-4 md:grid-cols-1 lg:grid-cols-2">

        <HeaderItem
        title="Total"
        value={requestList.length}
        description="Solicitações"
        icon={<CheckCircle size={35} className="text-green-500"/>}
        color="text-green-600"
        className="bg-green-100"
        />
        <HeaderItem
        title="Pendentes"
        value={pending}
        description="Aguardando aprovação"
        icon={<FileWarningIcon size={35} className="text-yellow-500 " />}
        className="bg-yellow-100"
        color="text-yellow-500"
        />

        <HeaderItem
        title="Aprovados"
        value={approved}
        description="Pedidos aprovados"
        icon={<Truck size={35} className="text-blue-500" />}
        className="bg-blue-100"
        color="text-blue-500"
        />

        <HeaderItem
        title="Rejeitados"
        value={rejected}
        description="Pedidos recusados"
        icon={<XCircle size={35} className="text-red-500" />}
        className="bg-red-100"
        color="text-red-500"
        />
      </section>
      </section>
      {selectedMaterial &&(
        <CardDetails
      onClose={()=>setSelectedMaterial(null)}
      material={selectedMaterial!}
      open
      />)}
</section>
{tab === "CreateRequest" &&(
  <ModalRequest
  onClose={()=>setTab(null)}
  open
  />
)}
    </main>
  );
}